import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { SectionReveal, RevealItem } from '@/components/shared/SectionReveal'

export function CTAFinal() {
  return (
    <section id="contato" className="py-32 bg-[#1B4332] relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.02] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-white/[0.03] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <SectionReveal>
          <RevealItem>
            <p className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest mb-6">
              Cuide da sua respiração
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-8">
              Cada respiração
              <br />
              <span className="text-[#D4A017]">importa.</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="text-white/70 text-xl mb-12 max-w-2xl mx-auto">
              Agende sua consulta com o Dr. Dimas Marano Angelo e cuide da sua saúde respiratória
              com quem entende do assunto.
            </p>
          </RevealItem>
          <RevealItem>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <WhatsAppButton variant="hero" label="Agendar Consulta Agora" />
            </div>
          </RevealItem>
          <RevealItem>
            <p className="text-white/40 text-sm mt-8">
              📍 Recife, PE — 📱 (81) 9 8445-3117
            </p>
          </RevealItem>
        </SectionReveal>
      </div>
    </section>
  )
}
