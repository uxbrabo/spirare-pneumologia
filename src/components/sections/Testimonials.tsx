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
