import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import WhatsAppButton from './WhatsAppButton.jsx'
import Seo from './Seo.jsx'
import ScrollProgress from './ScrollProgress.jsx'
import SmoothScroll from './SmoothScroll.jsx'
import { ScrollTrigger } from '../lib/gsap.js'
import { getLenis } from '../lib/lenis.js'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
    }
    // Refresh after the new route has mounted so any pinned sections have
    // registered their ScrollTriggers.
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 450)
    return () => clearTimeout(refreshTimer)
  }, [pathname])

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex min-h-screen flex-col">
      <Seo />
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        {/* Fade-in only: no exit animation, so a page can never get stuck invisible */}
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
    </MotionConfig>
  )
}
