import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

const testimonials = [
  {
    name: 'Maria S.',
    role: 'Paciente há 2 anos',
    text: 'O Dr. Dimas foi incrível. Finalmente entendi minha asma e tenho minha vida de volta. Recomendo a todos!',
    initials: 'MS',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    gradient: 'linear-gradient(135deg, #f9a8d4, #fb923c)',
  },
  {
    name: 'João P.',
    role: 'Paciente há 1 ano',
    text: 'Atendimento humanizado e muito competente. Depois de anos sofrendo com ronco, finalmente fiz o diagnóstico de apneia e estou dormindo bem.',
    initials: 'JP',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    gradient: 'linear-gradient(135deg, #7dd3fc, #6366f1)',
  },
  {
    name: 'Ana C.',
    role: 'Familiar de paciente',
    text: 'Meu pai foi diagnosticado com DPOC e o Dr. Dimas explicou tudo com tanta clareza e cuidado. Estamos muito gratos.',
    initials: 'AC',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
    gradient: 'linear-gradient(135deg, #6ee7b7, #10b981)',
  },
  {
    name: 'Roberto M.',
    role: 'Paciente há 3 anos',
    text: 'Profissional excelente. Saiu o diagnóstico correto na primeira consulta, depois de anos sem respostas. Muito obrigado!',
    initials: 'RM',
    photo: 'https://randomuser.me/api/portraits/men/54.jpg',
    gradient: 'linear-gradient(135deg, #fcd34d, #f59e0b)',
  },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % testimonials.length)
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)

  const t = testimonials[current]

  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-[#F5F2EE]">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <RevealItem>
              <p className="text-[#D4A017] font-medium text-xs uppercase tracking-[0.3em] mb-4">
                O que dizem nossos pacientes
              </p>
            </RevealItem>
            <RevealItem>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#0D1F17] leading-tight">
                Depoimentos
              </h2>
            </RevealItem>
          </div>
          {/* Avatar strip preview */}
          <RevealItem>
            <div className="flex items-center gap-1">
              {testimonials.map((t, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="relative transition-all duration-300"
                  style={{ zIndex: testimonials.length - i }}
                  aria-label={t.name}
                >
                  <div
                    className="rounded-full overflow-hidden transition-all duration-300 flex-shrink-0"
                    style={{
                      width: i === current ? 44 : 36,
                      height: i === current ? 44 : 36,
                      marginLeft: i > 0 ? -8 : 0,
                      opacity: i === current ? 1 : 0.55,
                      outline: i === current ? '2px solid white' : 'none',
                      outlineOffset: 2,
                    }}
                  >
                    <img src={t.photo} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                </button>
              ))}
              <span className="ml-3 text-[#0D1F17]/40 text-xs font-light">
                {current + 1} / {testimonials.length}
              </span>
            </div>
          </RevealItem>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16 items-start">
          {/* Large quote card */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="bg-white rounded-3xl p-10 md:p-14 shadow-[0_4px_48px_rgba(13,31,23,0.07)] relative"
              >
                {/* Quote mark */}
                <div
                  className="absolute top-8 right-10 font-light text-[#1B4332]/8 leading-none select-none"
                  style={{ fontSize: 120 }}
                >
                  "
                </div>

                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="text-[#D4A017]" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <blockquote className="text-xl md:text-2xl font-light text-[#0D1F17] leading-relaxed mb-10 relative z-10">
                  "{t.text}"
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-[#F5F2EE]">
                    <img src={t.photo} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1B4332] text-sm">{t.name}</p>
                    <p className="text-[#0D1F17]/35 text-xs font-light mt-0.5">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-[#1B4332]/20 text-[#1B4332] hover:bg-[#1B4332] hover:text-white hover:border-[#1B4332] transition-all flex items-center justify-center"
                aria-label="Anterior"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <div className="flex items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === current
                        ? 'w-6 h-1.5 bg-[#1B4332]'
                        : 'w-1.5 h-1.5 bg-[#1B4332]/20'
                    }`}
                    aria-label={`Depoimento ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-[#1B4332]/20 text-[#1B4332] hover:bg-[#1B4332] hover:text-white hover:border-[#1B4332] transition-all flex items-center justify-center"
                aria-label="Próximo"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Side cards — outros depoimentos */}
          <div className="hidden lg:flex lg:col-span-2 flex-col gap-4">
            {testimonials
              .filter((_, i) => i !== current)
              .slice(0, 2)
              .map((item, i) => (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setCurrent(testimonials.indexOf(item))}
                  className="text-left bg-white/60 hover:bg-white rounded-2xl p-6 border border-[#0D1F17]/[0.05] transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
                      <img src={item.photo} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-[#0D1F17] text-sm font-medium group-hover:text-[#1B4332] transition-colors">{item.name}</p>
                      <p className="text-[#0D1F17]/35 text-xs font-light">{item.role}</p>
                    </div>
                  </div>
                  <p className="text-[#0D1F17]/50 text-xs font-light leading-relaxed line-clamp-3">
                    "{item.text}"
                  </p>
                </motion.button>
              ))}

            {/* Trust badge */}
            <div className="mt-2 bg-[#1B4332]/5 rounded-2xl p-5">
              <p className="text-[10px] uppercase tracking-[0.25em] font-medium text-[#0D1F17]/40 mb-2">
                Satisfação dos pacientes
              </p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-light text-[#1B4332]">98%</span>
                <span className="text-xs text-[#0D1F17]/40 font-light mb-1">recomendam o Dr. Dimas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
