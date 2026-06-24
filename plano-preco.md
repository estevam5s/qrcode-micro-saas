# Qriar — Plano de Preços & Análise de Mercado

> **Qriar** é uma plataforma SaaS brasileira de **QR Codes dinâmicos com analytics**.
> Gere, personalize e rastreie QR Codes que você pode editar a qualquer momento — sem reimprimir.

---

## 1. Análise de mercado

### Panorama
O mercado global de QR Codes foi avaliado em ~US$ 2,9 bi em 2025 e cresce ~17% a.a., impulsionado por
pagamentos (PIX no Brasil), marketing offline-to-online, embalagens, cardápios digitais e rastreabilidade.
No Brasil, o uso explodiu com o **PIX** e os **cardápios digitais** pós-pandemia — praticamente todo
estabelecimento usa QR Code hoje.

### Concorrentes de referência (preços convertidos, observados em 2025/2026)

| Player | Grátis | Entrada | Intermediário | Avançado |
|---|---|---|---|---|
| **QR Tiger** | Estático ilimitado | ~US$ 7/mês (Starter) | ~US$ 16/mês (Advanced) | ~US$ 35/mês (Pro) |
| **Uniqode (Beaconstac)** | Trial | ~US$ 5/mês (Lite) | ~US$ 15/mês | Sob consulta (Enterprise) |
| **QR Code Generator PRO (Bitly)** | Limitado | ~US$ 5/mês | ~US$ 15/mês | ~US$ 35/mês |
| **Flowcode** | Básico | ~US$ 5/mês | ~US$ 30/mês | Enterprise |
| **Scanova** | Trial | ~US$ 15/mês | ~US$ 40/mês | ~US$ 67/mês |

**Conclusão:** o intervalo praticado para QR dinâmico + analytics vai de US$ 5 a US$ 40/mês.
Convertendo e adaptando ao poder de compra brasileiro (e ao posicionamento de micro-SaaS local com
suporte em português e **PIX nativo**), nossos preços ficam **competitivos e justos** abaixo da média
internacional, sem deixar de ser sustentáveis.

### Diferenciais do Qriar no Brasil
- **QR Code PIX nativo** (copia-e-cola + valor) — recurso que players gringos não têm.
- Suporte e interface 100% em português.
- Preços em Real, com nota fiscal.
- LGPD: dados de scan isolados por conta (RLS).

### Conformidade (nada irregular)
- **Não vendemos armazenamento em GB** — cobramos por *uso funcional* (QR dinâmicos ativos, volume de
  scans rastreados, recursos), prática padrão e transparente do setor.
- O QR Code PIX apenas **gera o payload** a partir dos dados informados pelo usuário; **não processamos
  pagamentos** nem retemos valores — logo, não há atividade de instituição de pagamento.
- Analytics de scan respeitam a **LGPD**: registramos dados agregados/técnicos (data, tipo de
  dispositivo, país/região aproximada por IP), sem dados pessoais sensíveis.
- Teste grátis de 7 dias e **garantia de reembolso de 7 dias** nos planos pagos (direito de
  arrependimento — art. 49 do CDC, aplicado de forma ampla).

---

## 2. Planos e preços

> Ciclo anual com **−20%** (equivale a ~2,4 meses grátis no ano). Valores em BRL.

| Plano | Mensal | Anual (equiv./mês) | Público-alvo |
|---|---|---|---|
| **Inicial** | Grátis | Grátis | Testar / uso pessoal |
| **Starter** | R$ 19/mês | R$ 15/mês (R$ 182/ano) | Autônomo / pequeno negócio |
| **Pro** ⭐ | R$ 49/mês | R$ 39/mês (R$ 470/ano) | PME / marketing / agência |
| **Enterprise** | R$ 149/mês | R$ 119/mês (R$ 1.430/ano) | Rede / franquia / equipe |

### Detalhamento de funcionalidades

#### 🆓 Inicial — Grátis
- QR Codes **estáticos ilimitados** (URL, texto, e-mail, telefone, SMS)
- **2 QR Codes dinâmicos** (destino editável)
- Até **500 scans/mês** rastreados
- Tipos: URL, Texto, Wi-Fi, **PIX**
- Personalização básica (cor e fundo)
- Export **PNG**
- Analytics básico (total de scans)
- Histórico de 7 dias
- Suporte da comunidade

#### 🚀 Starter — R$ 19/mês
- Tudo do Inicial, mais:
- **15 QR Codes dinâmicos**
- Até **5.000 scans/mês**
- Todos os tipos: URL, Texto, Wi-Fi, PIX, vCard, E-mail, SMS, Telefone, WhatsApp, Localização
- Personalização avançada (logo no centro, formato dos olhos, molduras)
- Export **PNG + SVG**
- Analytics por **dispositivo e período**
- Organização em **pastas**
- Histórico de 90 dias
- Remoção da marca Qriar
- Suporte por e-mail

#### ⭐ Pro — R$ 49/mês (mais popular)
- Tudo do Starter, mais:
- **100 QR Codes dinâmicos**
- Até **50.000 scans/mês**
- Analytics avançado: **localização (país/região), dispositivo, navegador, evolução temporal**
- **Geração em lote** (bulk / CSV)
- Export **PNG, SVG, PDF e EPS**
- **Molduras e templates** premium
- **API de integração** (REST)
- **3 membros** de equipe
- QR com **redirecionamento programável** (por horário/idioma)
- Suporte prioritário

#### 🏢 Enterprise — R$ 149/mês
- Tudo do Pro, mais:
- **QR Codes dinâmicos ilimitados**
- **Scans ilimitados**
- **Membros ilimitados** + papéis e permissões
- **Domínio personalizado** para os links de redirecionamento (white-label)
- **SSO** e log de auditoria
- Webhooks e API com limites ampliados
- Relatórios exportáveis e agendados
- Gerente de conta dedicado (SLA)

---

## 3. Limites por plano (resumo técnico)

| Recurso | Inicial | Starter | Pro | Enterprise |
|---|---|---|---|---|
| QR dinâmicos | 2 | 15 | 100 | ∞ |
| Scans/mês | 500 | 5.000 | 50.000 | ∞ |
| QR estáticos | ∞ | ∞ | ∞ | ∞ |
| Tipos de QR | 4 | 10 | 10 | 10 |
| Logo / molduras | — | ✓ | ✓ premium | ✓ premium |
| Export | PNG | PNG, SVG | PNG, SVG, PDF, EPS | Todos |
| Geração em lote | — | — | ✓ | ✓ |
| API | — | — | ✓ | ✓ ampliada |
| Membros | 1 | 1 | 3 | ∞ |
| Domínio próprio / white-label | — | — | — | ✓ |
| Histórico de analytics | 7 dias | 90 dias | 12 meses | Ilimitado |
| Suporte | Comunidade | E-mail | Prioritário | Dedicado (SLA) |

> **Sem cobrança por armazenamento em GB.** A cobrança é por uso funcional (QR dinâmicos ativos,
> volume de scans rastreados e recursos), modelo padrão e transparente do mercado de QR Codes.

---

## 4. Política de teste e reembolso
- **7 dias grátis** com acesso ao nível **Pro** ao criar a conta (sem cartão).
- Após o teste, sem assinatura, a conta passa ao plano **Inicial** (rotas/recursos reduzidos);
  os QR dinâmicos existentes continuam redirecionando, mas a edição e o analytics avançado são limitados.
- Planos pagos têm **garantia de reembolso de 7 dias** (direito de arrependimento).
- Pagamento seguro via **Stripe**. Nota fiscal automática.
