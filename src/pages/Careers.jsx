import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal.jsx'
import { MotionLink, hoverScale, tapScale, springTransition } from '../components/Motion.jsx'

const openings = [
  { title: 'Ship Agency Executive', location: 'United Arab Emirates', type: 'Full-time' },
  { title: 'Port Operations Coordinator', location: 'United Arab Emirates', type: 'Full-time' },
  { title: 'Documentation & Customs Officer', location: 'United Arab Emirates', type: 'Full-time' },
  { title: 'Bunkering & Logistics Coordinator', location: 'United Arab Emirates', type: 'Full-time' },
]

const perks = [
  'Competitive salary & performance bonus',
  'Health & travel insurance',
  'Global mobility opportunities',
  'Continuous training & certification',
]

export default function Careers() {
  return (
    <div>
      <PageHero
        eyebrow="Company"
        title="Careers"
        subtitle="Build your career with a team shaping the future of global shipping."
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <h2 className="font-display text-2xl font-bold text-ink-900">Open Positions</h2>
            <Stagger className="mt-8 space-y-4">
              {openings.map((o) => (
                <StaggerItem key={o.title}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={springTransition}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-ink-100 p-5 transition-colors hover:border-brand-400 hover:shadow-md sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-ink-900">{o.title}</h3>
                      <p className="text-sm text-ink-500">{o.location} · {o.type}</p>
                    </div>
                    <MotionLink
                      to="/contact"
                      whileHover={hoverScale}
                      whileTap={tapScale}
                      transition={springTransition}
                      className="inline-block rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white"
                    >
                      Apply
                    </MotionLink>
                  </motion.div>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>

          <Reveal direction="left">
            <div className="rounded-2xl bg-brand-50 p-8">
              <h3 className="font-display text-lg font-bold text-ink-900">Why join us</h3>
              <Stagger className="mt-6 space-y-4">
                {perks.map((p) => (
                  <StaggerItem key={p} direction="left" className="flex items-start gap-3 text-sm text-ink-700">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-600">✓</span>
                    {p}
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
