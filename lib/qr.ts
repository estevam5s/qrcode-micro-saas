// Constrói o conteúdo final do QR a partir do tipo + payload.
// Para QR dinâmico, o conteúdo é sempre a URL de redirecionamento (/r/<slug>).

export const QR_TYPES = [
  { value: "url", label: "URL / Link" },
  { value: "text", label: "Texto" },
  { value: "wifi", label: "Wi-Fi" },
  { value: "pix", label: "PIX (copia e cola)" },
  { value: "vcard", label: "Cartão de contato (vCard)" },
  { value: "email", label: "E-mail" },
  { value: "sms", label: "SMS" },
  { value: "phone", label: "Telefone" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "geo", label: "Localização" },
] as const

export type QrType = (typeof QR_TYPES)[number]["value"]

function esc(s = "") {
  return String(s).replace(/([\\;,:"])/g, "\\$1")
}

// CRC16-CCITT (necessário p/ o payload PIX / BR Code)
function crc16(payload: string): string {
  let crc = 0xffff
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1
      crc &= 0xffff
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0")
}

function emv(id: string, value: string): string {
  const len = value.length.toString().padStart(2, "0")
  return `${id}${len}${value}`
}

// Gera BR Code PIX estático (copia e cola)
export function buildPix(p: { key: string; name?: string; city?: string; amount?: string; txid?: string }): string {
  const name = (p.name || "RECEBEDOR").toUpperCase().slice(0, 25)
  const city = (p.city || "SAO PAULO").toUpperCase().slice(0, 15)
  const gui = emv("00", "br.gov.bcb.pix") + emv("01", p.key)
  const mai = emv("26", gui)
  let payload =
    emv("00", "01") +
    mai +
    emv("52", "0000") +
    emv("53", "986") +
    (p.amount ? emv("54", parseFloat(p.amount).toFixed(2)) : "") +
    emv("58", "BR") +
    emv("59", name) +
    emv("60", city) +
    emv("62", emv("05", p.txid || "***"))
  payload += "6304"
  return payload + crc16(payload)
}

// Conteúdo "estático" (quando is_dynamic = false)
export function buildContent(qrType: QrType, destination: string, payload: Record<string, any> = {}): string {
  switch (qrType) {
    case "url":
    case "text":
      return destination || ""
    case "phone":
      return `tel:${destination}`
    case "sms":
      return `SMSTO:${destination}:${payload.message || ""}`
    case "email":
      return `mailto:${destination}?subject=${encodeURIComponent(payload.subject || "")}&body=${encodeURIComponent(payload.body || "")}`
    case "whatsapp": {
      const num = String(destination).replace(/\D/g, "")
      return `https://wa.me/${num}${payload.message ? `?text=${encodeURIComponent(payload.message)}` : ""}`
    }
    case "geo":
      return `geo:${payload.lat || destination},${payload.lng || ""}`
    case "wifi":
      return `WIFI:T:${payload.encryption || "WPA"};S:${esc(payload.ssid || destination)};P:${esc(payload.password || "")};${payload.hidden ? "H:true;" : ""};`
    case "pix":
      return buildPix({ key: destination, name: payload.name, city: payload.city, amount: payload.amount, txid: payload.txid })
    case "vcard":
      return [
        "BEGIN:VCARD", "VERSION:3.0",
        `N:${payload.lastName || ""};${payload.firstName || destination};;;`,
        `FN:${payload.firstName || destination} ${payload.lastName || ""}`,
        payload.org ? `ORG:${payload.org}` : "",
        payload.phone ? `TEL:${payload.phone}` : "",
        payload.email ? `EMAIL:${payload.email}` : "",
        payload.url ? `URL:${payload.url}` : "",
        "END:VCARD",
      ].filter(Boolean).join("\n")
    default:
      return destination || ""
  }
}

export function randomSlug(len = 7): string {
  const chars = "abcdefghijkmnpqrstuvwxyz23456789"
  let s = ""
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return s
}
