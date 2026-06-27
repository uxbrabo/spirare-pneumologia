import { motion } from 'framer-motion'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'

const steps = [
  {
    number: '01',
    title: 'Agendamento',
    description:
      'Entre em contato pelo WhatsApp ou telefone. Nossa equipe encontra o melhor horário para você, sem filas e sem espera.',
  },
  {
    number: '02',
    title: 'Primeira consulta',
    description:
      'O Dr. Dimas realiza uma avaliação clínica completa, com escuta cuidadosa do histórico e exame físico detalhado.',
  },
  {
    number: '03',
    title: 'Diagnóstico preciso',
    description:
      'Quando necessário, exames específicos são solicitados e interpretados com olhar clínico experiente para uma conclusão certeira.',
  },
  {
    number: '04',
    title: 'Plano de cuidado',
    description:
      'Tratamento personalizado e acompanhamento contínuo. Você sai da consulta sabendo exatamente o que fazer e por quê.',
  },
]

export function HowItWorks() {
  return (
    <section id="conteudo" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        {/* Header */}
        <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <RevealItem>
              <p className="text-[#D4A017] font-medium text-xs uppercase tracking-[0.3em] mb-4">
                Atendimento
              </p>
            </RevealItem>
            <RevealItem>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#0D1F17] leading-tight">
                Como funciona
              </h2>
            </RevealItem>
          </div>
          <RevealItem>
            <p className="text-[#0D1F17]/40 text-sm font-light leading-relaxed max-w-xs">
              Do primeiro contato ao acompanhamento — um processo simples, humanizado e eficaz.
            </p>
          </RevealItem>
        </SectionReveal>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative group"
            >
              {/* Connecting line — hidden on last */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[2.15rem] left-[calc(50%+2rem)] right-0 h-px bg-[#0D1F17]/8 z-0" />
              )}

              <div className="relative z-10 pr-0 lg:pr-10 pb-10 lg:pb-0">
                {/* Number */}
                <div className="flex items-center gap-4 mb-7">
                  <span
                    className="text-[#D4A017] font-light leading-none"
                    style={{ fontSize: 'clamp(36px, 4vw, 52px)' }}
                  >
                    {step.number}
                  </span>
                  <div className="flex-1 h-px bg-[#0D1F17]/8 lg:hidden" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-light text-[#0D1F17] mb-3 leading-snug">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-[#0D1F17]/50 text-sm font-light leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Mobile step indicator */}
              {i < steps.length - 1 && (
                <div className="lg:hidden w-px h-8 bg-[#0D1F17]/8 ml-6 mb-2" />
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 pt-16 border-t border-[#0D1F17]/8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <p className="text-[#0D1F17] font-light text-xl mb-1">
              Pronto para cuidar da sua respiração?
            </p>
            <p className="text-[#0D1F17]/40 text-sm font-light">
              Agende em menos de 2 minutos pelo WhatsApp.
            </p>
          </div>
          <WhatsAppButton variant="inline" label="Agendar minha consulta" />
        </motion.div>
      </div>
    </section>
  )
}
