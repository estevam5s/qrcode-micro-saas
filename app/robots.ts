import type { MetadataRoute } from 'next'
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/app', '/api', '/2fa'] }, sitemap: 'https://qrcode-micro-saas.vercel.app/sitemap.xml' }
}
