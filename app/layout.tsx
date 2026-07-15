import "@/styles/globals.css"
import ChatWidgetMount from "@/components/ChatWidgetMount";
import { ScrollFX } from "@/components/scroll-fx";
import { Inter } from "next/font/google"
import type React from "react"
import { AuthProvider } from "@/contexts/auth-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Qriar — QR Codes dinâmicos com analytics",
  description:
    "Crie, personalize e rastreie QR Codes dinâmicos (editáveis) com analytics de scans. QR Code PIX, vCard, Wi-Fi e mais. Comece grátis.",
  metadataBase: new URL("https://qrcode-micro-saas.vercel.app"),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={inter.className}><ScrollFX />
        <AuthProvider>{children}</AuthProvider>
      <ChatWidgetMount appName="QR Studio" accent="#8b5cf6" /></body>
    </html>
  )
}
