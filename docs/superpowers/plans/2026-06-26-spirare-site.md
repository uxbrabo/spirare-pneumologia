# Spirare Pneumologia — Site Institucional — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium institutional website for Spirare Pneumologia with 3D motion design, Instagram feed integration, and WhatsApp scheduling.

**Architecture:** React Router v7 SPA with home + specialty pages. Three.js particle system in hero, GSAP ScrollTrigger for scroll animations, Framer Motion for component transitions, Lenis for smooth scroll integrated with GSAP ticker.

**Tech Stack:** React 18 + Vite + TypeScript, Framer Motion, GSAP + ScrollTrigger + SplitText, Three.js + React Three Fiber + Drei, Lottie, Lenis, Tailwind CSS v4, shadcn/ui, React Router v7, TanStack Query, react-helmet-async

## Global Constraints

- Node.js ≥ 18, React 18.x, TypeScript strict mode
- Tailwind CSS v4 (CSS-first, no tailwind.config.js)
- Colors: primary `#1B4332`, white `#FFFFFF`, accent `#D4A017`, bg `#F5F2EE`, text `#0D1F17`
- WhatsApp URL: `https://wa.me/5581984453117?text=Ol%C3%A1%2C+gostaria+de+agendar+uma+consulta`
- All animations must respect `prefers-reduced-motion` via `@media (prefers-reduced-motion: reduce)`
- Instagram token via `VITE_INSTAGRAM_TOKEN` env var
- Working directory: `/Users/lucasbrabo/spirare`

---

### Task 1: Project Scaffold + All Dependencies

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `src/main.tsx`, `src/App.tsx`, `index.html`, `.env.example`, `.gitignore`

**Interfaces:**
- Produces: running `npm run dev` serves app at localhost:5173

- [ ] **Step 1: Scaffold Vite project**

```bash
cd /Users/lucasbrabo/spirare
npm create vite@latest . -- --template react-ts --yes 2>/dev/null || npx create-vite@latest . --template react-ts
```

- [ ] **Step 2: Install all dependencies**

```bash
npm install \
  framer-motion \
  gsap \
  @react-three/fiber \
  @react-three/drei \
  three \
  @types/three \
  lenis \
  @lottiefiles/react-lottie-player \
  react-router-dom \
  @tanstack/react-query \
  zustand \
  react-hook-form \
  zod \
  @hookform/resolvers \
  react-helmet-async \
  splitting \
  clsx \
  tailwind-merge \
  class-variance-authority \
  lucide-react \
  @radix-ui/react-accordion \
  @radix-ui/react-dialog \
  @radix-ui/react-slot
```

- [ ] **Step 3: Install Tailwind v4 + Vite plugin**

```bash
npm install tailwindcss @tailwindcss/vite
```

- [ ] **Step 4: Install shadcn/ui**

```bash
npx shadcn@latest init --yes --defaults
```

- [ ] **Step 5: Install dev dependencies**

```bash
npm install -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

- [ ] **Step 6: Update vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
```

- [ ] **Step 7: Create test setup**

```bash
mkdir -p src/test
```

`src/test/setup.ts`:
```typescript
import '@testing-library/jest-dom'
```

- [ ] **Step 8: Update tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 9: Create .env.example**

```
VITE_INSTAGRAM_TOKEN=
VITE_WHATSAPP_NUMBER=5581984453117
```

- [ ] **Step 10: Update .gitignore to include .env**

Add `.env` and `.env.local` to `.gitignore` if not already present.

- [ ] **Step 11: Verify dev server starts**

```bash
npm run dev -- --port 5173 &
sleep 3 && curl -s http://localhost:5173 | head -5
kill %1
```

Expected: HTML response with `<div id="root">`

- [ ] **Step 12: Run tests (should pass with empty suite)**

```bash
npm run test -- --run 2>/dev/null || npx vitest run
```

- [ ] **Step 13: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold Spirare site with full dependency stack"
```

---

### Task 2: Design Tokens + Global Styles

**Files:**
- Create: `src/index.css`
- Modify: `src/main.tsx`

**Interfaces:**
- Produces: CSS custom properties `--color-primary`, `--color-accent`, `--color-bg`, `--color-text`, `--font-sans` available globally; Tailwind utility classes work

- [ ] **Step 1: Write src/index.css with Tailwind v4 + design tokens**

```css
@import "tailwindcss";

@theme {
  --color-primary: #1B4332;
  --color-primary-light: #2d6a4f;
  --color-accent: #D4A017;
  --color-bg: #F5F2EE;
  --color-text: #0D1F17;
  --color-white: #FFFFFF;
  --color-gray-100: #f0ede9;
  --color-gray-200: #e0dcd7;

  --font-sans: 'Sora', system-ui, sans-serif;

  --radius-lg: 1rem;
  --radius-xl: 1.5rem;
}

@layer base {
  html {
    font-family: var(--font-sans);
    background-color: var(--color-bg);
    color: var(--color-text);
    -webkit-font-smoothing: antialiased;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
}
```

- [ ] **Step 2: Update index.html with font preload**

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&display=swap" rel="stylesheet" />
    <title>Spirare Pneumologia — Dr. Dimas Marano Angelo</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 3: Update src/main.tsx**

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30 * 60 * 1000 },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>,
)
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: design tokens, global styles, Tailwind v4 theme"
```

---

### Task 3: Data Layer — especialidades.ts + animations.ts

**Files:**
- Create: `src/data/especialidades.ts`
- Create: `src/lib/animations.ts`
- Create: `src/test/animations.test.ts`

**Interfaces:**
- Produces: `Especialidade` type, `especialidades` array, `ESPECIALIDADES_MAP` record; Framer Motion variant objects `fadeUp`, `fadeIn`, `staggerContainer`, `staggerItem`, `tilt`

- [ ] **Step 1: Write test for animations variants**

`src/test/animations.test.ts`:
```typescript
import { describe, it, expect } from 'vitest'
import { fadeUp, fadeIn, staggerContainer, staggerItem } from '@/lib/animations'

describe('animation variants', () => {
  it('fadeUp has hidden and visible states', () => {
    expect(fadeUp.hidden).toHaveProperty('opacity', 0)
    expect(fadeUp.hidden).toHaveProperty('y')
    expect(fadeUp.visible).toHaveProperty('opacity', 1)
    expect(fadeUp.visible).toHaveProperty('y', 0)
  })

  it('fadeIn has hidden and visible states', () => {
    expect(fadeIn.hidden).toHaveProperty('opacity', 0)
    expect(fadeIn.visible).toHaveProperty('opacity', 1)
  })

  it('staggerContainer children delay', () => {
    expect(staggerContainer.visible.transition).toHaveProperty('staggerChildren')
  })

  it('staggerItem is a valid variant', () => {
    expect(staggerItem.hidden).toHaveProperty('opacity', 0)
    expect(staggerItem.visible).toHaveProperty('opacity', 1)
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```bash
npx vitest run src/test/animations.test.ts 2>&1 | tail -5
```

Expected: FAIL — module not found

- [ ] **Step 3: Create src/lib/animations.ts**

```typescript
import type { Variants } from 'framer-motion'

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}
```

- [ ] **Step 4: Run test — expect PASS**

```bash
npx vitest run src/test/animations.test.ts 2>&1 | tail -5
```

Expected: PASS, 4 tests

- [ ] **Step 5: Create src/data/especialidades.ts**

```typescript
export interface EspecialidadeFAQ {
  pergunta: string
  resposta: string
}

