import { Helmet } from 'react-helmet-async'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Specialties } from '@/components/sections/Specialties'
import { Stats } from '@/components/sections/Stats'
import { InstagramFeed } from '@/components/sections/InstagramFeed'
import { Testimonials } from '@/components/sections/Testimonials'
import { FAQ } from '@/components/sections/FAQ'
import { CTAFinal } from '@/components/sections/CTAFinal'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Spirare Pneumologia — Dr. Dimas Marano Angelo | Recife, PE</title>
        <meta
          name="description"
          content="Especialista em pneumologia em Recife. Dr. Dimas Marano Angelo trata asma, DPOC, apneia do sono, fibrose pulmonar e mais. Agende pelo WhatsApp."
        />
        <meta property="og:title" content="Spirare Pneumologia — Recife, PE" />
        <meta
          property="og:description"
          content="Cuidados de vida em cada respiração. Agende sua consulta."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://spirarepneumologia.com.br" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MedicalBusiness',
            name: 'Spirare Pneumologia',
            description: 'Clínica de pneumologia em Recife, PE',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Recife',
              addressRegion: 'PE',
              addressCountry: 'BR',
            },
            telephone: '+55-81-98445-3117',
            url: 'https://spirarepneumologia.com.br',
            medicalSpecialty: 'Pulmonary',
            employee: {
              '@type': 'Physician',
              name: 'Dr. Dimas Marano Angelo',
              medicalSpecialty: 'Pulmonary',
            },
          })}
        </script>
      </Helmet>
      <Hero />
      <About />
      <Specialties />
      <Stats />
      <InstagramFeed />
      <Testimonials />
      <FAQ />
      <CTAFinal />
    </>
  )
}
