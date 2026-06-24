"use client"

import { useState } from "react"
import Link from "next/link"
import { QrCode, RefreshCw, BarChart3, Palette, Wifi, Smartphone, ArrowRight, Check, Layers, Code2 } from "lucide-react"
import { QrPreview } from "@/components/qr-preview"
import { HomePricing } from "@/components/home-pricing"

const FEATURES = [
  { icon: RefreshCw, title: "QR Codes dinâmicos", desc: "Mude o destino do QR a qualquer momento — sem reimprimir o material já distribuído." },
  { icon: BarChart3, title: "Analytics de scans", desc: "Veja quantas pessoas escanearam, de qual dispositivo, navegador e região, ao longo do tempo." },
  { icon: Palette, title: "Personalização", desc: "Cores, logo no centro, molduras e templates para o QR combinar com a sua marca." },
  { icon: Wifi, title: "10 tipos de QR", desc: "URL, Texto, Wi-Fi, PIX, vCard, E-mail, SMS, Telefone, WhatsApp e Localização." },
  { icon: Layers, title: "Geração em lote", desc: "Crie centenas de QR Codes de uma vez via CSV (planos Pro e Enterprise)." },
  { icon: Code2, title: "API de integração", desc: "Automatize a criação e o gerenciamento de QR Codes direto do seu sistema." },
]

export default function Home() {
  const [demo, setDemo] = useState("https://qrcode-micro-saas.vercel.app")

  return (
    <main className="min-h-screen bg-[#0a0a12] text-slate-200">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0a12]/85 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold">
            <div className="size-8 rounded-lg bg-brand grid place-items-center"><QrCode className="size-5 text-white" /></div>
            Qriar
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-400">
            <a href="#recursos" className="hover:text-white transition">Recursos</a>
            <a href="#demo" className="hover:text-white transition">Demo</a>
            <a href="#planos" className="hover:text-white transition">Planos</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-300 hover:text-white">Entrar</Link>
            <Link href="/login?mode=signup" className="px-4 py-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-medium transition">Começar grátis</Link>
          </div>
        </div>
      </header>

      <section className="relative px-6 pt-20 pb-24 overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-brand/15 blur-[120px]" />
        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs text-brand-light">
              <QrCode className="size-3.5" /> QR Codes dinâmicos com analytics
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Crie QR Codes que você <span className="text-brand-light">edita quando quiser</span>.
            </h1>
            <p className="mt-5 text-lg text-slate-400 max-w-xl">
              Gere, personalize e rastreie QR Codes dinâmicos. Mude o link de destino sem reimprimir e acompanhe cada scan em tempo real.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link href="/login?mode=signup" className="px-6 py-3 rounded-lg bg-brand hover:bg-brand-dark text-white font-medium flex items-center justify-center gap-2">Começar grátis <ArrowRight className="size-4" /></Link>
              <a href="#demo" className="px-6 py-3 rounded-lg border border-white/10 hover:bg-white/5 text-white font-medium text-center">Testar agora</a>
            </div>
            <p className="mt-4 text-xs text-slate-600">7 dias grátis no nível Pro · Sem cartão · Cancele quando quiser</p>
          </div>
          <div id="demo" className="rounded-3xl border border-white/8 bg-white/[0.02] p-8">
            <p className="text-sm text-slate-400 mb-4 flex items-center gap-2"><Smartphone className="size-4 text-brand-light" /> Experimente: digite uma URL</p>
            <input value={demo} onChange={(e) => setDemo(e.target.value)} placeholder="https://seu-site.com"
              className="w-full mb-6 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 outline-none focus:border-brand/50 text-sm" />
            <QrPreview value={demo} fg="#0a0a12" title="qriar-demo" />
            <p className="mt-4 text-center text-xs text-slate-600">Crie uma conta para ter QR <strong className="text-slate-400">dinâmicos</strong> e analytics.</p>
          </div>
        </div>
      </section>

      <section id="recursos" className="px-6 py-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-light">Recursos</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">Muito além de um gerador de QR</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
                <div className="h-11 w-11 rounded-xl bg-brand/10 grid place-items-center text-brand-light mb-4"><f.icon className="size-6" /></div>
                <h3 className="font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomePricing />

      <section className="px-6 py-24 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Pronto para rastrear seus QR Codes?</h2>
          <p className="mt-4 text-slate-400">Crie sua conta e comece com 7 dias grátis no nível Pro.</p>
          <Link href="/login?mode=signup" className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg bg-brand hover:bg-brand-dark text-white font-medium">Criar conta grátis <ArrowRight className="size-4" /></Link>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
            {["Sem cartão de crédito", "Reembolso de 7 dias", "Em conformidade com a LGPD"].map((x) => (<li key={x} className="flex items-center gap-1.5"><Check className="size-4 text-brand-light" /> {x}</li>))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-white/5 px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <span>© 2026 Qriar · QR Codes dinâmicos com analytics</span>
          <Link href="/login" className="hover:text-white">Entrar</Link>
        </div>
      </footer>
    </main>
  )
}