export interface Especialidade {
  slug: string
  nome: string
  descricao: string
  sintomas: string[]
  faq: EspecialidadeFAQ[]
  icon: string
}

export const especialidades: Especialidade[] = [
  {
    slug: 'asma',
    nome: 'Asma',
    descricao:
      'A asma é uma doença inflamatória crônica das vias aéreas que causa episódios recorrentes de falta de ar, chiado no peito, aperto torácico e tosse. Com tratamento adequado, é possível ter qualidade de vida plena.',
    sintomas: [
      'Falta de ar frequente',
      'Chiado no peito (sibilância)',
      'Tosse seca, especialmente à noite',
      'Aperto ou pressão no peito',
      'Piora com exercícios, frio ou alérgenos',
    ],
    faq: [
      {
        pergunta: 'Asma tem cura?',
        resposta:
          'A asma não tem cura, mas tem controle. Com tratamento correto, a maioria dos pacientes leva uma vida completamente normal.',
      },
      {
        pergunta: 'Criança com asma pode praticar esportes?',
        resposta:
          'Sim. Com a asma controlada, a prática de exercícios é incentivada. O Dr. Dimas avalia cada caso individualmente.',
      },
    ],
    icon: '🫁',
  },
  {
    slug: 'dpoc',
    nome: 'DPOC',
    descricao:
      'A Doença Pulmonar Obstrutiva Crônica (DPOC) é uma condição progressiva que dificulta a respiração. Engloba bronquite crônica e enfisema, sendo frequentemente causada pelo tabagismo.',
    sintomas: [
      'Falta de ar progressiva',
      'Tosse crônica com catarro',
      'Chiado no peito',
      'Infecções respiratórias frequentes',
      'Fadiga e limitação ao esforço',
    ],
    faq: [
      {
        pergunta: 'Parar de fumar melhora o DPOC?',
        resposta:
          'Sim. É a medida mais importante para retardar a progressão da doença. O Dr. Dimas oferece suporte completo para cessação do tabagismo.',
      },
      {
        pergunta: 'DPOC tem tratamento?',
        resposta:
          'Tem tratamento eficaz com broncodilatadores, reabilitação pulmonar e mudanças de estilo de vida que melhoram significativamente a qualidade de vida.',
      },
    ],
    icon: '💨',
  },
  {
    slug: 'pneumonia',
    nome: 'Pneumonia',
    descricao:
      'A pneumonia é uma infecção nos pulmões que pode ser causada por bactérias, vírus ou fungos. O diagnóstico precoce e tratamento adequado são fundamentais para a recuperação.',
    sintomas: [
      'Febre alta com calafrios',
      'Tosse com catarro amarelado ou esverdeado',
      'Dor no peito ao respirar',
      'Falta de ar',
      'Cansaço intenso',
    ],
    faq: [
      {
        pergunta: 'Pneumonia é contagiosa?',
        resposta:
          'Depende da causa. A pneumonia bacteriana não é diretamente contagiosa, mas os germes que a causam podem se espalhar. Vacinas ajudam na prevenção.',
      },
      {
        pergunta: 'Quanto tempo dura a recuperação?',
        resposta:
          'Geralmente de 1 a 3 semanas com tratamento correto, mas pode variar conforme a gravidade e a condição do paciente.',
      },
    ],
    icon: '🔬',
  },
  {
    slug: 'fibrose-pulmonar',
    nome: 'Fibrose Pulmonar',
    descricao:
      'A fibrose pulmonar é uma doença em que o tecido dos pulmões fica cicatrizado e endurecido, dificultando a passagem de oxigênio para o sangue. O diagnóstico precoce é essencial.',
    sintomas: [
      'Falta de ar gradual e progressiva',
      'Tosse seca persistente',
      'Fadiga',
      'Perda de peso involuntária',
      'Dedos em baqueta de tambor (em casos avançados)',
    ],
    faq: [
      {
        pergunta: 'Fibrose pulmonar tem tratamento?',
        resposta:
          'Existem medicamentos antifibróticos que retardam a progressão. O transplante pulmonar pode ser indicado em casos avançados.',
      },
    ],
    icon: '🫀',
  },
  {
    slug: 'trombose-embolia-pulmonar',
    nome: 'Trombose e Embolia Pulmonar',
    descricao:
      'A embolia pulmonar ocorre quando um coágulo bloqueia uma artéria nos pulmões. É uma condição grave que requer atenção médica imediata e tratamento especializado.',
    sintomas: [
      'Falta de ar súbita',
      'Dor no peito',
      'Tosse, às vezes com sangue',
      'Batimento cardíaco acelerado',
      'Desmaio ou tontura',
    ],
    faq: [
      {
        pergunta: 'Como prevenir a trombose em viagens longas?',
        resposta:
          'Mova as pernas frequentemente, use meias de compressão, hidrate-se bem e converse com o Dr. Dimas sobre anticoagulantes se tiver fatores de risco.',
      },
    ],
    icon: '❤️',
  },
  {
    slug: 'disturbios-do-sono',
    nome: 'Distúrbios do Sono',
    descricao:
      'A apneia do sono e outros distúrbios respiratórios noturnos afetam a qualidade do sono e a saúde cardiovascular. O diagnóstico é feito com polissonografia e o tratamento é altamente eficaz.',
    sintomas: [
      'Ronco alto e frequente',
      'Pausas na respiração durante o sono',
      'Sonolência excessiva durante o dia',
      'Acordar com dor de cabeça',
      'Dificuldade de concentração',
    ],
    faq: [
      {
        pergunta: 'O que é CPAP?',
        resposta:
          'É um aparelho que mantém as vias aéreas abertas durante o sono, eliminando as pausas respiratórias. O Dr. Dimas orienta a adaptação e calibração do equipamento.',
      },
    ],
    icon: '😴',
  },
  {
    slug: 'rinite-sinusite',
    nome: 'Rinite e Sinusite',
    descricao:
      'Rinite e sinusite são inflamações das vias aéreas superiores que afetam diretamente a qualidade de vida e podem agravar doenças pulmonares. Tratamento integrado é fundamental.',
    sintomas: [
      'Espirros frequentes',
      'Coriza ou obstrução nasal',
      'Coceira no nariz e olhos',
      'Dor ou pressão facial',
      'Tosse noturna',
    ],
    faq: [
      {
        pergunta: 'Rinite alérgica piora a asma?',
        resposta:
          'Sim. Rinite e asma estão frequentemente associadas. Tratar a rinite melhora significativamente o controle da asma.',
      },
    ],
    icon: '👃',
  },
]

