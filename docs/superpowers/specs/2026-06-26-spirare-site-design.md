# Spirare Pneumologia — Site Institucional

**Data:** 2026-06-26  
**Cliente:** Spirare Pneumologia — Dr. Dimas Marano Angelo  
**Localização:** Recife, PE — WhatsApp: (81) 9 8445-3117  
**Instagram:** @spirarepneumologia  
**Tagline:** "Cuidados de vida em cada respiração"

---

## 1. Objetivo

Site institucional premium com quatro funções simultâneas:
- **Captação**: agendamento via WhatsApp como ação principal
- **Autoridade**: posicionar Dr. Dimas como referência em pneumologia
- **Educação**: conteúdo do Instagram exibido no site
- **Vitrine**: apresentar a clínica, especialidades e equipe

---

## 2. Stack Técnica

| Categoria | Lib / Versão |
|---|---|
| Base | React 18 + Vite + TypeScript |
| Animação principal | Framer Motion |
| Scroll avançado | GSAP + ScrollTrigger + SplitText |
| 3D / partículas | Three.js + React Three Fiber + Drei |
| Ícones animados | Lottie + @lottiefiles/react-lottie-player |
| Scroll suave | Lenis |
| Estilo | Tailwind CSS v4 |
| Componentes UI | shadcn/ui + Radix UI |
| Roteamento | React Router v7 |
| Estado global | Zustand |
| Data fetching | TanStack Query |
| Feed Instagram | Instagram Basic Display API |
| Formulários | React Hook Form + Zod |
| SEO | react-helmet-async |
| Tipografia animada | GSAP SplitText + Splitting.js |

---

## 3. Identidade Visual

| Token | Valor |
|---|---|
| Verde escuro (primary) | `#1B4332` |
| Branco | `#FFFFFF` |
| Dourado (acento) | `#D4A017` |
| Fundo off-white | `#F5F2EE` |
| Texto escuro | `#0D1F17` |
| Fonte headline | Sans-serif bold/black (ex: Inter, Sora ou similar) |
| Fonte corpo | Sans-serif regular/light |

**Direção visual:** Híbrido premium — base clean (Apple/saúde tech), momentos bold (tipografia grande em movimento, parallax forte) e elementos orgânicos inspirados em respiração (partículas de ar, ondas de expansão/contração).

---

## 4. Páginas

### 4.1 Home (`/`)

| # | Seção | Descrição | Animação principal |
|---|---|---|---|
| 1 | **Hero** | Fullscreen. Headline bold, subtítulo, botão WhatsApp | Three.js: partículas formando pulmão respirando. SplitText letra por letra na headline |
| 2 | **Sobre o Dr. Dimas** | Foto + bio + credenciais | Parallax na foto, fade-in escalonado nas credenciais, counters animados |
| 3 | **Especialidades** | Grid de 7 cards | Hover com perspective tilt 3D (Framer Motion), cada card navega para slug |
| 4 | **Números da Clínica** | Fundo verde escuro, 4 métricas | ScrollTrigger: counters incrementam ao entrar no viewport |
| 5 | **Conteúdo / Instagram** | Feed dinâmico @spirarepneumologia | Grid masonry animado, posts abrem em lightbox |
| 6 | **Depoimentos** | Cards de pacientes | Carousel infinito Framer Motion |
| 7 | **FAQ** | Perguntas sobre consultas e respiração | Accordion com expansão suave |
| 8 | **CTA Final** | Fullscreen verde escuro | Headline bold animada, botão WhatsApp grande pulsando |
| 9 | **Footer** | Links, redes, endereço, copyright | — |

### 4.2 Especialidade (`/especialidades/[slug]`)

- Hero com título animado (SplitText)
- Descrição da especialidade
- Lista de sintomas animada (stagger)
- FAQ específico (accordion)
- CTA agendamento WhatsApp

**Especialidades mapeadas:**
- asma
- dpoc
- pneumonia
- fibrose-pulmonar
- trombose-embolia-pulmonar
- disturbios-do-sono
- rinite-sinusite

---

## 5. Estrutura de Arquivos

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Specialties.tsx
│   │   ├── Stats.tsx
│   │   ├── InstagramFeed.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   └── CTAFinal.tsx
│   ├── ui/                      # shadcn/ui components
│   ├── three/
│   │   └── LungParticles.tsx    # cena 3D do hero
│   └── shared/
│       ├── WhatsAppButton.tsx   # botão flutuante global
│       └── SectionReveal.tsx    # wrapper animação de entrada
├── pages/
│   ├── Home.tsx
│   └── Especialidade.tsx
├── lib/
│   ├── instagram.ts
│   └── animations.ts            # variantes Framer Motion reutilizáveis
├── hooks/
│   ├── useInstagramFeed.ts      # TanStack Query
│   └── useSmoothScroll.ts       # Lenis init
└── data/
    └── especialidades.ts        # conteúdo estático tipado
```

---

## 6. Data Flow

- **Instagram Feed**: TanStack Query → Instagram Basic Display API → cache staleTime 30min
- **Three.js**: canvas isolado com IntersectionObserver, pause quando fora do viewport
- **Lenis + GSAP**: integrados no mesmo RAF loop via `gsap.ticker`
- **WhatsApp**: link `https://wa.me/5581984453117?text=Olá, gostaria de agendar uma consulta`
- **Especialidades**: dado estático em `data/especialidades.ts`, tipado com TypeScript

---

## 7. Performance

- Three.js canvas pausado quando invisível (IntersectionObserver)
- Instagram feed cacheado 30min (TanStack Query `staleTime`)
- Imagens com `loading="lazy"` nativo
- Code splitting por rota (React Router `lazy()` + `Suspense`)
- Lenis + GSAP em RAF loop unificado
- Fontes pré-carregadas com `<link rel="preload">`
- Animações respeitam `prefers-reduced-motion`

---

## 8. SEO & Acessibilidade

- `react-helmet-async` para meta tags dinâmicas por página
- OG tags com foto do Dr. Dimas e logo Spirare
- Schema.org `MedicalBusiness` + `Physician` em JSON-LD no `<head>`
- Sitemap estático gerado no build
- URLs semânticas: `/especialidades/asma`, `/especialidades/pneumonia`
- Radix UI garante navegação por teclado e ARIA em todos os componentes
- Contraste #1B4332 sobre branco: passa WCAG AA/AAA

---

## 9. Variáveis de Ambiente

```
VITE_INSTAGRAM_TOKEN=
VITE_WHATSAPP_NUMBER=5581984453117
```

---

## 10. Deploy

- **Plataforma**: Vercel (zero config com Vite)
- **Preview deploys**: automático por branch
- **Produção**: domínio do cliente (a definir)
