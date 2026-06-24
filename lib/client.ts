// Helpers usados apenas no browser
export function siteUrlClient(): string {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_SITE_URL || window.location.origin
  }
  return process.env.NEXT_PUBLIC_SITE_URL || "https://qrcode-micro-saas.vercel.app"
}