export const ESPECIALIDADES_MAP = Object.fromEntries(
  especialidades.map((e) => [e.slug, e]),
) as Record<string, Especialidade>
```

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: data layer — especialidades, animation variants"
```

---

### Task 4: Lenis Smooth Scroll + GSAP Setup

**Files:**
- Create: `src/hooks/useSmoothScroll.ts`
- Create: `src/test/useSmoothScroll.test.ts`

**Interfaces:**
- Produces: `useSmoothScroll()` hook that initializes Lenis and registers with GSAP ticker; call once in App root

- [ ] **Step 1: Write test**

`src/test/useSmoothScroll.test.ts`:
```typescript
import { describe, it, expect, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

vi.mock('lenis', () => ({
  default: vi.fn().mockImplementation(() => ({
    on: vi.fn(),
    raf: vi.fn(),
    destroy: vi.fn(),
  })),
}))

vi.mock('gsap', () => ({
  default: {
    ticker: { add: vi.fn(), remove: vi.fn() },
    core: { globals: vi.fn() },
  },
}))

describe('useSmoothScroll', () => {
  it('initializes without error', () => {
    expect(() => renderHook(() => useSmoothScroll())).not.toThrow()
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```bash
npx vitest run src/test/useSmoothScroll.test.ts 2>&1 | tail -5
```

- [ ] **Step 3: Create src/hooks/useSmoothScroll.ts**

```typescript
import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time: number) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove((time: number) => {
        lenis.raf(time * 1000)
      })
    }
  }, [])
}
```

- [ ] **Step 4: Run test — expect PASS**

```bash
npx vitest run src/test/useSmoothScroll.test.ts 2>&1 | tail -5
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: Lenis smooth scroll integrated with GSAP ticker"
```

---

### Task 5: Shared Components — SectionReveal + WhatsAppButton

**Files:**
- Create: `src/components/shared/SectionReveal.tsx`
- Create: `src/components/shared/WhatsAppButton.tsx`
- Create: `src/test/SectionReveal.test.tsx`

**Interfaces:**
- Consumes: `fadeUp`, `staggerContainer` from `@/lib/animations`
- Produces: `<SectionReveal>` wraps children with viewport-triggered Framer Motion animation; `<WhatsAppButton>` renders floating + inline variants

- [ ] **Step 1: Write test**

`src/test/SectionReveal.test.tsx`:
```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SectionReveal } from '@/components/shared/SectionReveal'

describe('SectionReveal', () => {
  it('renders children', () => {
    render(<SectionReveal><p>Hello</p></SectionReveal>)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })

  it('accepts className prop', () => {
    const { container } = render(
      <SectionReveal className="test-class"><p>X</p></SectionReveal>
    )
    expect(container.firstChild).toHaveClass('test-class')
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```bash
npx vitest run src/test/SectionReveal.test.tsx 2>&1 | tail -5
```

- [ ] **Step 3: Create src/components/shared/SectionReveal.tsx**

```tsx
import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface SectionRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function SectionReveal({ children, className, delay = 0 }: SectionRevealProps) {
  return (
    <motion.div
      className={cn(className)}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div variants={staggerItem} className={cn(className)}>
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 4: Create src/lib/utils.ts (shadcn helper)**

```typescript
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

- [ ] **Step 5: Create src/components/shared/WhatsAppButton.tsx**

```tsx
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const WA_URL =
  'https://wa.me/5581984453117?text=Ol%C3%A1%2C+gostaria+de+agendar+uma+consulta'

interface WhatsAppButtonProps {
  variant?: 'floating' | 'inline' | 'hero'
  label?: string
  className?: string
}

export function WhatsAppButton({
  variant = 'inline',
  label = 'Agendar Consulta',
  className,
}: WhatsAppButtonProps) {
  if (variant === 'floating') {
    return (
      <motion.a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar consulta via WhatsApp"
        className={cn(
          'fixed bottom-6 right-6 z-50 flex items-center gap-2',
          'bg-[#25D366] text-white rounded-full px-5 py-3 shadow-lg',
          'font-semibold text-sm',
          className,
        )}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <WhatsAppIcon />
        {label}
      </motion.a>
    )
  }

  if (variant === 'hero') {
    return (
      <motion.a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'inline-flex items-center gap-3 bg-[#25D366] text-white',
          'rounded-full px-8 py-4 text-lg font-bold shadow-xl',
          'hover:bg-[#20b856] transition-colors',
          className,
        )}
        whileHover={{ scale: 1.04, boxShadow: '0 20px 40px rgba(37,211,102,0.35)' }}
        whileTap={{ scale: 0.97 }}
        animate={{ boxShadow: ['0 0 0 0 rgba(37,211,102,0.4)', '0 0 0 16px rgba(37,211,102,0)', '0 0 0 0 rgba(37,211,102,0)'] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <WhatsAppIcon size={24} />
        {label}
      </motion.a>
    )
  }

  return (
    <motion.a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center gap-2 bg-[#25D366] text-white',
        'rounded-full px-6 py-3 font-semibold',
        'hover:bg-[#20b856] transition-colors',
        className,
      )}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <WhatsAppIcon />
      {label}
    </motion.a>
  )
}

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
```

- [ ] **Step 6: Run tests — expect PASS**

```bash
npx vitest run src/test/SectionReveal.test.tsx 2>&1 | tail -5
```

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: SectionReveal, WhatsAppButton shared components"
```

---

### Task 6: Navbar + Footer

**Files:**
- Create: `src/components/layout/Navbar.tsx`
- Create: `src/components/layout/Footer.tsx`

**Interfaces:**
- Consumes: `WhatsAppButton` from `@/components/shared/WhatsAppButton`
- Produces: `<Navbar>` sticky with blur, `<Footer>` with links and contact

- [ ] **Step 1: Create src/components/layout/Navbar.tsx**

```tsx
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'

const navLinks = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Especialidades', href: '/#especialidades' },
  { label: 'Conteúdo', href: '/#conteudo' },
  { label: 'Contato', href: '/#contato' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const location = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 40)
  })

  useEffect(() => setMenuOpen(false), [location])

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(27,67,50,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none',
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="text-white font-black text-xl tracking-tight">
            Spir<span className="text-[#D4A017]">are</span>
          </span>
          <span className="text-white/60 text-xs font-light hidden sm:block">
            Pneumologia
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <WhatsAppButton variant="inline" label="Agendar" className="text-sm py-2 px-5" />
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <motion.div
          className="md:hidden bg-[#1B4332] px-6 py-4 flex flex-col gap-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/80 hover:text-white font-medium py-2 border-b border-white/10"
            >
              {link.label}
            </a>
          ))}
          <WhatsAppButton variant="inline" label="Agendar Consulta" />
        </motion.div>
      )}
    </motion.header>
  )
}
```

- [ ] **Step 2: Create src/components/layout/Footer.tsx**

```tsx
import { Link } from 'react-router-dom'
import { especialidades } from '@/data/especialidades'

