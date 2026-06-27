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
