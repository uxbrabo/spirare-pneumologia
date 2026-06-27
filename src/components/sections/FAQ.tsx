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
            <h2
              className="text-4xl md:text-5xl text-[#0D1F17]"
              
            >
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
