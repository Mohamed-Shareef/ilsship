import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

export default function PinnedReveal({ eyebrow, heading, items, quote, quoteAttribution }) {
  const containerRef = useRef(null)
  const listRef = useRef(null)
  const quoteRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.pinned-reveal-item', listRef.current)
      if (!rows.length) return

      if (reduceMotion) {
        gsap.set(rows, { opacity: 1, y: 0 })
        if (quoteRef.current) gsap.set(quoteRef.current, { opacity: 1, y: 0 })
        return
      }

      gsap.set(rows, { opacity: 0, y: 28 })
      if (quoteRef.current) gsap.set(quoteRef.current, { opacity: 0, y: 28 })

      const steps = rows.length + (quoteRef.current ? 1 : 0)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${steps * 130 + 200}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
        },
      })

      rows.forEach((row, i) => {
        tl.to(row, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, i)
      })
      if (quoteRef.current) {
        tl.to(quoteRef.current, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, rows.length)
      }
    }, containerRef)

    return () => ctx.revert()
  }, [items, quote])

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950"
    >
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-900/20" />
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 md:grid-cols-2">
        <div>
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">{heading}</h2>
          <div ref={listRef} className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item} className="pinned-reveal-item flex items-start gap-3 text-sm text-ink-700 dark:text-ink-200">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center">
          <blockquote
            ref={quoteRef}
            className="rounded-2xl border border-white/60 bg-white/70 p-8 shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md dark:border-white/10 dark:bg-ink-900/60"
          >
            <span className="font-display text-5xl leading-none text-brand-600/30 dark:text-brand-400/30">&ldquo;</span>
            <p className="mt-2 text-lg italic text-ink-700 dark:text-ink-200">{quote}</p>
            {quoteAttribution && <p className="mt-4 text-sm font-medium text-ink-500 dark:text-ink-400">{quoteAttribution}</p>}
          </blockquote>
        </div>
      </div>
    </section>
  )
}
