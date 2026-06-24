import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase"
import { getUserFromRequest, getAccessForUser } from "@/lib/saas"

export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const user = await getUserFromRequest(req)
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  const acc = await getAccessForUser(user.id, user.email)
  const db = createAdminClient()
  const url = new URL(req.url)
  const qrId = url.searchParams.get("qr")
  const days = Math.min(parseInt(url.searchParams.get("days") || "30", 10), 365)
  const since = new Date(Date.now() - days * 86400000).toISOString()

  let q = db.from("qr_scans").select("device,os,browser,country,created_at").eq("user_id", user.id).gte("created_at", since)
  if (qrId) q = q.eq("qr_id", qrId)
  const { data: scans } = await q.limit(50000)

  const list = scans || []
  const byDay: Record<string, number> = {}
  const byDevice: Record<string, number> = {}
  const byCountry: Record<string, number> = {}
  const byBrowser: Record<string, number> = {}
  for (const s of list) {
    const d = (s.created_at as string).slice(0, 10)
    byDay[d] = (byDay[d] || 0) + 1
    if (s.device) byDevice[s.device] = (byDevice[s.device] || 0) + 1
    if (s.country) byCountry[s.country] = (byCountry[s.country] || 0) + 1
    if (s.browser) byBrowser[s.browser] = (byBrowser[s.browser] || 0) + 1
  }
  // total geral de QR e scans do usuário
  const [{ count: totalQr }, { count: totalDynamic }] = await Promise.all([
    db.from("qr_codes").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    db.from("qr_codes").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("is_dynamic", true),
  ])

  return NextResponse.json({
    total_scans: list.length,
    total_qr: totalQr || 0,
    total_dynamic: totalDynamic || 0,
    by_day: byDay, by_device: byDevice, by_country: byCountry, by_browser: byBrowser,
    advanced: (acc.limits as any)?.analytics_days >= 365 || acc.isAdmin,
  })
}
