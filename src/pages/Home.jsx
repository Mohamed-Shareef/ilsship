import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal.jsx'
import HeroVideo from '../components/HeroVideo.jsx'
import Counter from '../components/Counter.jsx'
import { MotionLink, MotionButton, hoverScale, tapScale, springTransition } from '../components/Motion.jsx'

// Drop a port loading/unloading clip at public/videos/hero-port.mp4 — it will
// autoplay as the hero background. Until then this falls back to the gradient below.
const HERO_VIDEO_SRC = '/videos/hero-port.mp4'

const heroServices = [
  { label: 'Ship Agency & Logistics', to: '/services/ship-agency-logistics' },
  { label: 'Operational Workflow', to: '/services/operational-workflow' },
]

const stats = [
  { to: 210, suffix: '+', label: 'Valued Business Partners' },
  { to: 2400, suffix: '+', label: 'Port Calls' },
  { to: 80, suffix: '', label: 'Million Metric Tonnes' },
  { to: 1200, suffix: '+', label: 'Voyages' },
]

const pillars = [
  {
    title: 'Our Mission',
    desc: 'To provide seamless ship agency, logistics and marine support services while maintaining safety, compliance and operational excellence.',
    icon: 'M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 9c-4.4 0-8 1.8-8 4v3h16v-3c0-2.2-3.6-4-8-4Z',
  },
  {
    title: 'Our Vision',
    desc: 'To be a trusted maritime logistics partner in the UAE, delivering reliable and efficient port solutions.',
    icon: 'M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z',
  },
  {
    title: 'Our Values',
    desc: 'Safety, compliance, reliability and a 24/7 customer-focused approach in everything we do.',
    icon: 'M12 2 3 8l9 14 9-14-9-6Zm0 2.3 6.2 4.1H5.8L12 4.3ZM5.4 10.4h5.6l-3.9 8.7-1.7-8.7Zm7.2 8.7-1.6-8.7h3.2l-1.6 8.7Zm2.4 0-.1-.3 3.9-8.4h1.8l-5.6 8.7Z',
  },
]

const vesselTypes = [
  'Bulk Carriers', 'Tankers', 'Container Vessels', 'Offshore Vessels',
  'Project Cargo', 'Ship Owners', 'Charterers', 'Ship Managers', 'Freight Forwarders',
]

const operationalScope = [
  { step: '01', title: 'Pre-Arrival Planning' },
  { step: '02', title: 'Port Operations' },
  { step: '03', title: 'Documentation' },
  { step: '04', title: 'Departure Clearance' },
  { step: '05', title: 'Final Reporting' },
]

const compliancePillars = [
  { title: 'Safety', icon: 'M12 2 3 6v6c0 5 3.8 9.3 9 10 5.2-.7 9-5 9-10V6l-9-4Zm0 2.2 7 3.1v4.7c0 4-2.9 7.4-7 8.2-4.1-.8-7-4.2-7-8.2V7.3l7-3.1Zm-1 5.8v2h2V10h-2Zm0 4v2h2v-2h-2Z' },
  { title: 'Environmental', icon: 'M12 2C7 2 3 7 3 12a9 9 0 0 0 9 9c1.5 0 2.9-.4 4.1-1.1-4.6-.5-8.1-4.4-8.1-9.1 0-3 1.5-5.7 3.9-7.3A9 9 0 0 0 12 2Zm7.9 6A7 7 0 0 1 21 12a9 9 0 0 1-9 9c-.6 0-1.2-.1-1.8-.2A9 9 0 0 0 19.9 8Z' },
  { title: 'Documentation', icon: 'M6 2h9l5 5v15H6V2Zm8 1.5V8h4.5L14 3.5ZM8 12h8v1.5H8V12Zm0 3.5h8V17H8v-1.5Zm0-7h4v1.5H8V8.5Z' },
  { title: 'Satisfaction', icon: 'm12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6L12 2Z' },
]

const featureBlocks = [
  {
    eyebrow: 'Ship Agency & Logistics',
    points: ['Ship Agency Services', 'Port & Customs Clearance', 'Cargo Handling & Freight Forwarding', 'Crew Change & Immigration Support'],
    cta: { label: 'Explore Service', to: '/services/ship-agency-logistics' },
    imageSide: 'right',
    image: '/images/harbor-aerial.jpg',
    imageAlt: 'Aerial view of cargo ship at harbor',
  },
  {
    eyebrow: 'Operational Workflow',
    points: ['Bunkering Coordination', 'Spare Parts Delivery', 'Hold & Tank Cleaning', 'Vessel Repairs & Dry Dock Coordination'],
    cta: { label: 'Explore Service', to: '/services/operational-workflow' },
    imageSide: 'left',
    image: '/images/operations-worker.jpg',
    imageAlt: 'Operations staff tracking cargo with a clipboard',
  },
]

