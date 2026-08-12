import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal.jsx'
import QuoteCTA from '../../components/QuoteCTA.jsx'
import { MotionA, MotionLink, hoverScale, tapScale, springTransition } from '../../components/Motion.jsx'
import { getSubService, getSiblingServices } from '../../data/subServices.js'

export default function SubServiceDetail() {
  const { parentSlug, slug } = useParams()
  const service = getSubService(parentSlug, slug)

  if (!service) return <Navigate to={`/services/${parentSlug}`} replace />

  const siblings = getSiblingServices(parentSlug, slug)

  return (
    <div>
      <section className="border-b border-ink-100 bg-ink-50 pb-14 pt-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-400"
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

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl font-bold text-ink-900 sm:text-4xl"
          >
            {service.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto mt-4 max-w-2xl text-ink-600"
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

      <section className="mx-auto max-w-4xl px-6 py-20">
        <Reveal>
          <h2 className="font-display text-xl font-bold text-ink-900">What this covers</h2>
          <ul className="mt-6 space-y-4">
            {service.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-ink-700">
                <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-600">✓</span>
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

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h3 className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-ink-400">
          More in {service.parentLabel}
        </h3>
        <Stagger className="flex flex-wrap justify-center gap-4">
          {siblings.map((s) => (
            <StaggerItem key={s.slug}>
              <MotionLink
                to={`/services/${s.parent}/${s.slug}`}
                whileHover={hoverScale}
                whileTap={tapScale}
                transition={springTransition}
                className="inline-block rounded-full border border-ink-200 px-5 py-2 text-sm font-medium text-ink-700 hover:border-brand-400 hover:text-brand-600"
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
