import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase"
import { buildContent } from "@/lib/qr"

export const dynamic = "force-dynamic"

function parseUA(ua: string) {
  const u = ua.toLowerCase()
  let device = "desktop"
  if (/mobile|iphone|android(?!.*tablet)|ipod/.test(u)) device = "mobile"
  else if (/ipad|tablet/.test(u)) device = "tablet"
  let os = "outro"
  if (/windows/.test(u)) os = "Windows"
  else if (/android/.test(u)) os = "Android"
  else if (/iphone|ipad|ios|mac os/.test(u)) os = /mac os/.test(u) && !/iphone|ipad/.test(u) ? "macOS" : "iOS"
  else if (/linux/.test(u)) os = "Linux"
  let browser = "outro"
  if (/edg\//.test(u)) browser = "Edge"
  else if (/chrome|crios/.test(u)) browser = "Chrome"
  else if (/firefox|fxios/.test(u)) browser = "Firefox"
  else if (/safari/.test(u)) browser = "Safari"
  return { device, os, browser }
}

export async function GET(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params
  const db = createAdminClient()
  const { data: qr } = await db.from("qr_codes").select("*").eq("slug", slug).maybeSingle()

  if (!qr || !qr.active) {
    return new NextResponse("QR Code não encontrado ou inativo.", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } })
  }

  // registra o scan (best-effort, não bloqueia o redirect)
  try {
    const ua = req.headers.get("user-agent") || ""
    const { device, os, browser } = parseUA(ua)
    const country = req.headers.get("x-vercel-ip-country") || null
    const region = req.headers.get("x-vercel-ip-country-region") || null
    await db.from("qr_scans").insert({
      qr_id: qr.id, user_id: qr.user_id, device, os, browser, country, region,
      referer: req.headers.get("referer") || null, ua: ua.slice(0, 500),
    })
    await db.rpc("bump_scan", { p_qr_id: qr.id })
  } catch { /* ignora falha de log */ }

  // destino: para URL/whatsapp/etc. redireciona; para conteúdo "texto" mostra página simples
  const target = qr.qr_type === "url" ? qr.destination : buildContent(qr.qr_type, qr.destination, qr.payload || {})
  if (/^https?:\/\//i.test(target)) {
    return NextResponse.redirect(target, 302)
  }
  if (qr.qr_type === "whatsapp" || qr.qr_type === "phone" || qr.qr_type === "email" || qr.qr_type === "sms" || qr.qr_type === "geo") {
    return NextResponse.redirect(target, 302)
  }
  // conteúdo textual (texto, wifi, pix, vcard): exibe em página simples
  return new NextResponse(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
     <title>${qr.title}</title>
     <body style="font-family:system-ui;background:#0a0a12;color:#e2e8f0;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px">
     <div style="max-width:480px;text-align:center">
       <h1 style="color:#a78bfa">${qr.title}</h1>
       <pre style="white-space:pre-wrap;word-break:break-word;background:#1a1a2e;padding:16px;border-radius:12px;text-align:left">${
         target.replace(/</g, "&lt;")
       }</pre>
       <p style="color:#64748b;font-size:13px">Gerado com Qriar</p>
     </div></body>`,
    { headers: { "content-type": "text/html; charset=utf-8" } }
  )
}
