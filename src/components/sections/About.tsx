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
      <div className="max-w-7xl mx-auto px-8 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Doctor photo with parallax */}
        <motion.div className="relative" style={{ y }}>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
            <img
              src="/dr-dimas.png"
              alt="Dr. Dimas Marano Angelo — Pneumologista"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: '72% center' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1F17]/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="font-medium text-base">Dr. Dimas Marano Angelo</p>
              <p className="text-sm text-white/70 font-light">Pneumologista — CRM/PE</p>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#D4A017] rounded-xl -z-10" />
          <div className="absolute -top-4 -left-4 w-16 h-16 border-2 border-[#1B4332] rounded-xl -z-10" />
        </motion.div>

        {/* Content */}
        <SectionReveal className="flex flex-col gap-8">
          <RevealItem>
            <p className="text-[#D4A017] font-medium text-xs uppercase tracking-[0.3em]">
              Sobre o médico
            </p>
          </RevealItem>

          <RevealItem>
            <h2 className="text-4xl md:text-5xl font-light text-[#0D1F17] leading-tight">
              Especialista em <em className="text-[#1B4332] not-italic">respiração</em> e qualidade de vida
            </h2>
          </RevealItem>

          <RevealItem>
            <p className="text-[#0D1F17]/65 text-base leading-relaxed font-light">
              O Dr. Dimas Marano Angelo é pneumologista com mais de uma década de experiência no
              diagnóstico e tratamento de doenças respiratórias. Sua abordagem combina medicina
              de precisão com atendimento humanizado, porque cada respiração importa.
            </p>
          </RevealItem>

          <RevealItem>
            <ul className="space-y-3">
              {credentials.map((c) => (
                <li key={c} className="flex items-center gap-3 text-[#0D1F17]/70 font-light text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] flex-shrink-0" />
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
      <div className="max-w-7xl mx-auto px-8 md:px-12 mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <SectionReveal key={s.label}>
            <RevealItem>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-light text-[#1B4332]">
                  <AnimatedCounter to={s.value} suffix={s.suffix} />
                </p>
                <p className="text-[#0D1F17]/50 text-xs font-light mt-2 uppercase tracking-[0.15em]">{s.label}</p>
              </div>
            </RevealItem>
          </SectionReveal>
        ))}
      </div>
    </section>
  )
}
