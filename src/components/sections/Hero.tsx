import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { fadeUp } from '@/lib/animations'

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!headlineRef.current) return
    const chars = headlineRef.current.querySelectorAll('.char')
    gsap.fromTo(
      chars,
      { opacity: 0, y: 40, skewY: 3 },
      {
        opacity: 1,
        y: 0,
        skewY: 0,
        stagger: 0.022,
        duration: 1,
        ease: 'power4.out',
        delay: 0.5,
      },
    )
  }, [])

  const words = 'Cuidados de vida em cada respiração'.split(' ')

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background photo */}
      <img
        src="/clinica-hero.png"
        alt="Spirare Pneumologia — Recife, PE"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center center' }}
      />

      {/* Dark gradient overlay — heavy left, subtle right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(27,67,50,0.88) 0%, rgba(27,67,50,0.72) 38%, rgba(27,67,50,0.38) 62%, rgba(27,67,50,0.08) 100%)',
        }}
      />

      {/* Top fade for navbar legibility */}
      <div
        className="absolute inset-x-0 top-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(27,67,50,0.45), transparent)' }}
      />

      {/* Bottom fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(27,67,50,0.9), transparent)' }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-8 md:px-12 w-full py-32">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#D4A017]/70 uppercase tracking-[0.4em] mb-8 font-light text-xs"
            >
              Spirare Pneumologia
            </motion.p>

            <h1
              ref={headlineRef}
              className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[1.05] mb-10"
              style={{ perspective: '1000px' }}
              aria-label="Cuidados de vida em cada respiração"
            >
              {words.map((word, wi) => (
                <span key={wi} className="inline-block mr-[0.2em]">
                  {word.split('').map((char, ci) => (
                    <span key={ci} className="char inline-block" style={{ opacity: 0 }}>
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 1.2, ease: 'easeOut' }}
              className="origin-left w-10 h-px bg-[#D4A017]/60 mb-10"
            />

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 1.3 }}
              className="text-white/50 text-base md:text-lg leading-relaxed mb-12 font-light max-w-sm"
            >
              Dr. Dimas Marano Angelo
              <br />
              Especialista em Pneumologia — Recife, PE
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 1.5 }}
              className="flex flex-col sm:flex-row gap-4 items-start"
            >
              <WhatsAppButton variant="hero" label="Agendar Consulta" />
              <a
                href="#especialidades"
                className="flex items-center gap-2 text-white/35 hover:text-white/60 transition-colors self-center text-xs uppercase tracking-widest font-light"
              >
                Ver especialidades
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="mt-16 text-white/20 text-[10px] tracking-[0.25em] font-light uppercase"
            >
              Recife, Pernambuco
            </motion.p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-12"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/15" />
      </motion.div>
    </section>
  )
}
