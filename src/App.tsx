import { useEffect, useRef, useState } from 'react'
import { AboutDoctorSection } from './components/AboutDoctorSection'
import { AppointmentSection } from './components/AppointmentSection'
import { AreasOfCareSection } from './components/AreasOfCareSection'
import { FaqSection } from './components/FaqSection'
import { FinalCtaSection } from './components/FinalCtaSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { MobileStickyCta } from './components/MobileStickyCta'
import { TopBar } from './components/TopBar'
import { TrustStrip } from './components/TrustStrip'

export function App() {
  const heroCtaRef = useRef<HTMLDivElement | null>(null)
  const [isMobileCtaVisible, setIsMobileCtaVisible] = useState(false)

  useEffect(() => {
    const heroCtaElement = heroCtaRef.current
    if (!heroCtaElement) return

    const syncStickyVisibility = () => {
      const rect = heroCtaElement.getBoundingClientRect()
      setIsMobileCtaVisible(rect.bottom <= 68)
    }

    syncStickyVisibility()

    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                setIsMobileCtaVisible(
                  !entry.isIntersecting && entry.boundingClientRect.top < 0,
                )
              }
            },
            { threshold: 0.05 },
          )
        : null

    observer?.observe(heroCtaElement)
    window.addEventListener('scroll', syncStickyVisibility, { passive: true })
    window.addEventListener('resize', syncStickyVisibility, { passive: true })

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', syncStickyVisibility)
      window.removeEventListener('resize', syncStickyVisibility)
    }
  }, [])

  return (
    <>
      <TopBar />
      <Header />
      <main>
        <HeroSection ctaRowRef={heroCtaRef} />
        <TrustStrip />
        <AboutDoctorSection />
        <AreasOfCareSection />
        <AppointmentSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <MobileStickyCta isVisible={isMobileCtaVisible} />
    </>
  )
}

export default App
