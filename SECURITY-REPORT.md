# Relatório de Segurança — Qriar (qr-code-generator-saas)

**Data:** 2026-07-03 · **Escopo:** app Next.js 15 + Supabase (uso autorizado, defensivo, não-destrutivo)
**Alvo:** https://qrcode-micro-saas.vercel.app · Supabase `hakkcnvacvfxcifuprtd`

## Sumário executivo

Postura **boa**. RLS efetivo (0 tabelas com leitura anônima), webhook Stripe valida assinatura (400),
sem segredos no histórico git, **0 dependências vulneráveis**. Corrigidos headers de segurança ausentes.
Retest confirmado.

| Antes | Depois |
|---|---|
| 6 findings de headers | 2 findings LOW residuais |

## Findings & correções

### ✅ Corrigido — Headers de segurança ausentes (MÉDIO · A05)
- Faltavam CSP, X-Frame-Options (clickjacking), X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS.
- **Correção:** `next.config.mjs` → `headers()` (CSP allowlist Supabase/Stripe, XFO, nosniff, Referrer/
  Permissions, HSTS 2 anos) + `poweredByHeader:false`. Retest: 6 → 2.

### ✅ OK — RLS / PostgREST (A01) · Webhook Stripe (A08) · Dependências (A06) · Segredos
- Nenhuma tabela legível anonimamente; webhook sem assinatura → 400; **`scan-deps` = 0 findings**; nenhum
  segredo em arquivos rastreados nem no histórico git (6 ocorrências LOW = chaves públicas/falsos positivos).

## Residual (aceito · LOW)
- CSP `unsafe-inline` (runtime Next); CORS `*` em assets estáticos (sem credenciais).

## Mapa OWASP 2021
A01 ✅ · A02 ✅ (HSTS) · A03 (CSP) · A05 ✅ · A06 ✅ · A08 ✅
