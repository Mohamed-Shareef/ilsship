import { motion } from 'framer-motion'
import KineticText from './KineticText.jsx'

export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden border-b border-ink-100 bg-white py-10 transition-colors duration-300 dark:border-ink-800 dark:bg-ink-950">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-white dark:from-brand-950/30 dark:via-ink-950 dark:to-ink-950" />
      <div className="relative mx-auto max-w-7xl px-6">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-600 dark:text-ink-50"
          >
            {eyebrow}
          </motion.p>
        )}
        <KineticText
          as="h1"
          text={title}
          className="font-display text-3xl font-bold text-brand-600 dark:text-brand-400 md:text-4xl"
        />
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-3 h-1 w-14 origin-left rounded-full bg-brand-500"
        />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 max-w-2xl text-ink-600 dark:text-ink-50"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
