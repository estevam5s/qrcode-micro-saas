"use client"

import { useRef } from "react"
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react"
import { Download } from "lucide-react"

export function QrPreview({
  value, size = 220, fg = "#000000", bg = "#ffffff", level = "M", logo, title = "qrcode",
}: {
  value: string; size?: number; fg?: string; bg?: string; level?: "L" | "M" | "Q" | "H"; logo?: string; title?: string
}) {
  const wrapRef = useRef<HTMLDivElement>(null)

  function downloadPng() {
    const canvas = wrapRef.current?.querySelector("canvas") as HTMLCanvasElement | null
    if (!canvas) return
    const a = document.createElement("a")
    a.href = canvas.toDataURL("image/png")
    a.download = `${title.replace(/\s+/g, "-").toLowerCase() || "qrcode"}.png`
    a.click()
  }

  function downloadSvg() {
    const svg = wrapRef.current?.querySelector("svg.qr-svg") as SVGElement | null
    if (!svg) return
    const data = new XMLSerializer().serializeToString(svg)
    const blob = new Blob([data], { type: "image/svg+xml" })
    const a = document.createElement("a")
    a.href = URL.createObjectURL(blob)
    a.download = `${title.replace(/\s+/g, "-").toLowerCase() || "qrcode"}.svg`
    a.click()
  }

  const imageSettings = logo ? { src: logo, height: size * 0.22, width: size * 0.22, excavate: true } : undefined

  return (
    <div className="flex flex-col items-center gap-4">
      <div ref={wrapRef} className="rounded-2xl p-4 bg-white inline-block shadow-lg">
        <QRCodeCanvas value={value || " "} size={size} fgColor={fg} bgColor={bg} level={level} marginSize={2} imageSettings={imageSettings} />
        {/* SVG escondido para export vetorial */}
        <div className="hidden">
          <QRCodeSVG className="qr-svg" value={value || " "} size={size} fgColor={fg} bgColor={bg} level={level} marginSize={2} imageSettings={imageSettings} />
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={downloadPng} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-medium transition">
          <Download className="size-4" /> PNG
        </button>
        <button onClick={downloadSvg} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 hover:bg-white/5 text-white text-sm font-medium transition">
          <Download className="size-4" /> SVG
        </button>
      </div>
    </div>
  )
}
