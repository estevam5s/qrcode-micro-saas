"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import { useAuth, authFetch } from "@/contexts/auth-context"
import { QrPreview } from "@/components/qr-preview"
import { QR_TYPES, buildContent, QrType } from "@/lib/qr"
import { siteUrlClient } from "@/lib/client"
import { Plus, Trash2, Pencil, Zap, BarChart3, X, Loader2, QrCode as QrIcon, ExternalLink } from "lucide-react"

type QrRow = {
  id: string; slug: string | null; title: string; qr_type: QrType; is_dynamic: boolean
  destination: string; payload: any; fg_color: string; bg_color: string; logo_url: string | null
  scan_count: number; active: boolean; created_at: string
}

const BASIC_TYPES = ["url", "text", "wifi", "pix"]

export default function DashboardPage() {
  const { sub, isAdmin } = useAuth()
  const [list, setList] = useState<QrRow[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<QrRow | null>(null)

  const limits: any = sub?.limits || {}
  const typesAllowed = isAdmin ? 10 : (limits.qr_types ?? 4)
  const maxDynamic = isAdmin ? -1 : (limits.dynamic_qr ?? 2)
  const dynamicUsed = list.filter((q) => q.is_dynamic).length

  const load = useCallback(async () => {
    const r = await authFetch("/api/qrcodes")
    if (r.ok) setList((await r.json()).qrcodes || [])
    setLoading(false)
  }, [])
  useEffect(() => { load() }, [load])

  async function remove(id: string) {
    if (!confirm("Excluir este QR Code? Esta ação não pode ser desfeita.")) return
    await authFetch(`/api/qrcodes?id=${id}`, { method: "DELETE" })
    load()
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Meus QR Codes</h1>
          <p className="text-sm text-slate-500 mt-1">
            {dynamicUsed} {maxDynamic === -1 ? "" : `/ ${maxDynamic}`} QR dinâmicos usados ·{" "}
            {sub?.trial_active ? "Teste Pro ativo" : `Plano ${sub?.plan?.name || "Inicial"}`}
          </p>
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true) }} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-medium transition">
          <Plus className="size-4" /> Criar QR Code
        </button>
      </div>

      {loading ? (
        <div className="grid place-items-center py-20"><Loader2 className="size-6 text-brand animate-spin" /></div>
      ) : list.length === 0 ? (
        <div className="mt-16 text-center">
          <div className="size-16 rounded-2xl bg-brand/15 grid place-items-center mx-auto"><QrIcon className="size-8 text-brand-light" /></div>
          <h2 className="mt-5 text-xl font-semibold text-white">Crie seu primeiro QR Code</h2>
          <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">QR Codes dinâmicos permitem mudar o destino sem reimprimir e acompanhar os scans.</p>
          <button onClick={() => setShowForm(true)} className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-medium">
            <Plus className="size-4" /> Criar QR Code
          </button>
        </div>
      ) : (
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((q) => (
            <QrCard key={q.id} qr={q} onEdit={() => { setEditing(q); setShowForm(true) }} onDelete={() => remove(q.id)} />
          ))}
        </div>
      )}

      {showForm && (
        <QrFormModal
          editing={editing} typesAllowed={typesAllowed} maxDynamic={maxDynamic} dynamicUsed={dynamicUsed}
          onClose={() => setShowForm(false)} onSaved={() => { setShowForm(false); load() }}
        />
      )}
    </div>
  )
}

