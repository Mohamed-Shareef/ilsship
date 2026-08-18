import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '../lib/gsap.js'
import { MotionLink, springTransition } from './Motion.jsx'

export default function PinnedServices({ eyebrow, heading, categories }) {
  const containerRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.pinned-service-card', listRef.current)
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
          end: `+=${cards.length * 220 + 150}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
        },
      }).to(cards, { opacity: 1, y: 0, duration: 1, stagger: 1, ease: 'power2.out' })
    }, containerRef)

    return () => ctx.revert()
  }, [categories])

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950"
    >
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-900/20" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-ink-200/40 blur-3xl dark:bg-ink-800/30" />
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">{heading}</h2>
        </div>

        <div ref={listRef} className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <motion.div
              key={c.title}
              whileHover={{ y: -6, boxShadow: '0 20px 40px -20px rgb(15 27 46 / 0.25)' }}
              transition={springTransition}
              className="pinned-service-card flex h-full flex-col rounded-2xl border border-white/60 bg-white/70 p-6 shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md hover:border-brand-300 hover:bg-white/90 dark:border-white/10 dark:bg-ink-900/60 dark:hover:border-brand-500 dark:hover:bg-ink-900/80"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d={c.icon} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-ink-900 dark:text-white">{c.title}</h3>
              <ul className="mt-3 flex-1 space-y-1.5 text-sm text-ink-600 dark:text-ink-200">
                {c.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-brand-500" />
                    {it}
                  </li>
                ))}
              </ul>
              <MotionLink
                to={c.to}
                whileHover={{ x: 4 }}
                transition={springTransition}
                className="mt-5 inline-block text-sm font-semibold text-brand-600 dark:text-brand-400"
              >
                Explore Service →
              </MotionLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
