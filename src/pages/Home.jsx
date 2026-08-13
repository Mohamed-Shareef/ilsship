import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal.jsx'
import HeroVideo from '../components/HeroVideo.jsx'
import Counter from '../components/Counter.jsx'
import { MotionLink, MotionButton, hoverScale, tapScale, springTransition } from '../components/Motion.jsx'
import { useParallaxY, useHeroExit, useScrollFill } from '../components/useParallax.js'
import KineticText from '../components/KineticText.jsx'
import images from "../assets/ilsship.mp4"
import pic from "../assets/image1.jpg"

// Drop a port loading/unloading clip at public/videos/hero-port.mp4 — it will
// autoplay as the hero background. Until then this falls back to the gradient below.
// const HERO_VIDEO_SRC = '/videos/hero-port.mp4'
const HERO_VIDEO_SRC = images

const heroServices = [
  { label: 'Ship Agency Services', to: '/services/ship-agency-services' },
  { label: 'Cargo Logistics', to: '/services/cargo-logistics' },
  { label: 'Marine Technical Services', to: '/services/marine-technical-services' },
  { label: 'Marine Support Services', to: '/services/marine-support-services' },
]

const atAGlance = [
  { to: 2018, suffix: '', label: 'Founded in Salalah, Oman' },
  { to: 2, suffix: '', label: 'Countries — Oman & UAE' },
  { to: 4, suffix: '', label: 'Strategic Ports Served' },
  { to: 13, suffix: '+', label: 'Countries Served Worldwide' },
]

const pillars = [
  {
    title: 'Our Mission',
    desc: 'To simplify maritime logistics through operational excellence, industry expertise and customer-focused service — ensuring safety, compliance, efficiency and reliability across every port we serve.',
    icon: 'M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 9c-4.4 0-8 1.8-8 4v3h16v-3c0-2.2-3.6-4-8-4Z',
  },
  {
    title: 'Our Vision',
    desc: "To become one of the GCC's most trusted integrated maritime logistics companies by delivering innovative, reliable and sustainable logistics solutions that connect ports, businesses and global trade.",
    icon: 'M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z',
  },
  {
    title: 'Our Commitment',
    desc: 'A single, trusted logistics partner across two of the region’s most strategically important maritime nations — backed by proven expertise and 24/7 customer & vessel support.',
    icon: 'M12 2 3 8l9 14 9-14-9-6Zm0 2.3 6.2 4.1H5.8L12 4.3ZM5.4 10.4h5.6l-3.9 8.7-1.7-8.7Zm7.2 8.7-1.6-8.7h3.2l-1.6 8.7Zm2.4 0-.1-.3 3.9-8.4h1.8l-5.6 8.7Z',
  },
]