function QrCard({ qr, onEdit, onDelete }: { qr: QrRow; onEdit: () => void; onDelete: () => void }) {
  const value = qr.is_dynamic && qr.slug ? `${siteUrlClient()}/r/${qr.slug}` : buildContent(qr.qr_type, qr.destination, qr.payload || {})
  const typeLabel = QR_TYPES.find((t) => t.value === qr.qr_type)?.label || qr.qr_type
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold text-white truncate">{qr.title}</h3>
          <div className="mt-1 flex items-center gap-2 flex-wrap">
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-400">{typeLabel}</span>
            {qr.is_dynamic && <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand/15 text-brand-light flex items-center gap-0.5"><Zap className="size-2.5" /> dinâmico</span>}
          </div>
        </div>
        <div className="flex gap-1 shrink-0">
          <button onClick={onEdit} className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white" title="Editar"><Pencil className="size-4" /></button>
          <button onClick={onDelete} className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-red-400" title="Excluir"><Trash2 className="size-4" /></button>
        </div>
      </div>
      <div className="mt-4"><QrPreview value={value} size={150} fg={qr.fg_color} bg={qr.bg_color} logo={qr.logo_url || undefined} title={qr.title} /></div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span className="flex items-center gap-1"><BarChart3 className="size-3.5" /> {qr.scan_count} scans</span>
        {qr.is_dynamic && qr.slug && (
          <a href={`${siteUrlClient()}/r/${qr.slug}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-brand-light hover:underline">
            /r/{qr.slug} <ExternalLink className="size-3" />
          </a>
        )}
      </div>
    </div>
  )
}

function QrFormModal({ editing, typesAllowed, maxDynamic, dynamicUsed, onClose, onSaved }: {
  editing: QrRow | null; typesAllowed: number; maxDynamic: number; dynamicUsed: number
  onClose: () => void; onSaved: () => void
}) {
  const [title, setTitle] = useState(editing?.title || "Meu QR Code")
  const [qrType, setQrType] = useState<QrType>(editing?.qr_type || "url")
  const [isDynamic, setIsDynamic] = useState(editing ? editing.is_dynamic : true)
  const [destination, setDestination] = useState(editing?.destination || "")
  const [payload, setPayload] = useState<any>(editing?.payload || {})
  const [fg, setFg] = useState(editing?.fg_color || "#0a0a12")
  const [bg, setBg] = useState(editing?.bg_color || "#ffffff")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isEdit = !!editing
  const canDynamicNew = maxDynamic === -1 || dynamicUsed < maxDynamic
  const previewContent = isDynamic ? `${siteUrlClient()}/r/preview` : buildContent(qrType, destination, payload)

  async function save() {
    setError(null); setSaving(true)
    const bodyBase = { title, qr_type: qrType, destination, payload, fg_color: fg, bg_color: bg }
    let r: Response
    if (isEdit) {
      r = await authFetch("/api/qrcodes", { method: "PATCH", body: JSON.stringify({ id: editing!.id, ...bodyBase }) })
    } else {
      r = await authFetch("/api/qrcodes", { method: "POST", body: JSON.stringify({ ...bodyBase, is_dynamic: isDynamic }) })
    }
    const data = await r.json()
    setSaving(false)
    if (!r.ok) { setError(data.error || "Erro ao salvar."); return }
    onSaved()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center p-4" onClick={onClose}>
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0c0c16] p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-white">{isEdit ? "Editar QR Code" : "Criar QR Code"}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="size-5" /></button>
        </div>

        {error && <p className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{error}</p>}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Field label="Título">
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="inp" />
            </Field>

            {!isEdit && (
              <Field label="Tipo de QR">
                <select value={qrType} onChange={(e) => setQrType(e.target.value as QrType)} className="inp">
                  {QR_TYPES.map((t, i) => {
                    const locked = typesAllowed <= 4 && !BASIC_TYPES.includes(t.value)
                    return <option key={t.value} value={t.value} disabled={locked}>{t.label}{locked ? " 🔒" : ""}</option>
                  })}
                </select>
              </Field>
            )}

            <DestinationFields qrType={qrType} destination={destination} setDestination={setDestination} payload={payload} setPayload={setPayload} isEdit={isEdit} />

            {!isEdit && (
              <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3">
                <button onClick={() => canDynamicNew && setIsDynamic(!isDynamic)} disabled={!canDynamicNew && !isDynamic}
                  className={`mt-0.5 h-5 w-9 rounded-full transition relative shrink-0 ${isDynamic ? "bg-brand" : "bg-white/15"} disabled:opacity-50`}>
                  <span className={`absolute top-0.5 size-4 rounded-full bg-white transition-all ${isDynamic ? "left-[18px]" : "left-0.5"}`} />
                </button>
                <div className="text-sm">
                  <p className="text-white font-medium flex items-center gap-1"><Zap className="size-3.5 text-brand-light" /> QR dinâmico</p>
                  <p className="text-xs text-slate-500">Edite o destino depois e acompanhe os scans. {!canDynamicNew && <span className="text-amber-400">Limite do plano atingido.</span>}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <Field label="Cor"><input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-full rounded-lg bg-transparent border border-white/10 cursor-pointer" /></Field>
              <Field label="Fundo"><input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-full rounded-lg bg-transparent border border-white/10 cursor-pointer" /></Field>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-white/8 bg-white/[0.02] p-6">
            <QrPreview value={previewContent || " "} size={180} fg={fg} bg={bg} title={title} />
            {isDynamic && !isEdit && <p className="mt-3 text-center text-xs text-slate-500">O QR final aponta para um link curto rastreável.</p>}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2.5 rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 text-sm">Cancelar</button>
          <button onClick={save} disabled={saving} className="px-5 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-medium flex items-center gap-2 disabled:opacity-60">
            {saving && <Loader2 className="size-4 animate-spin" />}{isEdit ? "Salvar" : "Criar QR Code"}
          </button>
        </div>
      </div>
    </div>
  )
}

function DestinationFields({ qrType, destination, setDestination, payload, setPayload, isEdit }: any) {
  const set = (k: string, v: any) => setPayload({ ...payload, [k]: v })
  switch (qrType) {
    case "url": return <Field label="URL de destino"><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="https://exemplo.com" className="inp" /></Field>
    case "text": return <Field label="Texto"><textarea value={destination} onChange={(e) => setDestination(e.target.value)} rows={3} className="inp resize-none" /></Field>
    case "phone": return <Field label="Telefone"><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="+55 11 99999-0000" className="inp" /></Field>
    case "whatsapp": return (<><Field label="Número (com DDI)"><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="5511999990000" className="inp" /></Field><Field label="Mensagem (opcional)"><input value={payload.message || ""} onChange={(e) => set("message", e.target.value)} className="inp" /></Field></>)
    case "email": return (<><Field label="E-mail"><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="contato@exemplo.com" className="inp" /></Field><Field label="Assunto"><input value={payload.subject || ""} onChange={(e) => set("subject", e.target.value)} className="inp" /></Field></>)
    case "sms": return (<><Field label="Número"><input value={destination} onChange={(e) => setDestination(e.target.value)} className="inp" /></Field><Field label="Mensagem"><input value={payload.message || ""} onChange={(e) => set("message", e.target.value)} className="inp" /></Field></>)
    case "geo": return (<div className="grid grid-cols-2 gap-3"><Field label="Latitude"><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="-23.55" className="inp" /></Field><Field label="Longitude"><input value={payload.lng || ""} onChange={(e) => set("lng", e.target.value)} placeholder="-46.63" className="inp" /></Field></div>)
    case "wifi": return (<><Field label="Nome da rede (SSID)"><input value={payload.ssid || destination} onChange={(e) => { set("ssid", e.target.value); setDestination(e.target.value) }} className="inp" /></Field><div className="grid grid-cols-2 gap-3"><Field label="Senha"><input value={payload.password || ""} onChange={(e) => set("password", e.target.value)} className="inp" /></Field><Field label="Segurança"><select value={payload.encryption || "WPA"} onChange={(e) => set("encryption", e.target.value)} className="inp"><option>WPA</option><option>WEP</option><option value="nopass">Aberta</option></select></Field></div></>)
    case "pix": return (<><Field label="Chave PIX"><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="email, CPF, telefone ou aleatória" className="inp" /></Field><div className="grid grid-cols-2 gap-3"><Field label="Nome do recebedor"><input value={payload.name || ""} onChange={(e) => set("name", e.target.value)} className="inp" /></Field><Field label="Valor (opcional)"><input value={payload.amount || ""} onChange={(e) => set("amount", e.target.value)} placeholder="0.00" className="inp" /></Field></div><Field label="Cidade"><input value={payload.city || ""} onChange={(e) => set("city", e.target.value)} placeholder="SAO PAULO" className="inp" /></Field></>)
    case "vcard": return (<><div className="grid grid-cols-2 gap-3"><Field label="Nome"><input value={payload.firstName || destination} onChange={(e) => { set("firstName", e.target.value); setDestination(e.target.value) }} className="inp" /></Field><Field label="Sobrenome"><input value={payload.lastName || ""} onChange={(e) => set("lastName", e.target.value)} className="inp" /></Field></div><div className="grid grid-cols-2 gap-3"><Field label="Telefone"><input value={payload.phone || ""} onChange={(e) => set("phone", e.target.value)} className="inp" /></Field><Field label="E-mail"><input value={payload.email || ""} onChange={(e) => set("email", e.target.value)} className="inp" /></Field></div><Field label="Empresa"><input value={payload.org || ""} onChange={(e) => set("org", e.target.value)} className="inp" /></Field></>)
    default: return <Field label="Destino"><input value={destination} onChange={(e) => setDestination(e.target.value)} className="inp" /></Field>
  }
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (<label className="block"><span className="text-xs text-slate-400 mb-1.5 block">{label}</span>{children}</label>)
}
