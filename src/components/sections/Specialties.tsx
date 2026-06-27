import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { especialidades } from '@/data/especialidades'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

function SpecialtyCard({ especialidade }: { especialidade: (typeof especialidades)[0] }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 15
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 15
    setTilt({ x, y })
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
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
          className="h-full bg-white rounded-2xl p-8 border border-gray-100 cursor-pointer group"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateX: tilt.x, rotateY: tilt.y }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          whileHover={{ boxShadow: '0 20px 40px rgba(27,67,50,0.12)', y: -4 }}
        >
          <span className="text-4xl mb-4 block">{especialidade.icon}</span>
          <h3 className="text-xl font-bold text-[#0D1F17] mb-3 group-hover:text-[#1B4332] transition-colors">
            {especialidade.nome}
          </h3>
          <p className="text-[#0D1F17]/60 text-sm leading-relaxed line-clamp-3">
            {especialidade.descricao}
          </p>
          <div className="mt-6 flex items-center gap-2 text-[#1B4332] font-semibold text-sm">
            Saiba mais
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal className="text-center mb-16">
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-4">
              Áreas de atuação
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D1F17]">Especialidades</h2>
          </RevealItem>
          <RevealItem>
            <p className="text-[#0D1F17]/60 text-lg max-w-2xl mx-auto mt-4">
              Diagnóstico e tratamento completo das principais doenças respiratórias.
            </p>
          </RevealItem>
        </SectionReveal>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          style={{ perspective: '1000px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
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
