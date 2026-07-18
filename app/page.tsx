"use client"

import { useState } from "react"
import Link from "next/link"
import { QrCode, RefreshCw, BarChart3, Palette, Wifi, Smartphone, ArrowRight, Check, Layers, Code2 } from "lucide-react"
import { QrPreview } from "@/components/qr-preview"
import { HomePricing } from "@/components/home-pricing"
import { NavAuth } from "@/components/nav-auth"
import { MobileMenu } from "@/components/mobile-menu"
import { SiteFooter } from "@/components/site-footer"
import { GradientBars } from "@/components/gradient-bars"
import { FeedbackWidget } from "@/components/feedback-widget"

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
            <img src="/brand-logo.png" alt="Qriar" className="size-8 rounded-lg object-contain" />
            Qriar
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-400">
            <a href="#recursos" className="hover:text-white transition">Recursos</a>
            <a href="#demo" className="hover:text-white transition">Demo</a>
            <a href="#planos" className="hover:text-white transition">Planos</a>
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex md:items-center md:gap-3">
              <NavAuth />
            </div>
            <MobileMenu />
          </div>
        </div>
      </header>

      <section className="relative flex flex-col items-center overflow-hidden px-6 pt-20 pb-24">
        <GradientBars />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#0a0a12]/40 via-[#0a0a12]/70 to-[#0a0a12]" />
        <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-brand-light backdrop-blur-sm">
            <QrCode className="size-3.5" /> QR Codes dinâmicos com analytics em tempo real
          </span>
          <h1 className="mt-8 leading-tight tracking-tight text-white">
            <span className="block text-[clamp(1.75rem,6vw,3.5rem)] font-semibold">Crie QR Codes que você</span>
            <span className="block font-serif text-[clamp(1.75rem,6vw,3.5rem)] italic text-brand-light">edita quando quiser.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-300">
            Gere, personalize e rastreie QR Codes dinâmicos. Mude o destino sem reimprimir e acompanhe cada scan.
          </p>
          <div id="demo" className="mx-auto mt-10 w-full max-w-lg rounded-2xl border border-white/10 bg-[#0a0a12]/70 p-6 backdrop-blur-md">
            <p className="mb-3 flex items-center justify-center gap-2 text-sm text-slate-400"><Smartphone className="size-4 text-brand-light" /> Experimente: digite uma URL</p>
            <input value={demo} onChange={(e) => setDemo(e.target.value)} placeholder="https://seu-site.com"
              className="mb-5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-brand/50" />
            <div className="mx-auto w-fit"><QrPreview value={demo} fg="#0a0a12" title="qriar-demo" /></div>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/login?mode=signup" className="flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-white transition hover:bg-brand-dark">Começar grátis <ArrowRight className="size-4" /></Link>
            <a href="#recursos" className="rounded-lg border border-white/15 px-6 py-3 text-center font-medium text-white transition hover:bg-white/5">Ver recursos</a>
          </div>
          <p className="mt-4 text-xs text-slate-500">7 dias grátis no nível Pro · Sem cartão · Cancele quando quiser</p>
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

      <SiteFooter />
      <FeedbackWidget />
    </main>
  )
}
