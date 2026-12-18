import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import QuoteCTA from '../../components/QuoteCTA.jsx'
import KineticText from '../../components/KineticText.jsx'
import { MotionA, MotionLink, hoverScale, tapScale, springTransition } from '../../components/Motion.jsx'
import { getSubService, getSiblingServices } from '../../data/subServices.js'

export default function SubServiceDetail() {
  const { parentSlug, slug } = useParams()
  const service = getSubService(parentSlug, slug)

  if (!service) return <Navigate to={`/services/${parentSlug}`} replace />

  const siblings = getSiblingServices(parentSlug, slug)

  return (
    <div>
      <section className="border-b border-ink-100 bg-ink-50 pb-14 pt-32 transition-colors duration-300 dark:border-ink-800 dark:bg-ink-900">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-600 dark:text-ink-50"
          >
            <Link to={`/services/${parentSlug}`} className="hover:text-brand-600">
              {service.parentLabel}
            </Link>
            <span>/</span>
            <span className="text-brand-600">{service.title}</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springTransition, delay: 0.05 }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/20"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 2v6m0 0-3-2m3 2 3-2M4 10h16M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9M9 20v-4h6v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>

          <KineticText
            as="h1"
            text={service.title}
            delay={0.1}
            className="font-display text-3xl font-bold text-ink-900 dark:text-white sm:text-4xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto mt-4 max-w-2xl text-ink-600 dark:text-ink-50"
          >
            {service.summary}
          </motion.p>
          <MotionA
            href="#reach-us"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hoverScale}
            whileTap={tapScale}
            transition={{ delay: 0.2, ...springTransition }}
            className="mt-7 inline-block rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white"
          >
            Reach us
          </MotionA>
        </div>
      </section>

      <section className="bg-white px-6 py-20 transition-colors duration-300 dark:bg-ink-950">
        <Reveal className="mx-auto max-w-4xl">
          <h2 className="font-display text-xl font-bold text-ink-900 dark:text-white">What this covers</h2>
          <ul className="mt-6 space-y-4">
            {service.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-ink-700 dark:text-ink-50">
                <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400">✓</span>
                {pt}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <div id="reach-us">
        <QuoteCTA
          heading={`Need ${service.title.toLowerCase()}?`}
          subtext="Write to us now and our executives will get in touch with you shortly."
          compact
        />
      </div>

      <section className="bg-white px-6 py-20 transition-colors duration-300 dark:bg-ink-950">
        <h3 className="mb-8 text-center text-sm font-semibold uppercase tracking-wider text-ink-600 dark:text-ink-50">
          More in {service.parentLabel}
        </h3>
        <Stagger className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4">
          {siblings.map((s) => (
            <StaggerItem key={s.slug}>
              <MotionLink
                to={`/services/${s.parent}/${s.slug}`}
                whileHover={hoverScale}
                whileTap={tapScale}
                transition={springTransition}
                className="inline-block rounded-full border border-ink-200 px-5 py-2 text-sm font-medium text-ink-700 hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:text-ink-50 dark:hover:border-brand-500 dark:hover:text-brand-400"
              >
                {s.title}
              </MotionLink>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10 text-center">
          <MotionLink
            to={`/services/${parentSlug}`}
            whileHover={hoverScale}
            whileTap={tapScale}
            transition={springTransition}
            className="inline-block rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white"
          >
            ← Back to {service.parentLabel}
          </MotionLink>
        </div>
      </section>
    </div>
  )
}
