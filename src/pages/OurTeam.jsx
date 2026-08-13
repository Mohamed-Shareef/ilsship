import { useRef } from 'react'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal.jsx'
import HeroVideo from '../components/HeroVideo.jsx'
import { MotionA, hoverScale, tapScale, springTransition } from '../components/Motion.jsx'
import { useParallaxY, useHeroExit } from '../components/useParallax.js'
import KineticText from '../components/KineticText.jsx'

const HERO_VIDEO_SRC = '/videos/our-team-hero.mp4'

const departments = [
  {
    id: 'management',
    label: 'Management',
    heading: 'Our Management',
    members: [
      { name: 'Alex Bennett', role: 'Managing Director', phones: ['+971 [placeholder]'], email: 'bennett@ilsshipping.com', photo: '/images/team/alex-bennett.jpg' },
      { name: 'Sara Devine', role: 'Executive Director', phones: ['+971 [placeholder]'], email: 'devine@ilsshipping.com', photo: '/images/team/sara-devine.jpg' },
      { name: 'Farhan Qureshi', role: 'Consulting Director', phones: ['+971 [placeholder]'], email: 'qureshi@ilsshipping.com', photo: '/images/team/farhan-qureshi.jpg' },
    ],
  },
  {
    id: 'ship-agency',
    label: 'Ship Agency',
    heading: 'Our Ship Agency Team',
    members: [
      { name: 'Captain Rui Silva', role: 'Director - Ship Agency', phones: ['+971 [placeholder]'], email: 'silva@ilsshipping.com', photo: '/images/team/rui-silva.jpg' },
      { name: 'Meera Krishnan', role: 'General Manager - Agency Services', phones: ['+971 [placeholder]'], email: 'krishnan@ilsshipping.com', photo: '/images/team/meera-krishnan.jpg' },
      { name: 'Tomas Berg', role: 'Senior Manager - Ship Agency', phones: ['+971 [placeholder]'], email: 'berg@ilsshipping.com', photo: '/images/team/tomas-berg.jpg' },
    ],
  },
  {
    id: 'operations',
    label: 'Operations',
    heading: 'Operations Team',
    members: [
      { name: 'Grace Adeyemi', role: 'Head of Operations', phones: ['+971 [placeholder]'], photo: '/images/team/grace-adeyemi.jpg' },
      { name: 'Capt. Idris Malik', role: 'Manager - Port Operations', phones: ['+971 [placeholder]'], photo: '/images/team/idris-malik.jpg' },
      { name: 'Noah Fischer', role: 'Manager - Operational Workflow', phones: ['+971 [placeholder]'], photo: '/images/team/noah-fischer.jpg' },
    ],
  },
  {
    id: 'bunker-desk',
    label: 'Bunker Desk',
    heading: 'Bunker Desk',
    members: [{ name: 'Leon Whitaker', role: 'Manager - Bunker Desk', phones: ['+971 [placeholder]'], photo: '/images/team/leon-whitaker.jpg' }],
  },
  {
    id: 'finance-admin',
    label: 'Finance & Admin',
    heading: 'Finance & Admin',
    members: [{ name: 'Hana Suzuki', role: 'Head of Finance & Admin', phones: ['+971 [placeholder]'], email: 'suzuki@ilsshipping.com', photo: '/images/team/hana-suzuki.jpg' }],
  },
]

function ContactIcon({ type }) {
  const paths = {
    phone: 'M6.6 10.8c1.5 3 4 5.4 6.9 6.9l2.3-2.3c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V21c0 .6-.4 1-1 1C10.5 22 2 13.5 2 3c0-.6.4-1 1-1h4.2c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.2 1.1L6.6 10.8Z',
    mail: 'M2 5h20v14H2V5Zm2 2.2V17h16V7.2l-8 5.6-8-5.6ZM4.6 6l7.4 5.2L19.4 6H4.6Z',
  }
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="text-brand-500 dark:text-brand-400">
      <path d={paths[type]} />
    </svg>
  )
}