const vesselTypes = [
  'Bulk Carriers', 'Container Vessels', 'Tankers', 'Offshore Support Vessels', 'General Cargo Ships',
  'Project Cargo', 'Charterers', 'Ship Owners', 'Ship Managers', 'Freight Forwarders',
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

const serviceCategories = [
  {
    title: 'Ship Agency Services',
    to: '/services/ship-agency-services',
    items: ['Vessel Husbanding', 'Port Agency', 'Customs Documentation', 'Port Clearance', 'Crew Change', 'Immigration Assistance'],
    icon: 'M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6M9 12h.01M15 12h.01M9 8h.01M15 8h.01',
  },
  {
    title: 'Cargo Logistics',
    to: '/services/cargo-logistics',
    items: ['Cargo Handling', 'Clearing & Forwarding', 'Customs Clearance', 'Warehousing', 'Inland Transportation', 'Project Cargo'],
    icon: 'M3 7h13l4 4v6h-3m-11 0H3V7Zm0 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z',
  },
  {
    title: 'Marine Technical Services',
    to: '/services/marine-technical-services',
    items: ['Dry Dock Coordination', 'Underwater Hull Cleaning', 'Tank & Hold Cleaning', 'Freezer Maintenance', 'Vessel Repairs'],
    icon: 'M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a2 2 0 1 0 2.8 2.8l6-6a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.1-.5-.5-2.1 2.1-2.1Z',
  },
  {
    title: 'Marine Support Services',
    to: '/services/marine-support-services',
    items: ['Bunkering', 'Fresh Water Supply', 'Provisions Supply', 'Spare Parts Delivery', 'Sludge Disposal', 'Fumigation', 'Medical Assistance', 'Air Ticket & Visa Support'],
    icon: 'M12 2v6m0 0-3-2m3 2 3-2M4 10h16M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9M9 20v-4h6v4',
  },
]

const whyChooseUs = [
  'Proven maritime expertise', 'Experienced operations team', '24/7 customer support', 'Fast response time',
  'Certified quality standards', 'Competitive pricing', 'Strong port authority relationships',
  'Single point of contact — Oman & UAE', 'Complete end-to-end logistics solutions',
]

const globalNetwork = [
  'India', 'China', 'Japan', 'Singapore', 'Indonesia', 'Vietnam', 'Philippines', 'Australia',
  'South Africa', 'Kenya', 'Zimbabwe', 'Bangladesh', 'United Arab Emirates',
]

const certifications = [
  { title: 'ISO 9001', desc: 'AQSR-certified quality management' },
  { title: 'JSRS Registered', desc: 'Joint Supplier Registration System' },
  { title: 'USAC Accredited', desc: 'United States Accreditation' },
  { title: 'Freightnet', desc: 'Standard Member' },
]

const clients = ['Client One', 'Client Two', 'Client Three', 'Client Four', 'Client Five']
const partners = ['Partner One', 'Partner Two', 'Partner Three', 'Partner Four', 'Partner Five', 'Partner Six']

function LogoPlaceholder({ name }) {
  return (
    <div className="flex h-12 w-32 items-center justify-center rounded-md border border-ink-100 bg-ink-50 px-3 text-center text-xs font-medium text-ink-400 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-400">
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
  const heroRef = useRef(null)
  const heroBgY = useParallaxY(heroRef, 50)
  const heroExit = useHeroExit(heroRef)
  const aboutImgRef = useRef(null)
  const aboutImgY = useParallaxY(aboutImgRef, 24)
  const scopeRef = useRef(null)
  const scopeFill = useScrollFill(scopeRef)

  return (
    <div>
      {/* Hero */}
      <section ref={heroRef} className="relative h-[560px] overflow-hidden bg-ink-900 text-white sm:h-[620px]">
        <motion.div style={{ y: heroBgY }} className="absolute inset-0 scale-[1.15]">
          <HeroVideo src={HERO_VIDEO_SRC} poster="/images/vessel-topdown.jpg" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-900/30 to-ink-900/40" />

        <motion.div
          style={{ opacity: heroExit.opacity, scale: heroExit.scale, y: heroExit.y }}
          className="absolute left-6 top-28 max-w-lg sm:left-10"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-400"
          >
            From Oman to the UAE
          </motion.p>
          <KineticText
            as="h1"
            text="Complete Logistics."
            delay={0.25}
            className="mt-3 block font-display text-3xl font-bold leading-tight sm:text-5xl"
          />
          <KineticText
            as="span"
            text="Endless Efficiency."
            delay={0.45}
            className="block font-display text-3xl font-bold leading-tight sm:text-5xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-0 w-full max-w-md border-t-1.5 border-brand-500 bg-transperant p-8 backdrop-blur-md sm:p-10"
        >
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Our Services</h2>
          <ul className="mt-5 space-y-2 text-sm sm:text-base">
            {heroServices.map((s) => (
              <li key={s.to}>
                <MotionLink to={s.to} whileHover={{ x: 6, color: '#e2604e' }} transition={springTransition} className="inline-block hover:underline">
                  · {s.label}
                </MotionLink>
              </li>
            ))}
          </ul>
          <MotionLink
            to="/services/ship-agency-services"
            whileHover={hoverScale}
            whileTap={tapScale}
            transition={springTransition}
            className="mt-7 inline-block rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow-glow"
          >
            Explore More
          </MotionLink>
        </motion.div>
      </section>

      {/* At a Glance */}
      <section className="bg-ink-50 transition-colors duration-300 dark:bg-ink-900">
        <Stagger className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-8 px-6 py-10 md:grid-cols-7">
          <StaggerItem className="col-span-2">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">At a Glance</p>
            <h3 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">
              From Oman to the UAE — Expanding Maritime Excellence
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
          {atAGlance.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <p className="font-display text-3xl font-bold text-brand-600 dark:text-brand-400 md:text-4xl">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs text-ink-500 dark:text-ink-400 md:text-sm">{s.label}</p>
            </StaggerItem>
          ))}
          <StaggerItem className="text-center">
            <p className="font-display text-3xl font-bold text-brand-600 dark:text-brand-400 md:text-4xl">24/7</p>
            <p className="mt-1 text-xs text-ink-500 dark:text-ink-400 md:text-sm">Customer & Vessel Support</p>
          </StaggerItem>
        </Stagger>
      </section>

      {/* Mission / Vision / Commitment */}
      <section className="bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 md:grid-cols-4">
          <Reveal>
            <h2 className="font-display text-2xl font-bold leading-snug text-ink-900 dark:text-white sm:text-3xl">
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
                <h3 className="font-display font-semibold text-brand-600 dark:text-brand-400">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-600 dark:text-ink-200">{p.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* About */}
      <section className="bg-ink-50 py-24 transition-colors duration-300 dark:bg-ink-900">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2">
          <Reveal direction="right">
            <div ref={aboutImgRef} className="overflow-hidden rounded-xl shadow-lg">
              <motion.img
                style={{ y: aboutImgY }}
                src={pic}
                alt="Port cranes handling containers"
                className="aspect-[4/3] w-full scale-110 object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="left">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">About ILS</p>
            <p className="text-ink-600 dark:text-ink-200">
              ILS Shipping Services LLC FZ brings the expertise of ILS — a leading maritime
              logistics and ship agency group established in 2018 in Salalah, Sultanate of
              Oman — to the United Arab Emirates. Our expertise spans vessel agency, cargo
              operations, port logistics, crew support, technical services and supply chain
              management.
            </p>
            <p className="mt-4 text-ink-600 dark:text-ink-200">
              Building on years of trusted operations in Oman, we've taken our next strategic
              step: expanding into the UAE with a presence at Fujairah, Khorfakan and Ras Al
              Khaimah — bringing the same 24/7, customer-focused approach to one of the
              world's most dynamic maritime hubs.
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

      {/* Our Services */}
      <section className="relative overflow-hidden bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-900/20" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-ink-200/40 blur-3xl dark:bg-ink-800/30" />
        <div className="relative mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">Our Services</p>
          <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">
            Comprehensive Maritime Solutions
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCategories.map((c) => (
            <StaggerItem key={c.title}>
              <motion.div
                whileHover={{ y: -6, boxShadow: '0 20px 40px -20px rgb(15 27 46 / 0.25)' }}
                transition={springTransition}
                className="flex h-full flex-col rounded-2xl border border-white/60 bg-white/70 p-6 shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md hover:border-brand-300 hover:bg-white/90 dark:border-white/10 dark:bg-ink-900/60 dark:hover:border-brand-500 dark:hover:bg-ink-900/80"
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
            </StaggerItem>
          ))}
        </Stagger>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-ink-50 py-20 transition-colors duration-300 dark:bg-ink-900">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">Who We Serve</p>
            <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">
              Serving Every Maritime Sector
            </h2>
            <p className="mt-4 text-ink-600 dark:text-ink-200">
              We proudly support a wide range of vessel types and maritime industry stakeholders
              across our Oman and UAE network, with 24/7 operational support.
            </p>
          </Reveal>

          <Stagger className="mt-10 flex flex-wrap justify-center gap-3">
            {vesselTypes.map((v) => (
              <StaggerItem key={v}>
                <motion.span
                  whileHover={{ scale: 1.08, backgroundColor: 'rgb(194 43 32)', color: '#fff' }}
                  transition={springTransition}
                  className="inline-block cursor-default rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-medium text-ink-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-200"
                >
                  {v}
                </motion.span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Operational Scope */}
      <section ref={scopeRef} className="bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">Operational Scope</p>
          <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">
            How We Handle Every Vessel Call
          </h2>
        </Reveal>

        <Stagger className="relative mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-5">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-ink-200 dark:bg-ink-700 sm:block" />
          <motion.div
            style={{ scaleX: scopeFill }}
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px origin-left bg-brand-500 sm:block"
          />
          {operationalScope.map((s) => (
            <StaggerItem key={s.step} className="relative text-center">
              <motion.div
                whileHover={{ scale: 1.15 }}
                transition={springTransition}
                className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-bold text-white"
              >
                {s.step}
              </motion.div>
              <h3 className="mt-4 font-display text-sm font-semibold text-ink-900 dark:text-white">{s.title}</h3>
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
              Operating to Oman & UAE Maritime Regulations
            </h2>
            <p className="mt-4 text-ink-200">
              Our operations are conducted in accordance with Omani and UAE maritime
              regulations, emphasizing safety, environmental responsibility, timely
              documentation and customer satisfaction.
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

      {/* Why Choose ILS */}
      <section className="relative overflow-hidden bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950">
        <div className="pointer-events-none absolute -right-40 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-900/20" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 md:grid-cols-2">
          <Reveal direction="right">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">Why Clients Choose Us</p>
            <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">Why Choose ILS</h2>
            <Stagger className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {whyChooseUs.map((w) => (
                <StaggerItem key={w} direction="right" className="flex items-start gap-3 text-sm text-ink-700 dark:text-ink-200">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400">✓</span>
                  {w}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
          <Reveal direction="left" className="flex items-center">
            <blockquote className="rounded-2xl border border-white/60 bg-white/70 p-8 shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md dark:border-white/10 dark:bg-ink-900/60">
              <span className="font-display text-5xl leading-none text-brand-600/30 dark:text-brand-400/30">&ldquo;</span>
              <p className="mt-2 text-lg italic text-ink-700 dark:text-ink-200">
                Whether coordinating a single port call or a full multi-port itinerary, ILS
                delivers the same standard of care our clients have relied on since 2018.
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Global Network & Certifications */}
      <section className="relative overflow-hidden bg-ink-50 py-20 transition-colors duration-300 dark:bg-ink-900">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand-200/30 blur-3xl dark:bg-brand-900/20" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">Global Network</p>
            <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">
              Global Reach, Local Expertise
            </h2>
            <p className="mt-4 text-ink-600 dark:text-ink-300">
              Supporting clients across the following countries — and continuously expanding
              worldwide.
            </p>
          </Reveal>

          <Stagger className="mt-10 flex flex-wrap justify-center gap-3">
            {globalNetwork.map((c) => (
              <StaggerItem key={c}>
                <motion.span
                  whileHover={{ scale: 1.08, backgroundColor: 'rgb(194 43 32)', color: '#fff' }}
                  transition={springTransition}
                  className={`inline-block cursor-default rounded-full px-5 py-2.5 text-sm font-medium ${
                    c === 'United Arab Emirates'
                      ? 'bg-brand-600 text-white'
                      : 'border border-ink-200 bg-white text-ink-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-200'
                  }`}
                >
                  {c}
                </motion.span>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mx-auto mt-20 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">Certifications</p>
            <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">
              Trusted. Certified. Compliant.
            </h2>
            <p className="mt-4 text-ink-600 dark:text-ink-300">
              ILS operates under internationally recognized quality and compliance standards —
              delivering confidence through internationally accepted operational benchmarks.
            </p>
          </Reveal>

          <Stagger className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {certifications.map((c) => (
              <StaggerItem key={c.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={springTransition}
                  className="h-full rounded-xl border border-white/60 bg-white/70 p-5 text-center shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md dark:border-white/10 dark:bg-ink-900/60"
                >
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2 3 6v6c0 5 3.8 9.3 9 10 5.2-.7 9-5 9-10V6l-9-4Zm0 4.5 3.5 4.7-1.6.9 2 3.4-1.6.9-2-3.4-.3 2-1.6-.2.3-2.1-1.6.2-.3-2 1.6-.2-2-3.4 1.6-.9L12 6.5Z" />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-ink-900 dark:text-white">{c.title}</p>
                  <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">{c.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Clients & Partners */}
      <section className="bg-white px-6 py-20 transition-colors duration-300 dark:bg-ink-950">
        <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h3 className="font-display text-xl font-bold text-brand-600 dark:text-brand-400">Our Clients</h3>
        </Reveal>
        <Stagger className="mt-8 flex flex-wrap items-center justify-center gap-6">
          {clients.map((c) => (
            <StaggerItem key={c}>
              <LogoPlaceholder name={c} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-16 text-center">
          <h3 className="font-display text-xl font-bold text-brand-600 dark:text-brand-400">Our Partners</h3>
        </Reveal>
        <Stagger className="mt-8 flex flex-wrap items-center justify-center gap-6">
          {partners.map((p) => (
            <StaggerItem key={p}>
              <LogoPlaceholder name={p} />
            </StaggerItem>
          ))}
        </Stagger>
        </div>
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
              Complete Logistics. Endless Efficiency.
            </h2>
            <p className="mt-4 text-brand-100">
              One company, two countries, endless possibilities. ILS Shipping Services LLC FZ
              enhances vessel turnaround, operational efficiency and service excellence across
              Oman and the UAE — with a 24/7 customer-focused approach on every port call.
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
