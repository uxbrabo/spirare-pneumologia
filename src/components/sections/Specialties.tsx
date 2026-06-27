import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { especialidades } from '@/data/especialidades'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

function SpecialtyCard({ especialidade }: { especialidade: (typeof especialidades)[0] }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 12
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 12
    setTilt({ x, y })
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
    >
      <Link
        to={`/especialidades/${especialidade.slug}`}
        className="block h-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <motion.div
          className="h-full bg-white rounded-2xl p-8 border border-[#0D1F17]/[0.06] cursor-pointer group flex flex-col"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateX: tilt.x, rotateY: tilt.y }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          whileHover={{ boxShadow: '0 16px 48px rgba(27,67,50,0.1)', y: -4 }}
        >
          <span className="block mb-6 text-[#D4A017]/50 font-light text-[11px] tracking-[0.3em]">
            {especialidade.icon}
          </span>
          <h3 className="text-lg font-light text-[#0D1F17] mb-3 group-hover:text-[#1B4332] transition-colors leading-snug flex-1">
            {especialidade.nome}
          </h3>
          <p className="text-[#0D1F17]/50 text-sm leading-relaxed line-clamp-3 font-light mb-6">
            {especialidade.descricao}
          </p>
          <div className="flex items-center gap-2 text-[#1B4332] font-medium text-xs uppercase tracking-[0.15em]">
            Saiba mais
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <RevealItem>
              <p className="text-[#D4A017] font-medium text-xs uppercase tracking-[0.3em] mb-4">
                Áreas de atuação
              </p>
            </RevealItem>
            <RevealItem>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#0D1F17] leading-tight">
                Especialidades
              </h2>
            </RevealItem>
          </div>
          <RevealItem>
            <p className="text-[#0D1F17]/40 text-sm font-light leading-relaxed max-w-xs">
              Diagnóstico e tratamento completo das principais doenças respiratórias.
            </p>
          </RevealItem>
        </SectionReveal>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          style={{ perspective: '1000px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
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
