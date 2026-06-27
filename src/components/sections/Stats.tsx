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
  { value: 10, suffix: '+', label: 'Experiência', desc: 'Anos dedicados à saúde respiratória' },
  { value: 5000, suffix: '+', label: 'Pacientes', desc: 'Atendidos em Recife e região' },
  { value: 7, suffix: '', label: 'Especialidades', desc: 'Cobertura completa em pneumologia' },
  { value: 98, suffix: '%', label: 'Satisfação', desc: 'Dos pacientes recomendam o Dr. Dimas' },
]

export function Stats() {
  return (
    <section id="numeros" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        {/* Header */}
        <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <RevealItem>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#0D1F17] leading-tight">
              Eficiência comprovada
              <br />
              <span className="text-[#1B4332]">em números</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="text-[#0D1F17]/45 text-sm font-light leading-relaxed max-w-xs">
              Trabalhamos com precisão diagnóstica. Cada decisão é baseada em experiência clínica e evidências científicas.
            </p>
          </RevealItem>
        </SectionReveal>

        {/* Grid: photo left + 2×2 stats right */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Clinic photo */}
          <div className="lg:row-span-2 rounded-2xl overflow-hidden min-h-[380px] relative">
            <img
              src="/clinica-recepcao.jpg"
              alt="Spirare Pneumologia — Recepção"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: 'center center' }}
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(13,31,23,0.55) 0%, transparent 50%)' }}
            />
            <div className="absolute bottom-6 left-6">
              <p className="text-white/80 uppercase text-[10px] tracking-[0.3em] font-medium">
                Spirare Pneumologia
              </p>
              <p className="text-white/50 text-[10px] font-light mt-0.5">
                Recife, PE
              </p>
            </div>
          </div>

          {/* 4 stat cards */}
          {statsData.map((s) => (
            <SectionReveal key={s.label}>
              <RevealItem>
                <div className="bg-[#F5F2EE] rounded-2xl p-8 flex flex-col justify-between min-h-[180px]">
                  <span className="text-[#0D1F17]/40 uppercase text-[10px] tracking-[0.25em] font-medium">
                    {s.label}
                  </span>
                  <div>
                    <p
                      className="text-[#0D1F17] font-light leading-none mb-2"
                      style={{ fontSize: 'clamp(48px, 6vw, 72px)' }}
                    >
                      <AnimatedCounter to={s.value} suffix={s.suffix} />
                    </p>
                    <p className="text-[#0D1F17]/45 text-xs font-light">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </RevealItem>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
