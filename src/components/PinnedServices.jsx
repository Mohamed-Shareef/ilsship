import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { MotionLink, hoverScale, tapScale, springTransition } from './Motion.jsx'

const shipPath = 'M3 18l1.5 2h15L21 18M5 18l-1-5 8-3 8 3-1 5M12 4v6M9 7h6'

// Every service is shown as you scroll. A sticky voyage route follows along, and the ship sails to the service in view.
export default function PinnedServices({ eyebrow, heading, intro, categories }) {
  const [active, setActive] = useState(0)
  const cardRefs = useRef([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-40% 0px -50% 0px' },
    )
    cardRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [categories])

  const go = (i) => cardRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })

  return (
    <section className="bg-ink-50 px-6 py-24 transition-colors duration-300 dark:bg-ink-900">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          {eyebrow && <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">{eyebrow}</p>}
          <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-tight text-ink-900 dark:text-white ">{heading}</h2>
          {intro && <p className="mt-4 text-lg text-ink-600 dark:text-ink-50">{intro}</p>}
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr] lg:gap-14">
          {/* Route: follows the page while the services scroll past */}
          <div className="hidden lg:block">
            <ol className="sticky top-32 flex flex-col gap-6">
              <span aria-hidden="true" className="absolute bottom-[1.375rem] left-[1.375rem] top-[1.375rem] border-l-2 border-dashed border-ink-400" />
              {categories.map((s, i) => {
                const on = i === active
                return (
                  <li key={s.title} className="relative">
                    <button type="button" onClick={() => go(i)} aria-current={on ? 'true' : undefined} className="group flex w-full items-center gap-4 text-left">
                      <span className={`relative z-10 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${on ? 'border-brand-600 bg-brand-600' : 'border-ink-200 bg-white group-hover:border-brand-400 dark:border-ink-600 dark:bg-ink-800'}`}>
                        {on ? (
                          <motion.svg layoutId="ship" transition={{ type: 'spring', stiffness: 160, damping: 20 }} width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-white" aria-hidden="true">
                            <path d={shipPath} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </motion.svg>
                        ) : (
                          <span className="h-2.5 w-2.5 rounded-full bg-ink-200 dark:bg-ink-400" />
                        )}
                      </span>
                      <span className={`font-display text-base font-semibold transition-colors ${on ? 'text-brand-600 dark:text-brand-400' : 'text-ink-800 group-hover:text-ink-900 dark:text-ink-50 dark:group-hover:text-white'}`}>{s.title}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* All services */}
          <div className="space-y-8">
            {categories.map((c, i) => (
              <Reveal key={c.title}>
                <article
                  ref={(el) => (cardRefs.current[i] = el)}
                  data-i={i}
                  className="overflow-hidden rounded-2xl border border-white/60 bg-white shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] dark:border-white/10 dark:bg-ink-800 dark:shadow-black/30"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <img src={c.image} alt={c.title} loading="lazy" className="aspect-[16/10] h-full w-full object-cover md:aspect-auto md:min-h-[18.75rem]" />
                    <div className="flex flex-col justify-center p-6 sm:p-8">
                      <h3 className="font-display text-2xl font-bold text-ink-900 dark:text-white">{c.title}</h3>
                      <p className="mt-3 text-lg text-ink-600 dark:text-ink-50">{c.desc}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {c.items.slice(0, 6).map((it) => (
                          <li key={it} className="rounded-full border border-ink-200 px-3 py-1 text-xs font-medium text-ink-800 dark:border-ink-600 dark:text-ink-50">{it}</li>
                        ))}
                      </ul>
                      <div>
                        <MotionLink
                          to={c.to}
                          whileHover={hoverScale}
                          whileTap={tapScale}
                          transition={springTransition}
                          className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white"
                        >
                          Explore {c.title} →
                        </MotionLink>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
