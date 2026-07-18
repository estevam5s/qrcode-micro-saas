import type { MetadataRoute } from 'next'
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Qriar — QR Codes dinâmicos com analytics',
    short_name: 'Qriar',
    description: 'Crie QR Codes dinâmicos, personalizados e rastreáveis com analytics em tempo real.',
    start_url: '/', display: 'standalone', background_color: '#0b0713', theme_color: '#7c3aed',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