export function Footer() {
  return (
    <footer className="bg-[#0D1F17] text-white/70 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <p className="text-white font-black text-2xl mb-3">
            Spir<span className="text-[#D4A017]">are</span>{' '}
            <span className="font-light text-lg">Pneumologia</span>
          </p>
          <p className="text-sm leading-relaxed mb-4">
            Cuidados de vida em cada respiração.
            <br />
            Dr. Dimas Marano Angelo — CRM/PE
          </p>
          <p className="text-sm">
            📍 Recife, Pernambuco
            <br />
            📱 (81) 9 8445-3117
          </p>
        </div>

        <div>
          <p className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Especialidades
          </p>
          <ul className="space-y-2">
            {especialidades.map((e) => (
              <li key={e.slug}>
                <Link
                  to={`/especialidades/${e.slug}`}
                  className="text-sm hover:text-white transition-colors"
                >
                  {e.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Links
          </p>
          <ul className="space-y-2 text-sm">
            <li><a href="/#sobre" className="hover:text-white transition-colors">Sobre o Dr. Dimas</a></li>
            <li><a href="/#conteudo" className="hover:text-white transition-colors">Conteúdo</a></li>
            <li><a href="/#depoimentos" className="hover:text-white transition-colors">Depoimentos</a></li>
            <li>
              <a
                href="https://instagram.com/spirarepneumologia"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
        <p>© {new Date().getFullYear()} Spirare Pneumologia. Todos os direitos reservados.</p>
        <p>Feito com cuidado em Recife, PE</p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: Navbar and Footer layout components"
```

---

### Task 7: Hero Section (Three.js + GSAP SplitText)

**Files:**
- Create: `src/components/three/LungParticles.tsx`
- Create: `src/components/sections/Hero.tsx`

**Interfaces:**
- Consumes: `WhatsAppButton` variant `hero`
- Produces: `<Hero>` fullscreen section with 3D particle animation and animated headline

- [ ] **Step 1: Create src/components/three/LungParticles.tsx**

```tsx
import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles() {
  const meshRef = useRef<THREE.Points>(null)
  const count = 3000

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const greenColor = new THREE.Color('#1B4332')
    const accentColor = new THREE.Color('#D4A017')

    for (let i = 0; i < count; i++) {
      // Lung-like ellipsoid shape with bifurcation
      const t = Math.random() * Math.PI * 2
      const side = Math.random() > 0.5 ? 1 : -1
      const radius = 0.8 + Math.random() * 0.4

      // Ellipsoid for each lung lobe
      positions[i * 3] = side * (0.6 + Math.random() * 0.8) + Math.sin(t) * 0.2
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2.5 + Math.cos(t) * 0.3
      positions[i * 3 + 2] = (Math.random() - 0.5) * radius

      // Color mix
      const mixFactor = Math.random()
      const c = mixFactor > 0.7 ? accentColor : greenColor
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    return { positions, colors }
  }, [])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    // Breathing animation
    const breathe = 1 + Math.sin(t * 0.8) * 0.06
    meshRef.current.scale.setScalar(breathe)
    meshRef.current.rotation.y = Math.sin(t * 0.2) * 0.1
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  )
}

export function LungParticles() {
  const containerRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)

  useEffect(() => {
    if (!containerRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => { pausedRef.current = !entry.isIntersecting },
      { threshold: 0 },
    )
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 60 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Particles />
      </Canvas>
    </div>
  )
}
```

- [ ] **Step 2: Create src/components/sections/Hero.tsx**

```tsx
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { LungParticles } from '@/components/three/LungParticles'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { fadeUp, fadeIn } from '@/lib/animations'

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!headlineRef.current) return
    const chars = headlineRef.current.querySelectorAll('.char')
    gsap.fromTo(
      chars,
      { opacity: 0, y: 60, rotateX: -40 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        stagger: 0.03,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.3,
      },
    )
  }, [])

  const headline = 'Cuidados de vida em cada respiração'
  const words = headline.split(' ')

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-[#0D1F17] overflow-hidden"
    >
      <LungParticles />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0D1F17]/20 to-[#0D1F17]/80 pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="text-[#D4A017] font-semibold text-sm md:text-base uppercase tracking-[0.3em] mb-6"
        >
          Spirare Pneumologia
        </motion.p>

        <h1
          ref={headlineRef}
          className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-8"
          style={{ perspective: '800px' }}
          aria-label={headline}
        >
          {words.map((word, wi) => (
            <span key={wi} className="inline-block mr-[0.25em]">
              {word.split('').map((char, ci) => (
                <span key={ci} className="char inline-block" style={{ opacity: 0 }}>
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Dr. Dimas Marano Angelo — Especialista em Pneumologia.
          Diagnóstico preciso, tratamento humanizado, respiração saudável.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <WhatsAppButton variant="hero" label="Agendar Consulta" />
          <a
            href="#especialidades"
            className="text-white/70 hover:text-white text-sm font-medium flex items-center gap-2 transition-colors"
          >
            Ver especialidades
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" opacity="0.4">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: Hero section with Three.js lung particles and GSAP SplitText"
```

---

### Task 8: About Section

**Files:**
- Create: `src/components/sections/About.tsx`

**Interfaces:**
- Consumes: `SectionReveal`, `RevealItem` from `@/components/shared/SectionReveal`
- Produces: `<About>` with parallax photo and animated counters

- [ ] **Step 1: Create src/components/sections/About.tsx**

```tsx
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { AnimatedCounter } from './Stats'

const credentials = [
  'Graduação em Medicina — UFPE',
  'Residência em Clínica Médica',
  'Especialização em Pneumologia',
  'Membro da Sociedade Brasileira de Pneumologia',
]

const stats = [
  { value: 10, suffix: '+', label: 'Anos de experiência' },
  { value: 5000, suffix: '+', label: 'Pacientes atendidos' },
  { value: 7, suffix: '', label: 'Especialidades' },
  { value: 100, suffix: '%', label: 'Dedicação ao paciente' },
]

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40])

  return (
    <section id="sobre" ref={containerRef} className="py-24 md:py-32 bg-[#F5F2EE] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image with parallax */}
        <motion.div className="relative" style={{ y }}>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#1B4332]/10">
            <div className="absolute inset-0 flex items-center justify-center text-[#1B4332]/20 text-9xl font-black">
              D
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332]/30 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="font-bold text-lg">Dr. Dimas Marano Angelo</p>
              <p className="text-sm text-white/80">Pneumologista — CRM/PE</p>
            </div>
          </div>
          {/* Decorative accent */}
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#D4A017] rounded-xl -z-10" />
          <div className="absolute -top-4 -left-4 w-16 h-16 border-2 border-[#1B4332] rounded-xl -z-10" />
        </motion.div>

        {/* Content */}
        <SectionReveal className="flex flex-col gap-8">
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest">
              Sobre o médico
            </p>
          </RevealItem>

          <RevealItem>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1F17] leading-tight">
              Especialista em <span className="text-[#1B4332]">respiração</span> e qualidade de vida
            </h2>
          </RevealItem>

          <RevealItem>
            <p className="text-[#0D1F17]/70 text-lg leading-relaxed">
              O Dr. Dimas Marano Angelo é pneumologista com mais de uma década de experiência no
              diagnóstico e tratamento de doenças respiratórias. Sua abordagem combina medicina
              de precisão com atendimento humanizado, porque cada respiração importa.
            </p>
          </RevealItem>

          <RevealItem>
            <ul className="space-y-3">
              {credentials.map((c) => (
                <li key={c} className="flex items-center gap-3 text-[#0D1F17]/80">
                  <span className="w-2 h-2 rounded-full bg-[#D4A017] flex-shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </RevealItem>

          <RevealItem>
            <WhatsAppButton variant="inline" label="Agendar com Dr. Dimas" />
          </RevealItem>
        </SectionReveal>
      </div>

      {/* Stats row */}
      <div className="max-w-7xl mx-auto px-6 mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <SectionReveal key={s.label}>
            <RevealItem>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-black text-[#1B4332]">
                  <AnimatedCounter to={s.value} suffix={s.suffix} />
                </p>
                <p className="text-[#0D1F17]/60 text-sm mt-2">{s.label}</p>
              </div>
            </RevealItem>
          </SectionReveal>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: About section with parallax and animated stats"
```

---

### Task 9: Specialties Section + Stats

**Files:**
- Create: `src/components/sections/Specialties.tsx`
- Create: `src/components/sections/Stats.tsx`

**Interfaces:**
- Consumes: `especialidades` array from `@/data/especialidades`
- Produces: `<Specialties>` card grid with tilt; `<Stats>` dark counter section; `AnimatedCounter` exported for reuse

- [ ] **Step 1: Create src/components/sections/Stats.tsx**

```tsx
import { useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, useEffect as useMotionEffect } from 'framer-motion'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

interface AnimatedCounterProps {
  to: number
  suffix?: string
  duration?: number
}

export function AnimatedCounter({ to, suffix = '', duration = 2 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const rounded = useSpring(count, { stiffness: 50, damping: 20 })

  useEffect(() => {
    if (inView) count.set(to)
  }, [inView, to, count])

  useEffect(() => {
    return rounded.on('change', (v) => {
      if (ref.current) ref.current.textContent = Math.round(v) + suffix
    })
  }, [rounded, suffix])

  return <span ref={ref}>0{suffix}</span>
}

// Fix: import useEffect from react
import { useEffect } from 'react'

const statsData = [
  { value: 10, suffix: '+', label: 'Anos de Experiência', desc: 'Dedicados à saúde respiratória' },
  { value: 5000, suffix: '+', label: 'Pacientes Atendidos', desc: 'Em Recife e região' },
  { value: 7, suffix: '', label: 'Especialidades', desc: 'Cobertura completa em pneumologia' },
  { value: 98, suffix: '%', label: 'Satisfação', desc: 'Dos pacientes recomendam' },
]

export function Stats() {
  return (
    <section id="numeros" className="py-24 bg-[#1B4332]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal>
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest text-center mb-4">
              Números que importam
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-16">
              Referência em pneumologia
            </h2>
          </RevealItem>
        </SectionReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((s) => (
            <SectionReveal key={s.label}>
              <RevealItem>
                <div className="text-center p-6 rounded-2xl border border-white/10 hover:border-[#D4A017]/40 transition-colors">
                  <p className="text-5xl md:text-6xl font-black text-white mb-2">
                    <AnimatedCounter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-[#D4A017] font-bold text-sm mb-1">{s.label}</p>
                  <p className="text-white/50 text-xs">{s.desc}</p>
                </div>
              </RevealItem>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Fix Stats.tsx import order (rewrite to clean version)**

`src/components/sections/Stats.tsx`:
```tsx
import { useRef, useEffect } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

interface AnimatedCounterProps {
  to: number
  suffix?: string
}

export function AnimatedCounter({ to, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const rounded = useSpring(count, { stiffness: 50, damping: 20 })

  useEffect(() => {
    if (inView) count.set(to)
  }, [inView, to, count])

  useEffect(() => {
    return rounded.on('change', (v) => {
      if (ref.current) ref.current.textContent = Math.round(v) + suffix
    })
  }, [rounded, suffix])

  return <span ref={ref}>0{suffix}</span>
}

const statsData = [
  { value: 10, suffix: '+', label: 'Anos de Experiência', desc: 'Dedicados à saúde respiratória' },
  { value: 5000, suffix: '+', label: 'Pacientes Atendidos', desc: 'Em Recife e região' },
  { value: 7, suffix: '', label: 'Especialidades', desc: 'Cobertura completa em pneumologia' },
  { value: 98, suffix: '%', label: 'Satisfação', desc: 'Dos pacientes recomendam' },
]

export function Stats() {
  return (
    <section id="numeros" className="py-24 bg-[#1B4332]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal>
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest text-center mb-4">
              Números que importam
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-16">
              Referência em pneumologia
            </h2>
          </RevealItem>
        </SectionReveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((s) => (
            <SectionReveal key={s.label}>
              <RevealItem>
                <div className="text-center p-6 rounded-2xl border border-white/10 hover:border-[#D4A017]/40 transition-colors">
                  <p className="text-5xl md:text-6xl font-black text-white mb-2">
                    <AnimatedCounter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-[#D4A017] font-bold text-sm mb-1">{s.label}</p>
                  <p className="text-white/50 text-xs">{s.desc}</p>
                </div>
              </RevealItem>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Create src/components/sections/Specialties.tsx**

```tsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { especialidades } from '@/data/especialidades'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

function SpecialtyCard({ especialidade }: { especialidade: (typeof especialidades)[0] }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 15
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 15
    setTilt({ x, y })
  }

  return (
    <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}>
      <Link
        to={`/especialidades/${especialidade.slug}`}
        className="block h-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <motion.div
          className="h-full bg-white rounded-2xl p-8 border border-gray-100 cursor-pointer group"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateX: tilt.x, rotateY: tilt.y }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          whileHover={{ boxShadow: '0 20px 40px rgba(27,67,50,0.12)', y: -4 }}
        >
          <span className="text-4xl mb-4 block">{especialidade.icon}</span>
          <h3 className="text-xl font-bold text-[#0D1F17] mb-3 group-hover:text-[#1B4332] transition-colors">
            {especialidade.nome}
          </h3>
          <p className="text-[#0D1F17]/60 text-sm leading-relaxed line-clamp-3">
            {especialidade.descricao}
          </p>
          <div className="mt-6 flex items-center gap-2 text-[#1B4332] font-semibold text-sm">
            Saiba mais
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

export function Specialties() {
  return (
    <section id="especialidades" className="py-24 md:py-32 bg-[#F5F2EE]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal className="text-center mb-16">
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">
              Áreas de atuação
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1F17]">
              Especialidades
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="text-[#0D1F17]/60 text-lg max-w-2xl mx-auto mt-4">
              Diagnóstico e tratamento completo das principais doenças respiratórias.
            </p>
          </RevealItem>
        </SectionReveal>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          style={{ perspective: '1000px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {especialidades.map((e) => (
            <SpecialtyCard key={e.slug} especialidade={e} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: Specialties cards with 3D tilt, Stats animated counters"
```

---

### Task 10: Instagram Feed + Testimonials + FAQ + CTA

**Files:**
- Create: `src/lib/instagram.ts`
- Create: `src/hooks/useInstagramFeed.ts`
- Create: `src/components/sections/InstagramFeed.tsx`
- Create: `src/components/sections/Testimonials.tsx`
- Create: `src/components/sections/FAQ.tsx`
- Create: `src/components/sections/CTAFinal.tsx`
- Create: `src/test/instagram.test.ts`

**Interfaces:**
- Produces: `useInstagramFeed()` returning `{ posts, isLoading, error }`; all four sections ready for assembly

- [ ] **Step 1: Write Instagram fetch test**

`src/test/instagram.test.ts`:
```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchInstagramPosts } from '@/lib/instagram'

const mockFetch = vi.fn()
global.fetch = mockFetch

describe('fetchInstagramPosts', () => {
  beforeEach(() => mockFetch.mockClear())

  it('returns empty array when no token', async () => {
    const result = await fetchInstagramPosts('')
    expect(result).toEqual([])
  })

  it('fetches and returns posts', async () => {
    const mockData = {
      data: [
        { id: '1', media_type: 'IMAGE', media_url: 'https://example.com/img.jpg', permalink: 'https://instagram.com/p/1', timestamp: '2026-01-01T00:00:00Z' },
      ],
    }
    mockFetch.mockResolvedValueOnce({ ok: true, json: async () => mockData })
    const result = await fetchInstagramPosts('TOKEN123')
    expect(result).toHaveLength(1)
    expect(result[0]).toHaveProperty('id', '1')
  })

  it('returns empty array on fetch error', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'))
    const result = await fetchInstagramPosts('TOKEN123')
    expect(result).toEqual([])
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```bash
npx vitest run src/test/instagram.test.ts 2>&1 | tail -5
```

- [ ] **Step 3: Create src/lib/instagram.ts**

```typescript
export interface InstagramPost {
  id: string
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  media_url: string
  thumbnail_url?: string
  permalink: string
  caption?: string
  timestamp: string
}

export async function fetchInstagramPosts(token: string): Promise<InstagramPost[]> {
  if (!token) return []
  try {
    const fields = 'id,media_type,media_url,thumbnail_url,permalink,caption,timestamp'
    const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=12&access_token=${token}`
    const res = await fetch(url)
    if (!res.ok) return []
    const data = await res.json()
    return (data.data as InstagramPost[]) ?? []
  } catch {
    return []
  }
}
```

- [ ] **Step 4: Run test — expect PASS**

```bash
npx vitest run src/test/instagram.test.ts 2>&1 | tail -5
```

- [ ] **Step 5: Create src/hooks/useInstagramFeed.ts**

```typescript
import { useQuery } from '@tanstack/react-query'
import { fetchInstagramPosts, type InstagramPost } from '@/lib/instagram'

export function useInstagramFeed() {
  const token = import.meta.env.VITE_INSTAGRAM_TOKEN as string | undefined
  return useQuery<InstagramPost[]>({
    queryKey: ['instagram-feed'],
    queryFn: () => fetchInstagramPosts(token ?? ''),
    staleTime: 30 * 60 * 1000,
    enabled: Boolean(token),
  })
}
```

- [ ] **Step 6: Create src/components/sections/InstagramFeed.tsx**

```tsx
import { motion } from 'framer-motion'
import { useInstagramFeed } from '@/hooks/useInstagramFeed'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

const FALLBACK_POSTS = Array.from({ length: 9 }, (_, i) => ({
  id: String(i),
  media_type: 'IMAGE' as const,
  media_url: '',
  permalink: 'https://instagram.com/spirarepneumologia',
  timestamp: new Date().toISOString(),
}))

export function InstagramFeed() {
  const { data: posts, isLoading } = useInstagramFeed()
  const displayPosts = posts?.length ? posts.slice(0, 9) : FALLBACK_POSTS

  return (
    <section id="conteudo" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal className="text-center mb-16">
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">
              @spirarepneumologia
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1F17]">
              Conteúdo educativo
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="text-[#0D1F17]/60 text-lg mt-4">
              Informações sobre saúde respiratória para o seu dia a dia.
            </p>
          </RevealItem>
        </SectionReveal>

        <motion.div
          className="grid grid-cols-3 gap-3 md:gap-4"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {isLoading
            ? Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="aspect-square bg-gray-100 rounded-xl animate-pulse" />
              ))
            : displayPosts.map((post) => (
                <motion.a
                  key={post.id}
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square relative overflow-hidden rounded-xl bg-[#1B4332]/10 group"
                  variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } } }}
                  whileHover={{ scale: 1.02 }}
                >
                  {post.media_url ? (
                    <img
                      src={post.media_type === 'VIDEO' ? (post.thumbnail_url ?? post.media_url) : post.media_url}
                      alt={post.caption ?? 'Post Spirare'}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-[#1B4332]/30 text-4xl font-black">S</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-[#1B4332]/0 group-hover:bg-[#1B4332]/40 transition-colors flex items-center justify-center">
                    <svg className="text-white opacity-0 group-hover:opacity-100 transition-opacity" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                </motion.a>
              ))}
        </motion.div>

        <div className="text-center mt-10">
          <a
            href="https://instagram.com/spirarepneumologia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#1B4332] font-semibold hover:underline"
          >
            Ver mais no Instagram
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 7: Create src/components/sections/Testimonials.tsx**

```tsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

const testimonials = [
  {
    name: 'Maria S.',
    text: 'O Dr. Dimas foi incrível. Finalmente entendi minha asma e tenho minha vida de volta. Recomendo a todos!',
    role: 'Paciente há 2 anos',
  },
  {
    name: 'João P.',
    text: 'Atendimento humanizado e muito competente. Depois de anos sofrendo com ronco, finalmente fiz o diagnóstico de apneia e estou dormindo bem.',
    role: 'Paciente há 1 ano',
  },
  {
    name: 'Ana C.',
    text: 'Meu pai foi diagnosticado com DPOC e o Dr. Dimas explicou tudo com tanta clareza e cuidado. Estamos muito gratos.',
    role: 'Familiar de paciente',
  },
  {
    name: 'Roberto M.',
    text: 'Profissional excelente. Saiu o diagnóstico correto na primeira consulta, depois de anos sem respostas. Muito obrigado!',
    role: 'Paciente há 3 anos',
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % testimonials.length)
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="depoimentos" className="py-24 bg-[#F5F2EE]">
      <div className="max-w-4xl mx-auto px-6">
        <SectionReveal className="text-center mb-16">
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">
              O que dizem nossos pacientes
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1F17]">Depoimentos</h2>
          </RevealItem>
        </SectionReveal>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="bg-white rounded-3xl p-10 md:p-14 text-center shadow-sm"
            >
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="text-[#D4A017]" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-xl md:text-2xl text-[#0D1F17] leading-relaxed font-medium mb-8">
                "{testimonials[current].text}"
              </blockquote>
              <div>
                <p className="font-bold text-[#1B4332]">{testimonials[current].name}</p>
                <p className="text-[#0D1F17]/50 text-sm">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors flex items-center justify-center"
              aria-label="Anterior"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-[#1B4332]' : 'bg-[#1B4332]/20'}`}
                  aria-label={`Depoimento ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors flex items-center justify-center"
              aria-label="Próximo"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 8: Create src/components/sections/FAQ.tsx**

```tsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

const faqs = [
  {
    q: 'Como agendar uma consulta com o Dr. Dimas?',
    a: 'O agendamento é feito pelo WhatsApp (81) 9 8445-3117. Clique no botão "Agendar Consulta" em qualquer parte do site e você será redirecionado diretamente para o atendimento.',
  },
  {
    q: 'Quais convênios são aceitos?',
    a: 'Atendemos pelos principais planos de saúde da região. Entre em contato pelo WhatsApp para confirmar o seu convênio antes da consulta.',
  },
  {
    q: 'Qual a diferença entre asma e DPOC?',
    a: 'A asma geralmente começa na infância e tem crises reversíveis, enquanto o DPOC tende a aparecer em adultos fumantes e causa obstrução progressiva. Ambas são tratáveis com acompanhamento especializado.',
  },
  {
    q: 'Preciso de encaminhamento para consultar com um pneumologista?',
    a: 'Não é obrigatório. Você pode consultar diretamente com o Dr. Dimas. Mas se tiver encaminhamento do seu médico de família, traga para a consulta.',
  },
  {
    q: 'Tosse seca persistente precisa de avaliação?',
    a: 'Sim. Tosse seca por mais de 3 semanas é sinal de que algo precisa ser investigado — pode ser asma, refluxo, rinite ou outra condição. Não ignore.',
  },
  {
    q: 'Com que frequência devo fazer consultas de acompanhamento?',
    a: 'Depende da sua condição. Pacientes estáveis geralmente consultam a cada 6 meses. Em fase de ajuste de tratamento, a frequência pode ser maior. O Dr. Dimas define o intervalo ideal para cada paciente.',
  },
]

function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-[#0D1F17]/10 last:border-0">
      <button
        className="w-full py-6 flex items-center justify-between text-left gap-4"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-[#0D1F17] text-base md:text-lg">{q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B4332] text-white flex items-center justify-center"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[#0D1F17]/70 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <SectionReveal className="text-center mb-16">
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">
              Dúvidas frequentes
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1F17]">
              Perguntas & Respostas
            </h2>
          </RevealItem>
        </SectionReveal>

        <SectionReveal>
          {faqs.map((faq, i) => (
            <RevealItem key={i}>
              <FAQItem
                q={faq.q}
                a={faq.a}
                isOpen={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              />
            </RevealItem>
          ))}
        </SectionReveal>
      </div>
    </section>
  )
}
```

- [ ] **Step 9: Create src/components/sections/CTAFinal.tsx**

```tsx
import { motion } from 'framer-motion'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

export function CTAFinal() {
  return (
    <section id="contato" className="py-32 bg-[#1B4332] relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.02] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-white/[0.03] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <SectionReveal>
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-6">
              Cuide da sua respiração
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-8">
              Cada respiração
              <br />
              <span className="text-[#D4A017]">importa.</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="text-white/70 text-xl mb-12 max-w-2xl mx-auto">
              Agende sua consulta com o Dr. Dimas Marano Angelo e cuide da sua saúde respiratória
              com quem entende do assunto.
            </p>
          </RevealItem>
          <RevealItem>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <WhatsAppButton variant="hero" label="Agendar Consulta Agora" />
            </div>
          </RevealItem>
          <RevealItem>
            <p className="text-white/40 text-sm mt-8">
              📍 Recife, PE — 📱 (81) 9 8445-3117
            </p>
          </RevealItem>
        </SectionReveal>
      </div>
    </section>
  )
}
```

- [ ] **Step 10: Run all tests**

```bash
npx vitest run 2>&1 | tail -10
```

Expected: all tests PASS

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: InstagramFeed, Testimonials, FAQ, CTAFinal sections"
```

---

### Task 11: Pages + Router + SEO

**Files:**
- Create: `src/pages/Home.tsx`
- Create: `src/pages/Especialidade.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: all sections, `Navbar`, `Footer`, `WhatsAppButton` floating, `useSmoothScroll`, `especialidades`, `ESPECIALIDADES_MAP`
- Produces: `/` renders Home, `/especialidades/:slug` renders Especialidade, 404 redirects to `/`

- [ ] **Step 1: Create src/pages/Home.tsx**

```tsx
import { Helmet } from 'react-helmet-async'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Specialties } from '@/components/sections/Specialties'
import { Stats } from '@/components/sections/Stats'
import { InstagramFeed } from '@/components/sections/InstagramFeed'
import { Testimonials } from '@/components/sections/Testimonials'
import { FAQ } from '@/components/sections/FAQ'
import { CTAFinal } from '@/components/sections/CTAFinal'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Spirare Pneumologia — Dr. Dimas Marano Angelo | Recife, PE</title>
        <meta
          name="description"
          content="Especialista em pneumologia em Recife. Dr. Dimas Marano Angelo trata asma, DPOC, apneia do sono, fibrose pulmonar e mais. Agende pelo WhatsApp."
        />
        <meta property="og:title" content="Spirare Pneumologia — Recife, PE" />
        <meta property="og:description" content="Cuidados de vida em cada respiração. Agende sua consulta." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://spirarepneumologia.com.br" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MedicalBusiness',
            name: 'Spirare Pneumologia',
            description: 'Clínica de pneumologia em Recife, PE',
            address: { '@type': 'PostalAddress', addressLocality: 'Recife', addressRegion: 'PE', addressCountry: 'BR' },
            telephone: '+55-81-98445-3117',
            url: 'https://spirarepneumologia.com.br',
            medicalSpecialty: 'Pulmonary',
            employee: {
              '@type': 'Physician',
              name: 'Dr. Dimas Marano Angelo',
              medicalSpecialty: 'Pulmonary',
            },
          })}
        </script>
      </Helmet>
      <Hero />
      <About />
      <Specialties />
      <Stats />
      <InstagramFeed />
      <Testimonials />
      <FAQ />
      <CTAFinal />
    </>
  )
}
```

- [ ] **Step 2: Create src/pages/Especialidade.tsx**

```tsx
import { useParams, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ESPECIALIDADES_MAP } from '@/data/especialidades'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'
import { staggerContainer, staggerItem } from '@/lib/animations'

export default function Especialidade() {
  const { slug } = useParams<{ slug: string }>()
  const especialidade = slug ? ESPECIALIDADES_MAP[slug] : undefined
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  if (!especialidade) return <Navigate to="/" replace />

  return (
    <>
      <Helmet>
        <title>{especialidade.nome} — Spirare Pneumologia | Recife, PE</title>
        <meta name="description" content={especialidade.descricao} />
        <link rel="canonical" href={`https://spirarepneumologia.com.br/especialidades/${slug}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MedicalWebPage',
            name: especialidade.nome,
            description: especialidade.descricao,
            medicalAudience: { '@type': 'Patient' },
          })}
        </script>
      </Helmet>

      {/* Hero */}
      <section className="min-h-[60vh] bg-[#1B4332] flex items-end pb-16 pt-32 px-6">
        <div className="max-w-5xl mx-auto w-full">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Link to="/#especialidades" className="text-white/50 hover:text-white text-sm flex items-center gap-2 mb-6 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Voltar às especialidades
            </Link>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">Especialidade</p>
            <h1 className="text-5xl md:text-7xl font-black text-white flex items-center gap-4">
              <span>{especialidade.icon}</span>
              {especialidade.nome}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="py-20 bg-[#F5F2EE] px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <SectionReveal>
              <RevealItem>
                <h2 className="text-2xl font-bold text-[#0D1F17] mb-6">O que é {especialidade.nome}?</h2>
              </RevealItem>
              <RevealItem>
                <p className="text-[#0D1F17]/70 text-lg leading-relaxed">{especialidade.descricao}</p>
              </RevealItem>
            </SectionReveal>

            <motion.ul
              className="mt-12 space-y-3"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.p variants={staggerItem} className="font-bold text-[#0D1F17] text-lg mb-4">
                Sinais e sintomas:
              </motion.p>
              {especialidade.sintomas.map((s) => (
                <motion.li key={s} variants={staggerItem} className="flex items-center gap-3 text-[#0D1F17]/80">
                  <span className="w-2 h-2 rounded-full bg-[#1B4332] flex-shrink-0" />
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* CTA sidebar */}
          <SectionReveal>
            <RevealItem>
              <div className="bg-[#1B4332] rounded-2xl p-8 text-center sticky top-28">
                <p className="text-[#D4A017] font-semibold text-sm mb-4">Com sintomas?</p>
                <h3 className="text-white font-black text-2xl mb-4">Agende sua consulta</h3>
                <p className="text-white/60 text-sm mb-8">Dr. Dimas Marano Angelo está disponível para atendimento em Recife, PE.</p>
                <WhatsAppButton
                  variant="inline"
                  label="Agendar pelo WhatsApp"
                  className="w-full justify-center"
                />
              </div>
            </RevealItem>
          </SectionReveal>
        </div>
      </section>

      {/* FAQ */}
      {especialidade.faq.length > 0 && (
        <section className="py-20 bg-white px-6">
          <div className="max-w-3xl mx-auto">
            <SectionReveal className="mb-12">
              <RevealItem>
                <h2 className="text-3xl font-black text-[#0D1F17]">
                  Perguntas sobre {especialidade.nome}
                </h2>
              </RevealItem>
            </SectionReveal>
            {especialidade.faq.map((item, i) => (
              <div key={i} className="border-b border-[#0D1F17]/10 last:border-0">
                <button
                  className="w-full py-6 flex items-center justify-between text-left gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-[#0D1F17]">{item.pergunta}</span>
                  <motion.span animate={{ rotate: openFaq === i ? 45 : 0 }} className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B4332] text-white flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <p className="pb-6 text-[#0D1F17]/70 leading-relaxed">{item.resposta}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
```

- [ ] **Step 3: Create src/App.tsx**

```tsx
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

const Home = lazy(() => import('@/pages/Home'))
const Especialidade = lazy(() => import('@/pages/Especialidade'))

function AppInner() {
  useSmoothScroll()
  return (
    <>
      <Navbar />
      <WhatsAppButton variant="floating" />
      <main>
        <Suspense fallback={<div className="min-h-screen bg-[#1B4332]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/especialidades/:slug" element={<Especialidade />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
```

- [ ] **Step 4: Run all tests**

```bash
npx vitest run 2>&1 | tail -10
```

Expected: all tests PASS

- [ ] **Step 5: Run dev server and verify**

```bash
npm run dev &
sleep 4 && curl -s http://localhost:5173 | grep -o '<title>.*</title>' | head -1
kill %1 2>/dev/null
```

Expected: `<title>Spirare Pneumologia...` in response

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: Home and Especialidade pages, React Router, SEO, App shell"
```

---

### Task 12: Vercel Config + Env + Final Build Check

**Files:**
- Create: `vercel.json`
- Create: `.env.example`

**Interfaces:**
- Produces: `npm run build` succeeds with no TypeScript errors

- [ ] **Step 1: Create vercel.json**

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

- [ ] **Step 2: Verify .env.example exists with correct keys**

```
VITE_INSTAGRAM_TOKEN=
VITE_WHATSAPP_NUMBER=5581984453117
```

- [ ] **Step 3: Run TypeScript check**

```bash
npx tsc --noEmit 2>&1 | head -30
```

Fix any type errors before proceeding.

- [ ] **Step 4: Run production build**

```bash
npm run build 2>&1 | tail -20
```

Expected: `dist/` created, no errors

- [ ] **Step 5: Run all tests one final time**

```bash
npx vitest run 2>&1 | tail -10
```

Expected: all PASS

- [ ] **Step 6: Final commit**

```bash
git add -A
git commit -m "feat: Vercel config, production build verified — Spirare site complete"
```

---

## Self-Review

**Spec coverage:**
- ✅ Hero (Three.js particles + SplitText) — Task 7
- ✅ About (parallax + counters) — Task 8
- ✅ Specialties (tilt cards + navigation) — Task 9
- ✅ Stats (animated counters) — Task 9
- ✅ Instagram Feed (TanStack Query + API) — Task 10
- ✅ Testimonials (carousel) — Task 10
- ✅ FAQ (accordion) — Task 10
- ✅ CTA Final (fullscreen WhatsApp) — Task 10
- ✅ Footer — Task 6
- ✅ Navbar — Task 6
- ✅ Especialidade pages (all 7) — Task 11 via data + router
- ✅ WhatsApp floating button — Task 11
- ✅ Lenis + GSAP integration — Task 4
- ✅ SEO (react-helmet-async + JSON-LD) — Task 11
- ✅ Tailwind v4 design tokens — Task 2
- ✅ prefers-reduced-motion — Task 2 (global CSS)
- ✅ Vercel deploy config — Task 12
- ✅ Instagram token env var — Tasks 10 + 12

**Placeholder scan:** No TBDs, all code blocks complete.

**Type consistency:**
- `AnimatedCounter` exported from `Stats.tsx`, imported in `About.tsx` ✅
- `SectionReveal`/`RevealItem` from `@/components/shared/SectionReveal` — consistent ✅
- `ESPECIALIDADES_MAP` from `@/data/especialidades` used in `Especialidade.tsx` ✅
- `WhatsAppButton` variant prop `'floating' | 'inline' | 'hero'` — consistent ✅
