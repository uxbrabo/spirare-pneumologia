import { useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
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
        <link
          rel="canonical"
          href={`https://spirarepneumologia.com.br/especialidades/${slug}`}
        />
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
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              to="/#especialidades"
              className="text-white/50 hover:text-white text-sm flex items-center gap-2 mb-6 transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Voltar às especialidades
            </Link>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">
              Especialidade
            </p>
            <h1 className="text-5xl md:text-7xl font-black text-white flex items-center gap-4">
              <span>{especialidade.icon}</span>
              {especialidade.nome}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Description + CTA Sidebar */}
      <section className="py-20 bg-[#F5F2EE] px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <SectionReveal>
              <RevealItem>
                <h2 className="text-2xl font-bold text-[#0D1F17] mb-6">
                  O que é {especialidade.nome}?
                </h2>
              </RevealItem>
              <RevealItem>
                <p className="text-[#0D1F17]/70 text-lg leading-relaxed">
                  {especialidade.descricao}
                </p>
              </RevealItem>
            </SectionReveal>

            <motion.p
              variants={staggerItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-12 font-bold text-[#0D1F17] text-lg mb-4"
            >
              Sinais e sintomas:
            </motion.p>
            <motion.ul
              className="space-y-3"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {especialidade.sintomas.map((s) => (
                <motion.li
                  key={s}
                  variants={staggerItem}
                  className="flex items-center gap-3 text-[#0D1F17]/80"
                >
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
                <p className="text-white/60 text-sm mb-8">
                  Dr. Dimas Marano Angelo está disponível para atendimento em Recife, PE.
                </p>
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
                  <motion.span
                    animate={{ rotate: openFaq === i ? 45 : 0 }}
                    className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B4332] text-white flex items-center justify-center"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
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
