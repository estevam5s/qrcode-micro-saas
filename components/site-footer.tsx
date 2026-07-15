import Link from "next/link";
import { QrCode, Mail, MessageCircle, Globe, ArrowUp, Heart, Lock, ShieldCheck } from "lucide-react";

const COLS: { h: string; items: [string, string][] }[] = [
  { h: "Produto", items: [["Recursos", "/#recursos"], ["Demo", "/#demo"], ["Planos", "/#planos"], ["Criar conta", "/login?mode=signup"]] },
  { h: "Empresa", items: [["Sobre", "/#recursos"], ["Contato", "mailto:contato@qriar.com.br"], ["Entrar", "/login"]] },
  { h: "Legal", items: [["Termos de uso", "/legal/termos"], ["Política de Privacidade", "/legal/privacidade"], ["Política de Cookies", "/legal/cookies"], ["LGPD", "/legal/lgpd"]] },
];

const SOCIAL: [any, string, string][] = [
  [Mail, "E-mail", "mailto:contato@qriar.com.br"],
  [MessageCircle, "WhatsApp", "https://wa.me/"],
  [Globe, "Site", "https://qrcode-micro-saas.vercel.app"],
];

// Footer completo (design system footer.md) com LGPD, Cookies, Termos, Privacidade e selos SSL/LGPD.
export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a12]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 font-bold text-white">
              <span className="grid size-8 place-items-center rounded-lg bg-brand"><QrCode className="size-5 text-white" /></span> Qriar
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              QR Codes dinâmicos com analytics, personalização e API. Crie, gerencie e acompanhe seus QR Codes num só lugar.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400"><Lock className="size-3" /> SSL Secured</span>
              <span className="inline-flex items-center gap-1 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand-light"><ShieldCheck className="size-3" /> LGPD Compliant</span>
            </div>
          </div>
          {COLS.map((c) => (
            <div key={c.h}>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-white">{c.h}</h4>
              <ul className="space-y-2">
                {c.items.map(([label, href]) => (
                  <li key={label}><Link href={href} className="text-sm text-slate-400 transition-colors hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-3">
            {SOCIAL.map(([Icon, label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid size-10 place-items-center rounded-xl border border-dashed border-white/15 text-slate-400 transition-transform hover:-translate-y-1 hover:text-brand-light">
                <Icon className="size-5" />
              </a>
            ))}
          </div>
          <a href="#top" className="flex items-center gap-1.5 rounded-full border border-dashed border-white/15 px-4 py-2 text-xs text-slate-400 transition-colors hover:text-white"><ArrowUp className="size-3.5" /> Voltar ao topo</a>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <span>© {new Date().getFullYear()} Qriar · QR Codes dinâmicos com analytics.</span>
          <span className="flex items-center gap-1">Feito com <Heart className="size-3.5 fill-brand text-brand" /> no Brasil</span>
        </div>
      </div>
    </footer>
  );
}
