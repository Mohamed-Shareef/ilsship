import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap.js'
import { setLenis } from '../lib/lenis.js'

export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    setLenis(lenis)
    if (import.meta.env.DEV) window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)

    // Pinned sections resize the document after mount (and again on route
    // change) — without this, Lenis keeps its stale scroll limit and clamps
    // scrolling short of the real page bottom.
    function onRefresh() {
      lenis.resize()
    }
    ScrollTrigger.addEventListener('refresh', onRefresh)
    // Deferred: pinned sections mounted elsewhere in the tree register their
    // own ScrollTriggers in effects that run after this one — refreshing
    // immediately would measure spacers before pin duration is factored in.
    const initialRefreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150)

    function onWindowLoad() {
      ScrollTrigger.refresh()
    }
    window.addEventListener('load', onWindowLoad)

    function raf(time) {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      clearTimeout(initialRefreshTimer)
      gsap.ticker.remove(raf)
      ScrollTrigger.removeEventListener('refresh', onRefresh)
      window.removeEventListener('load', onWindowLoad)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return null
}
