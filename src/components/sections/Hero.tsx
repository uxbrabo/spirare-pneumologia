import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { LungParticles } from '@/components/three/LungParticles'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { fadeUp, fadeIn } from '@/lib/animations'

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!headlineRef.current) return
    const chars = headlineRef.current.querySelectorAll('.char')
    gsap.fromTo(
      chars,
      { opacity: 0, y: 60, rotateX: -40 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        stagger: 0.03,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.3,
      },
    )
  }, [])

  const headline = 'Cuidados de vida em cada respiração'
  const words = headline.split(' ')

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-[#0D1F17] overflow-hidden"
    >
      <LungParticles />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0D1F17]/20 to-[#0D1F17]/80 pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="text-[#D4A017] font-semibold text-sm md:text-base uppercase tracking-[0.3em] mb-6"
        >
          Spirare Pneumologia
        </motion.p>

        <h1
          ref={headlineRef}
          className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-8"
          style={{ perspective: '800px' }}
          aria-label={headline}
        >
          {words.map((word, wi) => (
            <span key={wi} className="inline-block mr-[0.25em]">
              {word.split('').map((char, ci) => (
                <span key={ci} className="char inline-block" style={{ opacity: 0 }}>
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Dr. Dimas Marano Angelo — Especialista em Pneumologia.
          Diagnóstico preciso, tratamento humanizado, respiração saudável.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <WhatsAppButton variant="hero" label="Agendar Consulta" />
          <a
            href="#especialidades"
            className="text-white/70 hover:text-white text-sm font-medium flex items-center gap-2 transition-colors"
          >
            Ver especialidades
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" opacity="0.4">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  )
}
