<div align="center">

<img src="public/brand-logo.png" alt="Qriar" width="130" />

# Qriar — QR Codes Dinâmicos com Analytics

**Crie QR Codes que você edita quando quiser: destino dinâmico, rastreio de cada scan (dispositivo, local, período), QR Code PIX e analytics — sem reimprimir.**

O **Qriar** gera **QR Codes dinâmicos**: o destino pode ser editado a qualquer momento sem reimprimir o código, e cada leitura é rastreada (dispositivo, local, período) com **analytics**. Suporta QR Code **PIX**, personalização e planos — ideal para marketing e operações.

🔗 **Produção:** [qrcode-micro-saas.vercel.app](https://qrcode-micro-saas.vercel.app)

<br/>

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Radix_UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![QR_Code](https://img.shields.io/badge/QR_Code-000000?style=for-the-badge&logo=qrcode&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)

</div>

---

## 🎯 O que é o Qriar

Um **gerador de QR Code dinâmico com analytics**: cria códigos cujo destino você troca depois, mede cada scan e entrega relatórios — muito além do QR estático que não dá para editar nem medir.

## 👥 Para quem serve

- **Marketing** que quer medir e editar campanhas com QR.
- **Negócios** que usam QR em cardápios, embalagens e materiais.
- Quem precisa de **QR PIX** e rastreio de scans.

## ✨ Funcionalidades

- **QR dinâmico** — destino editável sem reimprimir (`/app`, `/api/qrcodes`)
- **Analytics** — scans por dispositivo/local/período (`/app/analytics`, `/api/analytics`)
- **QR Code PIX** — pagamento por QR
- **Personalização** — cores e estilo do código
- **Billing e admin** — (`/app/billing`, `/app/admin`)

## 💳 Billing (Stripe)

`/api/checkout` → `/api/webhook` (assinado) → `/api/portal`. Nº de QR dinâmicos e scans por plano.

## 🧰 Stack tecnológica

- **Next.js** (App Router) · **React** · **TypeScript**
- **Tailwind CSS** + **Radix UI**
- **Supabase** (Postgres, Auth, RLS)
- **Stripe** (assinaturas) · geração/leitura de QR · **Vercel**

## 🧭 Rotas principais

- **Público**: `/`, `/login`, `/2fa`, `/legal/[doc]`
- **App**: `/app`, `/app/analytics`, `/app/billing`, `/app/admin`
- **API**: `/api/qrcodes`, `/api/analytics`, `/api/plans`, `/api/checkout`, `/api/subscription`, `/api/portal`, `/api/webhook`, `/api/admin`

## 🔐 Variáveis de ambiente

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## ▶️ Como rodar localmente

```bash
npm install\ncp .env.example .env.local   # preencha as variáveis\nnpm run dev
```

## 📜 Scripts

| Script | Ação |\n|---|---|\n| `npm run dev` | desenvolvimento |\n| `npm run build` | build de produção |\n| `npm run start` | sobe o build |\n| `npm run lint` | lint |

## 🛡️ Segurança

- Autenticação e isolamento de dados por conta (RLS no Supabase).\n- Webhooks de pagamento assinados; chave `service_role` restrita ao servidor.\n- 2FA quando disponível e boas práticas de headers/CSP.

## 🗺️ Roadmap

- QR com logo no centro
- Campanhas com UTM automático
- Geolocalização detalhada de scans
- API pública para automação

## 📄 Licença

Projeto proprietário. Todos os direitos reservados ao autor.

---

<div align="center">
Feito com ❤ · <a href="https://qrcode-micro-saas.vercel.app">qrcode-micro-saas.vercel.app</a>
</div>
