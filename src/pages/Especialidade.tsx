import { useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ESPECIALIDADES_MAP } from '@/data/especialidades'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'
import { staggerContainer, staggerItem } from '@/lib/animations'

function ArtigoCard({
  artigo,
  index,
}: {
  artigo: { titulo: string; resumo: string; fonte: string; url: string; categoria: string }
  index: number
}) {
  return (
    <motion.a
      href={artigo.url}
      target="_blank"
      rel="noopener noreferrer"
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.08 } },
      }}
      className="group flex flex-col bg-white rounded-2xl p-7 border border-[#0D1F17]/[0.06] hover:shadow-[0_12px_40px_rgba(27,67,50,0.1)] transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-5">
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#D4A017] bg-[#D4A017]/10 px-2.5 py-1 rounded-full">
          {artigo.categoria}
        </span>
        <svg
          className="text-[#1B4332]/25 group-hover:text-[#1B4332] transition-colors flex-shrink-0 mt-0.5"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </div>
      <h4 className="text-sm font-light text-[#0D1F17] leading-snug mb-3 group-hover:text-[#1B4332] transition-colors flex-1">
        {artigo.titulo}
      </h4>
      <p className="text-[#0D1F17]/45 text-xs font-light leading-relaxed line-clamp-3 mb-5">
        {artigo.resumo}
      </p>
      <div className="flex items-center gap-2 mt-auto">
        <span className="w-1 h-1 rounded-full bg-[#0D1F17]/20 flex-shrink-0" />
        <span className="text-[10px] text-[#0D1F17]/35 font-light">{artigo.fonte}</span>
      </div>
    </motion.a>
  )
}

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
      <section className="min-h-[55vh] bg-[#1B4332] flex items-end pb-16 pt-32 px-8 md:px-12 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 80% 50%, rgba(45,106,79,0.5) 0%, transparent 70%)',
          }}
        />
        <div className="max-w-5xl mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link
              to="/#especialidades"
              className="text-white/40 hover:text-white/70 text-xs flex items-center gap-2 mb-10 transition-colors font-light uppercase tracking-[0.2em]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Especialidades
            </Link>
            <p className="text-[#D4A017]/60 font-medium text-[11px] uppercase tracking-[0.35em] mb-5">
              {especialidade.icon} — Área de atuação
            </p>
            <h1 className="text-5xl md:text-7xl font-light text-white leading-tight">
              {especialidade.nome}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Description + CTA Sidebar */}
      <section className="py-20 bg-[#F5F2EE] px-8 md:px-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Main content */}
          <div className="lg:col-span-2">
            <SectionReveal>
              <RevealItem>
                <h2 className="text-2xl font-light text-[#0D1F17] mb-5">
                  O que é {especialidade.nome}?
                </h2>
              </RevealItem>
              <RevealItem>
                <p className="text-[#0D1F17]/65 text-base leading-relaxed font-light">
                  {especialidade.descricao}
                </p>
              </RevealItem>
            </SectionReveal>

            <motion.div
              variants={staggerItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-12"
            >
              <p className="text-[10px] uppercase tracking-[0.25em] font-medium text-[#0D1F17]/40 mb-5">
                Sinais e sintomas
              </p>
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
                    className="flex items-center gap-3 text-[#0D1F17]/65 font-light text-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1B4332] flex-shrink-0" />
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>

          {/* CTA sidebar */}
          <SectionReveal>
            <RevealItem>
              <div className="sticky top-28 flex flex-col gap-4">
                {/* Doctor card */}
                <div className="rounded-2xl overflow-hidden bg-[#1B4332]">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src="/dr-dimas.png"
                      alt="Dr. Dimas Marano Angelo"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: '72% 20%' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332] via-[#1B4332]/30 to-transparent" />
                  </div>

                  <div className="px-6 pb-6 -mt-2 relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                      <span className="text-white/45 text-[10px] uppercase tracking-[0.2em] font-light">
                        Agenda disponível
                      </span>
                    </div>

                    <p className="text-white font-light text-lg leading-snug mb-0.5">
                      Dr. Dimas Marano Angelo
                    </p>
                    <p className="text-white/35 text-xs font-light mb-5">
                      Pneumologista — CRM/PE · Recife, PE
                    </p>

                    <WhatsAppButton
                      variant="inline"
                      label="Agendar pelo WhatsApp"
                      className="w-full justify-center"
                    />

                    <a
                      href="tel:+5581984453117"
                      className="flex items-center justify-center gap-2 mt-3 text-white/35 hover:text-white/60 transition-colors text-xs font-light py-2"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14z" />
                      </svg>
                      (81) 9 8445-3117
                    </a>
                  </div>
                </div>

                {/* Why specialist card */}
                <div className="bg-white rounded-2xl p-5 border border-[#0D1F17]/[0.06]">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#0D1F17]/35 mb-3">
                    Por que buscar um especialista
                  </p>
                  <p className="text-[#0D1F17]/55 text-xs font-light leading-relaxed">
                    O diagnóstico precoce e o tratamento especializado fazem diferença real na
                    qualidade de vida. Não adie o cuidado com sua saúde respiratória.
                  </p>
                </div>
              </div>
            </RevealItem>
          </SectionReveal>
        </div>
      </section>

      {/* FAQ */}
      {especialidade.faq.length > 0 && (
        <section className="py-20 bg-white px-8 md:px-12">
          <div className="max-w-3xl mx-auto">
            <SectionReveal className="mb-12">
              <RevealItem>
                <p className="text-[#D4A017] font-medium text-[11px] uppercase tracking-[0.3em] mb-4">
                  Dúvidas frequentes
                </p>
              </RevealItem>
              <RevealItem>
                <h2 className="text-3xl font-light text-[#0D1F17]">
                  Perguntas sobre {especialidade.nome}
                </h2>
              </RevealItem>
            </SectionReveal>

            {especialidade.faq.map((item, i) => (
              <div key={i} className="border-b border-[#0D1F17]/8 last:border-0">
                <button
                  className="w-full py-6 flex items-center justify-between text-left gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-light text-[#0D1F17] text-base pr-4">{item.pergunta}</span>
                  <motion.span
                    animate={{ rotate: openFaq === i ? 45 : 0 }}
                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                    style={{
                      backgroundColor: openFaq === i ? '#1B4332' : 'rgba(27,67,50,0.08)',
                      color: openFaq === i ? 'white' : '#1B4332',
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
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
                      <p className="pb-7 text-[#0D1F17]/55 leading-relaxed font-light text-sm text-justify">
                        {item.resposta}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Articles */}
      {especialidade.artigos.length > 0 && (
        <section className="py-20 bg-[#F5F2EE] px-8 md:px-12">
          <div className="max-w-5xl mx-auto">
            <SectionReveal className="mb-12">
              <RevealItem>
                <p className="text-[#D4A017] font-medium text-[11px] uppercase tracking-[0.3em] mb-4">
                  Para você se informar
                </p>
              </RevealItem>
              <RevealItem>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <h2 className="text-3xl font-light text-[#0D1F17]">Leitura recomendada</h2>
                  <p className="text-[#0D1F17]/35 text-xs font-light max-w-xs">
                    Artigos de fontes médicas confiáveis selecionados para pacientes.
                  </p>
                </div>
              </RevealItem>
            </SectionReveal>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-5"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {especialidade.artigos.map((artigo, i) => (
                <ArtigoCard key={artigo.titulo} artigo={artigo} index={i} />
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 text-center text-[10px] text-[#0D1F17]/25 font-light uppercase tracking-[0.2em]"
            >
              Conteúdo externo de instituições médicas. Consulte sempre um especialista.
            </motion.p>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-20 bg-[#1B4332] px-8 md:px-12">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-[#D4A017]/70 font-medium text-[11px] uppercase tracking-[0.3em] mb-3">
              Próximo passo
            </p>
            <h3 className="text-white font-light text-3xl md:text-4xl leading-tight">
              Agende sua consulta
              <br />
              <span className="text-white/45">com o Dr. Dimas</span>
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <WhatsAppButton variant="hero" label="Agendar pelo WhatsApp" />
            <a
              href="tel:+5581984453117"
              className="flex items-center justify-center gap-2 border border-white/20 text-white/60 hover:text-white hover:border-white/40 transition-colors rounded-full px-6 py-3 text-sm font-light"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14z" />
              </svg>
              Ligar agora
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
