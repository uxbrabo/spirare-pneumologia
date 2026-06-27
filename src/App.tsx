import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppButton } from '@/components/shared/WhatsAppButton'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

const Home = lazy(() => import('@/pages/Home'))
const Especialidade = lazy(() => import('@/pages/Especialidade'))

function AppInner() {
  useSmoothScroll()
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
      }
    } else if (location.pathname === '/') {
      // no hash — scroll to top on home navigation
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
    }
  }, [location])

  return (
    <>
      <Navbar />
      <WhatsAppButton variant="floating" />
      <main>
        <Suspense fallback={<div className="min-h-screen bg-[#1B4332]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/especialidades/:slug" element={<Especialidade />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