const clients = ['Client One', 'Client Two', 'Client Three', 'Client Four', 'Client Five']
const partners = ['Partner One', 'Partner Two', 'Partner Three', 'Partner Four', 'Partner Five', 'Partner Six']

function LogoPlaceholder({ name }) {
  return (
    <div className="flex h-12 w-32 items-center justify-center rounded-md border border-ink-100 bg-ink-50 px-3 text-center text-xs font-medium text-ink-400">
      {name}
    </div>
  )
}

function QuoteForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-white/10 p-8 text-center backdrop-blur">
        <p className="text-lg font-semibold text-white">Thank you!</p>
        <p className="mt-2 text-brand-100">We've received your request and will be in touch shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="mb-2 text-center text-xl font-bold uppercase tracking-wide text-white">Get Quote</h3>
      <input required placeholder="Name" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
      <input placeholder="Mobile" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
      <input required type="email" placeholder="Email" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
      <input placeholder="Port / Vessel" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
      <textarea
        rows={4}
        placeholder="Tell us about the service you need — vessel, port of call, ETA and any specific requirements."
        className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400"
      />
      <MotionButton
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={tapScale}
        transition={springTransition}
        className="w-full rounded-md bg-brand-800 py-3 text-sm font-semibold text-white"
      >
        Send
      </MotionButton>
    </form>
  )
}

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[560px] overflow-hidden bg-ink-900 text-white sm:h-[620px]">
        <HeroVideo src={HERO_VIDEO_SRC} poster="/images/vessel-topdown.jpg" />
        <div className="absolute inset-0 bg-ink-900/35" />

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-0 w-full max-w-md bg-brand-600/90 p-8 sm:p-10"
        >
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Our Services</h2>
          <ul className="mt-5 space-y-2 text-sm sm:text-base">
            {heroServices.map((s) => (
              <li key={s.to}>
                <MotionLink to={s.to} whileHover={{ x: 6 }} transition={springTransition} className="inline-block hover:underline">
                  · {s.label}
                </MotionLink>
              </li>
            ))}
          </ul>
          <MotionLink
            to="/services/ship-agency-logistics"
            whileHover={hoverScale}
            whileTap={tapScale}
            transition={springTransition}
            className="mt-7 inline-block rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-brand-700"
          >
            Explore More
          </MotionLink>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="bg-ink-50">
        <Stagger className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-8 px-6 py-10 md:grid-cols-6">
          <StaggerItem className="col-span-2">
            <h3 className="font-display text-2xl font-semibold text-ink-900">
              Experienced Across UAE Port Operations
            </h3>
            <MotionLink
              to="/company/team"
              whileHover={hoverScale}
              whileTap={tapScale}
              transition={springTransition}
              className="mt-4 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white"
            >
              Explore More
            </MotionLink>
          </StaggerItem>
          {stats.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <p className="font-display text-3xl font-bold text-brand-600 md:text-4xl">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs text-ink-500 md:text-sm">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Mission / Vision / Values */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-4">
          <Reveal>
            <h2 className="font-display text-2xl font-bold leading-snug text-ink-900 sm:text-3xl">
              Know More About Our Mission, Vision & Values
            </h2>
            <MotionLink
              to="/company/team"
              whileHover={hoverScale}
              whileTap={tapScale}
              transition={springTransition}
              className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white"
            >
              Read More
            </MotionLink>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-3">
            {pillars.map((p) => (
              <StaggerItem key={p.title}>
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={springTransition}
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-600 text-white"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d={p.icon} />
                  </svg>
                </motion.div>
                <h3 className="font-display font-semibold text-brand-600">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-600">{p.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* About */}
      <section className="bg-ink-50 py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2">
          <Reveal direction="right">
            <img
              src="/images/port-cranes.jpg"
              alt="Port cranes handling containers"
              className="aspect-[4/3] w-full rounded-xl object-cover shadow-lg"
            />
          </Reveal>
          <Reveal direction="left">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600">About ILS Shipping Services</p>
            <p className="text-ink-600">
              ILS Shipping Services LLC FZ is a UAE-based maritime logistics and ship agency
              company providing professional operational support to vessel owners, operators,
              charterers and cargo interests across UAE ports.
            </p>
            <p className="mt-4 text-ink-600">
              We deliver reliable, compliant and efficient port services with a 24/7
              customer-focused approach, so every vessel call is handled smoothly from
              pre-arrival planning through to final reporting.
            </p>
            <MotionLink
              to="/company/team"
              whileHover={hoverScale}
              whileTap={tapScale}
              transition={springTransition}
              className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white"
            >
              Know More
            </MotionLink>
          </Reveal>
        </div>
      </section>

      {/* Alternating feature blocks */}
      {featureBlocks.map((block) => (
        <section key={block.eyebrow} className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-2">
            <Reveal direction={block.imageSide === 'left' ? 'left' : 'right'} className={block.imageSide === 'left' ? 'md:order-2' : ''}>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600">{block.eyebrow}</p>
              {block.points && (
                <ul className="space-y-2 text-ink-700">
                  {block.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
              {block.body && <p className="text-ink-600">{block.body}</p>}
              <MotionLink
                to={block.cta.to}
                whileHover={hoverScale}
                whileTap={tapScale}
                transition={springTransition}
                className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white"
              >
                {block.cta.label}
              </MotionLink>
            </Reveal>
            <Reveal
              direction={block.imageSide === 'left' ? 'right' : 'left'}
              className={block.imageSide === 'left' ? 'md:order-1' : ''}
            >
              <img
                src={block.image}
                alt={block.imageAlt}
                className="aspect-[4/3] w-full rounded-xl object-cover shadow-lg"
              />
            </Reveal>
          </div>
        </section>
      ))}

      {/* Who We Serve */}
      <section className="bg-ink-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600">Who We Serve</p>
            <h2 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
              Serving Every Type of Vessel and Cargo Interest
            </h2>
            <p className="mt-4 text-ink-600">
              We support bulk carriers, tankers, container vessels, offshore vessels and project
              cargo, working directly with ship owners, charterers, ship managers and freight
              forwarders across UAE ports with 24/7 operational support.
            </p>
          </Reveal>

          <Stagger className="mt-10 flex flex-wrap justify-center gap-3">
            {vesselTypes.map((v) => (
              <StaggerItem key={v}>
                <motion.span
                  whileHover={{ scale: 1.08, backgroundColor: 'rgb(194 43 32)', color: '#fff' }}
                  transition={springTransition}
                  className="inline-block cursor-default rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-medium text-ink-700"
                >
                  {v}
                </motion.span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Operational Scope */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600">Operational Scope</p>
          <h2 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
            How We Handle Every Vessel Call
          </h2>
        </Reveal>

        <Stagger className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-5">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-ink-200 sm:block" />
          {operationalScope.map((s) => (
            <StaggerItem key={s.step} className="relative text-center">
              <motion.div
                whileHover={{ scale: 1.15 }}
                transition={springTransition}
                className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-bold text-white"
              >
                {s.step}
              </motion.div>
              <h3 className="mt-4 font-display text-sm font-semibold text-ink-900">{s.title}</h3>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Quality & Compliance */}
      <section className="bg-ink-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-400">Quality & Compliance</p>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Operating to UAE Maritime Regulations
            </h2>
            <p className="mt-4 text-ink-200">
              Our operations are conducted in accordance with UAE maritime regulations,
              emphasizing safety, environmental responsibility, timely documentation and
              customer satisfaction.
            </p>
          </Reveal>

          <Stagger className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {compliancePillars.map((c) => (
              <StaggerItem key={c.title} className="text-center">
                <motion.div
                  whileHover={{ rotate: -8, scale: 1.1, backgroundColor: 'rgba(255,255,255,0.2)' }}
                  transition={springTransition}
                  className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-brand-400"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d={c.icon} />
                  </svg>
                </motion.div>
                <p className="text-sm font-semibold">{c.title}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Clients & Partners */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Reveal className="text-center">
          <h3 className="font-display text-xl font-bold text-brand-600">Our Clients</h3>
        </Reveal>
        <Stagger className="mt-8 flex flex-wrap items-center justify-center gap-6">
          {clients.map((c) => (
            <StaggerItem key={c}>
              <LogoPlaceholder name={c} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-16 text-center">
          <h3 className="font-display text-xl font-bold text-brand-600">Our Partners</h3>
        </Reveal>
        <Stagger className="mt-8 flex flex-wrap items-center justify-center gap-6">
          {partners.map((p) => (
            <StaggerItem key={p}>
              <LogoPlaceholder name={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Get Quote CTA */}
      <section className="relative overflow-hidden bg-brand-600 py-20 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-10">
          <div className="absolute -right-20 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full border-[24px] border-white" />
        </div>
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:grid-cols-2">
          <Reveal direction="right">
            <span className="font-display text-6xl leading-none text-white/40">&ldquo;</span>
            <h2 className="mt-2 font-display text-3xl font-bold leading-snug">
              Committed to dependable maritime logistics and ship agency solutions.
            </h2>
            <p className="mt-4 text-brand-100">
              ILS Shipping Services LLC FZ enhances vessel turnaround, operational efficiency
              and service excellence across the UAE — with a 24/7 customer-focused approach on
              every port call.
            </p>
          </Reveal>
          <Reveal direction="left">
            <QuoteForm />
          </Reveal>
        </div>
      </section>
    </div>
  )
}
