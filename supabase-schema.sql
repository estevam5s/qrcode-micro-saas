-- ╔══════════════════════════════════════════════════════════════════╗
-- ║  Qriar — Schema SaaS (QR Codes dinâmicos + analytics)              ║
-- ╚══════════════════════════════════════════════════════════════════╝

-- ── Extensões ─────────────────────────────────────────────────────────
create extension if not exists pgcrypto;

-- ── profiles ──────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  plan_slug text default 'inicial',
  trial_ends_at timestamptz,
  is_demo boolean default false,
  created_at timestamptz default now()
);

-- ── Planos ────────────────────────────────────────────────────────────
create table if not exists public.app_plans (
  slug text primary key,
  name text not null,
  description text,
  price_month integer not null default 0,   -- centavos
  price_year integer not null default 0,    -- centavos
  stripe_price_month text,
  stripe_price_year text,
  features jsonb default '[]'::jsonb,
  limits jsonb default '{}'::jsonb,
  highlighted boolean default false,
  sort_order integer default 0
);

-- ── Assinaturas ───────────────────────────────────────────────────────
create table if not exists public.app_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan_slug text not null default 'inicial',
  status text not null default 'inactive',  -- active | trialing | canceled | inactive | past_due
  stripe_customer_id text,
  stripe_subscription_id text,
  cycle text,                               -- month | year
  current_period_end timestamptz,
  refund_eligible_until timestamptz,
  cancel_at_period_end boolean default false,
  updated_at timestamptz default now()
);

-- ── Eventos de pagamento (idempotência do webhook) ────────────────────
create table if not exists public.app_payment_events (
  id text primary key,                      -- stripe event id
  type text,
  user_id uuid,
  created_at timestamptz default now()
);

-- ── QR Codes (estáticos + dinâmicos) ──────────────────────────────────
create table if not exists public.qr_codes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  slug text unique,                         -- p/ dinâmicos: /r/<slug>
  title text not null default 'Meu QR Code',
  qr_type text not null default 'url',      -- url|text|wifi|pix|vcard|email|sms|phone|whatsapp|geo
  is_dynamic boolean default false,
  destination text not null default '',     -- conteúdo/URL alvo (editável p/ dinâmicos)
  payload jsonb default '{}'::jsonb,        -- dados estruturados (wifi, pix, vcard...)
  folder text,
  -- estilo
  fg_color text default '#000000',
  bg_color text default '#ffffff',
  logo_url text,
  style jsonb default '{}'::jsonb,
  scan_count integer default 0,
  active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_qr_user on public.qr_codes(user_id);
create index if not exists idx_qr_slug on public.qr_codes(slug);

-- ── Scans (analytics) ─────────────────────────────────────────────────
create table if not exists public.qr_scans (
  id uuid primary key default gen_random_uuid(),
  qr_id uuid not null references public.qr_codes(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  device text,        -- mobile | desktop | tablet
  os text,
  browser text,
  country text,
  region text,
  referer text,
  ua text,
  created_at timestamptz default now()
);
create index if not exists idx_scan_qr on public.qr_scans(qr_id);
create index if not exists idx_scan_user_date on public.qr_scans(user_id, created_at);

-- ── RLS ───────────────────────────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.app_subscriptions enable row level security;
alter table public.qr_codes enable row level security;
alter table public.qr_scans enable row level security;
alter table public.app_plans enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "own sub" on public.app_subscriptions;
create policy "own sub" on public.app_subscriptions for select using (auth.uid() = user_id);

drop policy if exists "own qr" on public.qr_codes;
create policy "own qr" on public.qr_codes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own scans" on public.qr_scans;
create policy "own scans" on public.qr_scans for select using (auth.uid() = user_id);

drop policy if exists "plans public read" on public.app_plans;
create policy "plans public read" on public.app_plans for select using (true);

-- ── Trigger: cria profile + subscription c/ trial 7 dias ──────────────
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, plan_slug, trial_ends_at)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''), 'inicial', now() + interval '7 days')
  on conflict (id) do nothing;

  insert into public.app_subscriptions (user_id, plan_slug, status)
  values (new.id, 'inicial', 'trialing')
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Incremento de scan (RPC, usado pela rota pública /r/[slug]) ───────
create or replace function public.bump_scan(p_qr_id uuid)
returns void language sql security definer set search_path = public as $$
  update public.qr_codes set scan_count = scan_count + 1, updated_at = now() where id = p_qr_id;
