"use client"

import { Suspense, useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import AuthExperience from "@/components/auth-experience"

export const dynamic = "force-dynamic"

const HERO = "https://images.unsplash.com/photo-1622037022824-0c71d511ef3c?w=1400&q=80" // QR code / mobile

export default function LoginPage() {
  return <Suspense fallback={null}><Inner /></Suspense>
}

function Inner() {
  const router = useRouter()
  const params = useSearchParams()
  const next = params.get("next") || "/app"
  const { signIn, signInWithGoogle, signUp } = useAuth()
  const [mode, setMode] = useState<"login" | "register">(params.get("mode") === "signup" ? "register" : "login")
  useEffect(() => { if (params.get("mode") === "signup") setMode("register") }, [params])

  async function onLogin(email: string, password: string) {
    const { error } = await signIn(email, password)
    if (error) return "E-mail ou senha incorretos."
    router.push(next)
  }
  async function onRegister({ name, email, password }: { name: string; email: string; password: string }) {
    const { error } = await signUp(email, password, name)
    if (error) return error.message || "Não foi possível criar a conta."
    router.push(next)
  }
  async function onGoogle() { await signInWithGoogle() }

  return (
    <AuthExperience
      mode={mode}
      appName="QR Studio"
      logoSrc="/brand-logo.png"
      siteUrl="/"
      heroImageSrc={HERO}
      heroTagline="QR Codes dinâmicos e rastreáveis para o seu negócio."
      accent="#0ea5e9"
      onLogin={onLogin}
      onRegister={onRegister}
      onGoogle={onGoogle}
      onSwitchMode={() => setMode((m) => (m === "login" ? "register" : "login"))}
    />
  )
}