export default function OurTeam() {
  const heroRef = useRef(null)
  const heroBgY = useParallaxY(heroRef, 40)
  const heroExit = useHeroExit(heroRef)

  return (
    <div>
      {/* Hero */}
      <section ref={heroRef} className="relative h-[420px] overflow-hidden bg-ink-900 text-white sm:h-[480px]">
        <motion.div style={{ y: heroBgY }} className="absolute inset-0 scale-[1.15]">
          <HeroVideo src={HERO_VIDEO_SRC} poster="/images/vessel-topdown.jpg" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-900/70 via-brand-700/50 to-brand-600/70" />
        <motion.div
          style={{ opacity: heroExit.opacity, scale: heroExit.scale, y: heroExit.y }}
          className="relative mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-6 text-center"
        >
          <KineticText as="h1" text="Our Team" className="font-display text-4xl font-bold sm:text-5xl" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 max-w-2xl text-brand-50"
          >
            Working as a team is an essential part of running a successful shipping business. By
            working together, our people ensure higher efficiency and better serve global markets
            through proper organization, communication and coordinated effort.
          </motion.p>
          <MotionA
            href="#management"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hoverScale}
            whileTap={tapScale}
            transition={{ delay: 0.2, ...springTransition }}
            className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-brand-700"
          >
            Know more
          </MotionA>
        </motion.div>
      </section>

      {/* Intro + department pills */}
      <section className="bg-white px-6 py-16 transition-colors duration-300 dark:bg-ink-950">
        <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="max-w-4xl text-ink-600 dark:text-ink-200">
            ILS Shipping Services LLC FZ is managed by an experienced and dedicated team of
            professionals with extensive knowledge across ship agency and port operations in
            Oman and the UAE. Our staff coordinate closely with clients before, during and
            after every vessel call, delivering the safety, compliance and operational
            excellence at the core of our mission.
          </p>
        </Reveal>

        <Stagger className="mt-10 flex flex-wrap gap-4">
          {departments.map((d) => (
            <StaggerItem key={d.id}>
              <MotionA
                href={`#${d.id}`}
                whileHover={{ ...hoverScale, backgroundColor: 'rgb(194 43 32)', color: '#fff' }}
                whileTap={tapScale}
                transition={springTransition}
                className="inline-block rounded-full bg-ink-50 px-6 py-2.5 text-sm font-medium text-brand-600 dark:bg-ink-800 dark:text-brand-400"
              >
                {d.label}
              </MotionA>
            </StaggerItem>
          ))}
        </Stagger>
        </div>
      </section>

      {/* Department sections */}
      {departments.map((d, i) => (
        <section
          key={d.id}
          id={d.id}
          className={`scroll-mt-20 px-6 py-16 transition-colors duration-300 ${i % 2 === 1 ? 'bg-ink-50 dark:bg-ink-900' : 'bg-white dark:bg-ink-950'}`}
        >
          <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 text-center">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-brand-600 dark:text-brand-400">
              {d.heading}
            </h2>
            <div className="mx-auto mt-3 h-px w-24 bg-ink-300 dark:bg-ink-700" />
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {d.members.map((m) => (
              <StaggerItem key={m.name}>
                <motion.div whileHover={{ y: -6 }} transition={springTransition} className="group">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-gradient-to-br from-ink-200 to-ink-300">
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-brand-600 dark:text-brand-400">{m.name}</h3>
                  <p className="text-ink-600 dark:text-ink-200">{m.role}</p>
                  <div className="mt-3 space-y-1.5">
                    {m.phones?.map((p) => (
                      <div key={p} className="flex items-center gap-2 text-sm text-ink-600 dark:text-ink-200">
                        <ContactIcon type="phone" />
                        {p}
                      </div>
                    ))}
                    {m.email && (
                      <div className="flex items-center gap-2 text-sm text-ink-600 dark:text-ink-200">
                        <ContactIcon type="mail" />
                        {m.email}
                      </div>
                    )}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
          </div>
        </section>
      ))}
    </div>
  )
}