$$;

-- ── Seed dos planos ───────────────────────────────────────────────────
insert into public.app_plans (slug, name, description, price_month, price_year, stripe_price_month, stripe_price_year, highlighted, sort_order, features, limits)
values
  ('inicial', 'Inicial', 'Testar / uso pessoal', 0, 0, null, null, false, 0,
    '["2 QR Codes dinâmicos","QR estáticos ilimitados","500 scans/mês","Tipos: URL, Texto, Wi-Fi, PIX","Personalização básica","Export PNG","Analytics básico","Histórico de 7 dias"]'::jsonb,
    '{"dynamic_qr":2,"scans_month":500,"qr_types":4,"export":["png"],"logo":false,"bulk":false,"api":false,"members":1,"analytics_days":7,"white_label":false}'::jsonb),
  ('starter', 'Starter', 'Autônomo / pequeno negócio', 1900, 18200, 'price_1Tlr49J6zI3LognzBoGZvte9', 'price_1Tlr4AJ6zI3LognzxC3WYVRr', false, 1,
    '["15 QR Codes dinâmicos","5.000 scans/mês","Todos os 10 tipos de QR","Logo + molduras","Export PNG + SVG","Analytics por dispositivo/período","Organização em pastas","Histórico de 90 dias","Sem marca Qriar","Suporte por e-mail"]'::jsonb,
    '{"dynamic_qr":15,"scans_month":5000,"qr_types":10,"export":["png","svg"],"logo":true,"bulk":false,"api":false,"members":1,"analytics_days":90,"white_label":false}'::jsonb),
  ('pro', 'Pro', 'PME / marketing / agência', 4900, 47000, 'price_1Tlr4BJ6zI3LognzkZqbE1jQ', 'price_1Tlr4BJ6zI3Lognz9pikO3sx', true, 2,
    '["100 QR Codes dinâmicos","50.000 scans/mês","Analytics avançado (local, device, navegador)","Geração em lote (CSV)","Export PNG, SVG, PDF, EPS","Molduras e templates premium","API de integração (REST)","3 membros de equipe","Redirecionamento programável","Suporte prioritário"]'::jsonb,
    '{"dynamic_qr":100,"scans_month":50000,"qr_types":10,"export":["png","svg","pdf","eps"],"logo":true,"bulk":true,"api":true,"members":3,"analytics_days":365,"white_label":false}'::jsonb),
  ('enterprise', 'Enterprise', 'Rede / franquia / equipe', 14900, 143000, 'price_1Tlr4DJ6zI3LognzORLRgajm', 'price_1Tlr4DJ6zI3LognzuagqdV48', false, 3,
    '["QR dinâmicos ilimitados","Scans ilimitados","Membros ilimitados + permissões","Domínio próprio (white-label)","SSO e log de auditoria","Webhooks e API ampliada","Relatórios agendados","Gerente de conta dedicado (SLA)"]'::jsonb,
    '{"dynamic_qr":-1,"scans_month":-1,"qr_types":10,"export":["png","svg","pdf","eps"],"logo":true,"bulk":true,"api":true,"members":-1,"analytics_days":-1,"white_label":true}'::jsonb)
on conflict (slug) do update set
  name = excluded.name, description = excluded.description,
  price_month = excluded.price_month, price_year = excluded.price_year,
  stripe_price_month = excluded.stripe_price_month, stripe_price_year = excluded.stripe_price_year,
  highlighted = excluded.highlighted, sort_order = excluded.sort_order,
  features = excluded.features, limits = excluded.limits;

notify pgrst, 'reload schema';
