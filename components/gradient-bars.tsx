"use client"

// Fundo de barras gradiente animadas (adaptado do design hero.md), na cor da marca (violet).
export function GradientBars({ count = 15 }: { count?: number }) {
  const height = (index: number, total: number) => {
    const position = index / (total - 1)
    const distanceFromCenter = Math.abs(position - 0.5)
    const pct = Math.pow(distanceFromCenter * 2, 1.2)
    return 30 + (100 - 30) * pct
  }
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <style>{`@keyframes pulseBar{0%{opacity:.55}100%{opacity:1}}`}</style>
      <div className="flex h-full w-full" style={{ transform: "translateZ(0)" }}>
        {Array.from({ length: count }).map((_, i) => {
          const h = height(i, count)
          return (
            <div
              key={i}
              style={{
                flex: `1 0 calc(100% / ${count})`,
                maxWidth: `calc(100% / ${count})`,
                height: "100%",
                background: "linear-gradient(to top, rgba(124,58,237,0.85), transparent)",
                transform: `scaleY(${h / 100})`,
                transformOrigin: "bottom",
                transition: "transform 0.5s ease-in-out",
                animation: "pulseBar 2s ease-in-out infinite alternate",
                animationDelay: `${i * 0.1}s`,
                boxSizing: "border-box",
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
