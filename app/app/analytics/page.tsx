"use client"

import { useEffect, useState, useCallback } from "react"
import { useAuth, authFetch } from "@/contexts/auth-context"
import { BarChart3, QrCode, Zap, Loader2, Smartphone, Monitor, Tablet, Globe, Lock } from "lucide-react"
import Link from "next/link"

type Analytics = {
  total_scans: number; total_qr: number; total_dynamic: number
  by_day: Record<string, number>; by_device: Record<string, number>
  by_country: Record<string, number>; by_browser: Record<string, number>; advanced: boolean
}

export default function AnalyticsPage() {
  const { isAdmin, sub } = useAuth()
  const [data, setData] = useState<Analytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [days, setDays] = useState(30)

  const load = useCallback(async () => {
    setLoading(true)
    const r = await authFetch(`/api/analytics?days=${days}`)
    if (r.ok) setData(await r.json())
    setLoading(false)
  }, [days])
  useEffect(() => { load() }, [load])

  const advanced = isAdmin || data?.advanced

  if (loading && !data) return <div className="grid place-items-center py-20"><Loader2 className="size-6 text-brand animate-spin" /></div>

  const cards = [
    { label: "Total de scans", value: data?.total_scans ?? 0, icon: BarChart3 },
    { label: "QR Codes", value: data?.total_qr ?? 0, icon: QrCode },
    { label: "QR dinâmicos", value: data?.total_dynamic ?? 0, icon: Zap },
  ]
  const maxDay = Math.max(1, ...Object.values(data?.by_day || {}))
  const days7 = Object.entries(data?.by_day || {}).sort().slice(-30)
  const deviceIcon = (d: string) => d === "mobile" ? Smartphone : d === "tablet" ? Tablet : Monitor

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">Scans dos seus QR Codes dinâmicos.</p>
        </div>
        <select value={days} onChange={(e) => setDays(parseInt(e.target.value))} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm outline-none">
          <option value={7}>Últimos 7 dias</option>
          <option value={30}>Últimos 30 dias</option>
          {advanced && <option value={90}>Últimos 90 dias</option>}
          {advanced && <option value={365}>Últimos 12 meses</option>}
        </select>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
            <div className="flex items-center justify-between"><span className="text-xs text-slate-500">{c.label}</span><c.icon className="size-4 text-brand-light" /></div>
            <p className="mt-3 text-3xl font-bold text-white">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.02] p-6">
        <h2 className="text-sm font-semibold text-white mb-5">Scans por dia</h2>
        {days7.length === 0 ? (
          <p className="text-sm text-slate-600 py-8 text-center">Nenhum scan registrado ainda. Compartilhe seus QR dinâmicos para ver os dados aqui.</p>
        ) : (
          <div className="flex items-end gap-1 h-40">
            {days7.map(([d, n]) => (
              <div key={d} className="flex-1 flex flex-col items-center gap-1 group">
                <div className="w-full bg-brand/70 hover:bg-brand rounded-t transition-all relative" style={{ height: `${(n / maxDay) * 100}%`, minHeight: 2 }}>
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-slate-400 opacity-0 group-hover:opacity-100">{n}</span>
                </div>
                <span className="text-[9px] text-slate-600">{d.slice(8)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <BreakdownCard title="Por dispositivo" data={data?.by_device || {}} renderIcon={(k) => { const I = deviceIcon(k); return <I className="size-3.5" /> }} />
        {advanced ? (
          <BreakdownCard title="Por país" data={data?.by_country || {}} renderIcon={() => <Globe className="size-3.5" />} empty="Sem dados de localização ainda." />
        ) : (
          <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6 relative overflow-hidden">
            <h2 className="text-sm font-semibold text-white mb-2">Por país e navegador</h2>
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Lock className="size-7 text-slate-600" />
              <p className="mt-3 text-sm text-slate-400">Analytics avançado (localização, navegador, 12 meses) está no plano <strong className="text-white">Pro</strong>.</p>
              <Link href="/app/billing" className="mt-4 px-4 py-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-medium">Fazer upgrade</Link>
            </div>
          </div>
        )}
      </div>

      {advanced && <div className="mt-6"><BreakdownCard title="Por navegador" data={data?.by_browser || {}} renderIcon={() => <Globe className="size-3.5" />} /></div>}
    </div>
  )
}

function BreakdownCard({ title, data, renderIcon, empty }: { title: string; data: Record<string, number>; renderIcon: (k: string) => React.ReactNode; empty?: string }) {
  const entries = Object.entries(data).sort((a, b) => b[1] - a[1])
  const total = entries.reduce((s, [, n]) => s + n, 0) || 1
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-6">
      <h2 className="text-sm font-semibold text-white mb-4">{title}</h2>
      {entries.length === 0 ? (
        <p className="text-sm text-slate-600 py-6 text-center">{empty || "Sem dados ainda."}</p>
      ) : (
        <div className="space-y-3">
          {entries.slice(0, 6).map(([k, n]) => (
            <div key={k}>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="flex items-center gap-1.5 text-slate-300 capitalize">{renderIcon(k)} {k}</span>
                <span className="text-slate-500">{n} ({Math.round((n / total) * 100)}%)</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden"><div className="h-full bg-brand rounded-full" style={{ width: `${(n / total) * 100}%` }} /></div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
