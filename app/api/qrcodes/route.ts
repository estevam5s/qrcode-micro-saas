import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase"
import { getUserFromRequest, getAccessForUser } from "@/lib/saas"
import { randomSlug } from "@/lib/qr"

export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const user = await getUserFromRequest(req)
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const db = createAdminClient()
  const { data } = await db.from("qr_codes").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(500)
  return NextResponse.json({ qrcodes: data || [] })
}

export async function POST(req: Request) {
  const user = await getUserFromRequest(req)
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const acc = await getAccessForUser(user.id, user.email)
  const body = await req.json().catch(() => ({}))
  const db = createAdminClient()
  const limits: any = acc.limits || {}

  const isDynamic = !!body.is_dynamic
  // gating: limite de QR dinâmicos
  if (isDynamic) {
    if (!acc.hasAccess && acc.realSlug === "inicial" && false) { /* inicial pode criar até limite */ }
    const max = limits.dynamic_qr ?? 2
    if (max !== -1) {
      const { count } = await db.from("qr_codes").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("is_dynamic", true)
      if ((count || 0) >= max) {
        return NextResponse.json({ error: `Limite de QR Codes dinâmicos do plano atingido (${max}). Faça upgrade.`, code: "LIMIT" }, { status: 402 })
      }
    }
  }
  // gating: tipo permitido
  const typesAllowed = limits.qr_types ?? 4
  const basicTypes = ["url", "text", "wifi", "pix"]
  if (typesAllowed !== 10 && typesAllowed <= 4 && !basicTypes.includes(body.qr_type)) {
    return NextResponse.json({ error: `O tipo "${body.qr_type}" está disponível a partir do plano Starter.`, code: "TYPE_LOCKED" }, { status: 402 })
  }

  let slug: string | null = null
  if (isDynamic) {
    for (let i = 0; i < 5; i++) {
      const cand = randomSlug()
      const { data: ex } = await db.from("qr_codes").select("id").eq("slug", cand).maybeSingle()
      if (!ex) { slug = cand; break }
    }
  }

  const { data, error } = await db.from("qr_codes").insert({
    user_id: user.id,
    slug,
    title: body.title || "Meu QR Code",
    qr_type: body.qr_type || "url",
    is_dynamic: isDynamic,
    destination: body.destination || "",
    payload: body.payload || {},
    folder: body.folder || null,
    fg_color: body.fg_color || "#000000",
    bg_color: body.bg_color || "#ffffff",
    logo_url: body.logo_url || null,
    style: body.style || {},
  }).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ qrcode: data })
}

export async function PATCH(req: Request) {
  const user = await getUserFromRequest(req)
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const body = await req.json().catch(() => ({}))
  if (!body.id) return NextResponse.json({ error: "id obrigatório" }, { status: 400 })
  const db = createAdminClient()
  const patch: any = { updated_at: new Date().toISOString() }
  for (const k of ["title", "destination", "payload", "folder", "fg_color", "bg_color", "logo_url", "style", "active"]) {
    if (body[k] !== undefined) patch[k] = body[k]
  }
  const { data, error } = await db.from("qr_codes").update(patch).eq("id", body.id).eq("user_id", user.id).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ qrcode: data })
}

export async function DELETE(req: Request) {
  const user = await getUserFromRequest(req)
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const id = new URL(req.url).searchParams.get("id")
  if (!id) return NextResponse.json({ error: "id obrigatório" }, { status: 400 })
  await createAdminClient().from("qr_codes").delete().eq("id", id).eq("user_id", user.id)
  return NextResponse.json({ ok: true })
}
