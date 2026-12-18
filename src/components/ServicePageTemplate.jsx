import { useRef } from 'react'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from './Reveal.jsx'
import HeroVideo from './HeroVideo.jsx'
import QuoteCTA from './QuoteCTA.jsx'
import KineticText from './KineticText.jsx'
import { MotionA, MotionLink, hoverScale, tapScale, springTransition } from './Motion.jsx'
import { useParallaxY, useHeroExit } from './useParallax.js'

const DEFAULT_HERO_VIDEO_SRC = '/videos/hero-port.mp4'

function ServiceItemCard({ item, parentSlug }) {
  const content = (
    <>
      <motion.div
        whileHover={{ rotate: 8, scale: 1.1 }}
        transition={springTransition}
        className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 2v6m0 0-3-2m3 2 3-2M4 10h16M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9M9 20v-4h6v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
      <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">{item.title}</h3>
      <p className="mt-2 text-lg text-ink-600 dark:text-ink-50">{item.desc}</p>
      {parentSlug && item.slug && (
        <span className="mt-4 inline-block text-base font-semibold text-brand-600 dark:text-brand-400">Learn more →</span>
      )}
    </>
  )

  const className =
    'block h-full rounded-2xl border border-white/60 bg-white/70 p-6 shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md transition-colors hover:border-brand-400 hover:bg-white/90 dark:border-white/10 dark:bg-ink-900/60 dark:shadow-black/30 dark:hover:border-brand-500 dark:hover:bg-ink-900/80'

  if (parentSlug && item.slug) {
    return (
      <MotionLink
        to={`/services/${parentSlug}/${item.slug}`}
        whileHover={{ y: -4 }}
        transition={springTransition}
        className={className}
      >
        {content}
      </MotionLink>
    )
  }

  return (
    <motion.div whileHover={{ y: -4 }} transition={springTransition} className={className}>
      {content}
    </motion.div>
  )
}

export default function ServicePageTemplate({ title, subtitle, intro, paragraphs, items, otherServices, heroVideo, parentSlug, children }) {
  const heroRef = useRef(null)
  const heroBgY = useParallaxY(heroRef, 40)
  const heroExit = useHeroExit(heroRef)

  return (
    <div>
      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden bg-ink-900 py-24 text-white sm:py-28">
        <motion.div style={{ y: heroBgY }} className="absolute inset-0 scale-[1.15]">
          <HeroVideo src={heroVideo || DEFAULT_HERO_VIDEO_SRC} poster="/images/vessel-topdown.jpg" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/60 via-brand-700/50 to-brand-600/70" />
        <motion.div
          style={{ opacity: heroExit.opacity, scale: heroExit.scale, y: heroExit.y }}
          className="relative mx-auto max-w-5xl px-6 text-center"
        >
          <KineticText as="h1" text={title} className="font-display text-4xl font-bold sm:text-5xl" />
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-3 text-sm font-semibold uppercase tracking-wider text-brand-100"
            >
              {subtitle}
            </motion.p>
          )}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-left text-brand-50 sm:text-center"
          >
            {intro}
          </motion.p>
          <MotionA
            href="#reach-us"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hoverScale}
            whileTap={tapScale}
            transition={{ delay: 0.2, ...springTransition }}
            className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-brand-700"
          >
            Reach us
          </MotionA>
        </motion.div>
      </section>

      {/* Body: either a sub-service grid or flowing copy + image */}
      {items ? (
        <section className="relative overflow-hidden bg-white px-6 py-20 transition-colors duration-300 dark:bg-ink-950">
          <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-900/20" />
          <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-ink-200/40 blur-3xl dark:bg-ink-800/30" />
          <Stagger className="relative mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <StaggerItem key={it.title}>
                <ServiceItemCard item={it} parentSlug={parentSlug} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      ) : (
        <section className="bg-white px-6 py-20 transition-colors duration-300 dark:bg-ink-950">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-14 md:grid-cols-2">
            <Reveal direction="right" className="space-y-5 font-reading text-xl text-ink-600 dark:text-ink-50">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Reveal>
            <Reveal direction="left">
              <img
                src="/images/vessel-at-sea.jpg"
                alt={title}
                className="aspect-[4/3] w-full rounded-lg object-cover shadow-lg"
              />
            </Reveal>
          </div>
        </section>
      )}

      {children}

      <div id="reach-us">
        <QuoteCTA
          heading={`Looking for ${title} Service?`}
          subtext="Write to us now and our executives will get in touch with you shortly."
          compact
        />
      </div>

      <section className="bg-white px-6 py-20 transition-colors duration-300 dark:bg-ink-950">
        <h3 className="mb-8 text-center text-sm font-semibold uppercase tracking-wider text-ink-600 dark:text-ink-50">
          Other Services
        </h3>
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4">
          {otherServices.map((s) => (
            <MotionLink
              key={s.to}
              to={s.to}
              whileHover={hoverScale}
              whileTap={tapScale}
              transition={springTransition}
              className="rounded-full border border-ink-200 px-5 py-2 text-sm font-medium text-ink-700 hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:text-ink-50 dark:hover:border-brand-500 dark:hover:text-brand-400"
            >
              {s.label}
            </MotionLink>
          ))}
        </div>
      </section>
    </div>
  )
}
