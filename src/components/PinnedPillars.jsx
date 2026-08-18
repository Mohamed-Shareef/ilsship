import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

export default function PinnedPillars({ heading, cta, pillars }) {
  const containerRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.pinned-pillar-card', listRef.current)
      if (!cards.length) return

      if (reduceMotion) {
        gsap.set(cards, { opacity: 1, y: 0 })
        return
      }

      gsap.set(cards, { opacity: 0, y: 32 })

      gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${cards.length * 260 + 150}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
        },
      }).to(cards, { opacity: 1, y: 0, duration: 1, stagger: 1, ease: 'power2.out' })
    }, containerRef)

    return () => ctx.revert()
  }, [pillars])

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950"
    >
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 md:grid-cols-4">
        <div>
          <h2 className="font-display text-2xl font-bold leading-snug text-ink-900 dark:text-white sm:text-3xl">
            {heading}
          </h2>
          {cta}
        </div>

        <div ref={listRef} className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-3">
          {pillars.map((p) => (
            <div key={p.title} className="pinned-pillar-card">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-600 text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d={p.icon} />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-brand-600 dark:text-brand-400">{p.title}</h3>
              <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
