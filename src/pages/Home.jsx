import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal.jsx'
import HeroVideo from '../components/HeroVideo.jsx'
import Counter from '../components/Counter.jsx'
import { MotionLink, MotionButton, hoverScale, tapScale, springTransition } from '../components/Motion.jsx'
import { useParallaxY, useHeroExit, useScrollFill } from '../components/useParallax.js'
import { useFormspree } from '../lib/formspree.js'
import Honeypot from '../components/Honeypot.jsx'
import KineticText from '../components/KineticText.jsx'
import PinnedServices from '../components/PinnedServices.jsx'
import images from "../assets/final.mp4"
import pic from "../assets/image1.jpg"
import pic1 from "../assets/vessels.jpg"
import pic2 from "../assets/vessel1.jpg"
import DryCargoSection from '../components/DryCargoSection.jsx'

// Drop a port loading/unloading clip at public/videos/hero-port.mp4, it will
// autoplay as the hero background. Until then this falls back to the gradient below.
// const HERO_VIDEO_SRC = '/videos/hero-port.mp4'
const HERO_VIDEO_SRC = images

const atAGlance = [
  { to: 2018, suffix: '', label: 'Founded in Salalah, Oman' },
  { to: 2, suffix: '', label: 'Countries: Oman & UAE' },
  { to: 4, suffix: '', label: 'Strategic Ports Served' },
  { to: 13, suffix: '+', label: 'Countries Served Worldwide' },
]

const pillars = [
  {
    title: 'Our Mission',
    desc: 'To simplify maritime logistics through operational excellence, industry expertise and customer-focused service, ensuring safety, compliance, efficiency and reliability across every port we serve.',
    icon: 'M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 9c-4.4 0-8 1.8-8 4v3h16v-3c0-2.2-3.6-4-8-4Z',
  },
  {
    title: 'Our Vision',
    desc: "To become one of the GCC's most trusted integrated maritime logistics companies by delivering innovative, reliable and sustainable logistics solutions that connect ports, businesses and global trade.",
    icon: 'M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z',
  },
  {
    title: 'Our Commitment',
    desc: 'A single, trusted logistics partner across two of the region’s most strategically important maritime nations, backed by proven expertise and 24/7 customer & vessel support.',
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
    image: '/images/port-cranes.jpg',
    desc: 'Port calls handled end to end, from husbanding and clearance to crew change, across Oman and the UAE.',
    items: ['Vessel Husbanding', 'Port Agency', 'Customs Documentation', 'Port Clearance', 'Crew Change', 'Immigration Assistance'],
    icon: 'M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6M9 12h.01M15 12h.01M9 8h.01M15 8h.01',
  },
  {
    title: 'Cargo Logistics',
    to: '/services/cargo-logistics',
    image: '/images/harbor-aerial.jpg',
    desc: 'Cargo handling, clearance and onward movement, from stevedoring at the berth to warehousing and inland delivery.',
    items: ['Cargo Handling', 'Clearing & Forwarding', 'Customs Clearance', 'Warehousing', 'Inland Transportation', 'Project Cargo'],
    icon: 'M3 7h13l4 4v6h-3m-11 0H3V7Zm0 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z',
  },
  {
    title: 'Marine Technical Services',
    to: '/services/marine-technical-services',
    image: '/images/operations-worker.jpg',
    desc: 'Dry dock coordination, hull and hold cleaning, and vessel repairs delivered by vetted technical teams.',
    items: ['Dry Dock Coordination', 'Underwater Hull Cleaning', 'Tank & Hold Cleaning', 'Freezer Maintenance', 'Vessel Repairs'],
    icon: 'M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a2 2 0 1 0 2.8 2.8l6-6a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.1-.5-.5-2.1 2.1-2.1Z',
  },
  {
    title: 'Marine Support Services',
    to: '/services/marine-support-services',
    image: '/images/vessel-at-sea.jpg',
    desc: 'Bunkers, fresh water, provisions, spares and crew support, delivered to the vessel when it needs them.',
    items: ['Bunkering', 'Fresh Water Supply', 'Provisions Supply', 'Spare Parts Delivery', 'Sludge Disposal', 'Fumigation', 'Medical Assistance', 'Air Ticket & Visa Support'],
    icon: 'M12 2v6m0 0-3-2m3 2 3-2M4 10h16M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9M9 20v-4h6v4',
  },
]

const whyChooseUs = [
  'Proven maritime expertise', 'Experienced operations team', '24/7 customer support', 'Fast response time',
  'Certified quality standards', 'Competitive pricing', 'Strong port authority relationships',
  'Single point of contact for Oman & UAE', 'Complete end-to-end logistics solutions',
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
    <div className="flex h-12 w-32 items-center justify-center rounded-md border border-ink-100 bg-ink-50 px-3 text-center text-xs font-medium text-ink-400 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-50">
      {name}
    </div>
  )
}

function QuoteForm() {
  const { status, handleSubmit, sending } = useFormspree()

  if (status === 'sent') {
    return (
      <div className="rounded-xl bg-white/10 p-8 text-center backdrop-blur">
        <p className="text-lg font-semibold text-white">Thank you!</p>
        <p className="mt-2 text-brand-100">We've received your request and will be in touch shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="hidden" name="_subject" value="New quote request: ILS Shipping website (Home page)" />
      <input type="hidden" name="form_type" value="Home page quote request" />
      <Honeypot />
      <h3 className="mb-2 text-center text-xl font-bold uppercase tracking-wide text-white">Get Quote</h3>
      <input required disabled={sending} maxLength={200} name="name" placeholder="Name" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
      <input disabled={sending} maxLength={200} name="mobile" placeholder="Mobile" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
      <input required disabled={sending} maxLength={320} name="email" type="email" placeholder="Email" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
      <input disabled={sending} maxLength={200} name="port_vessel" placeholder="Port / Vessel" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
      <textarea
        rows={4}
        maxLength={3000}
        name="message"
        disabled={sending}
        placeholder="Tell us about the service you need: vessel, port of call, ETA and any specific requirements."
        className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400"
      />
      <MotionButton
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={tapScale}
        transition={springTransition}
        disabled={sending}
        className="w-full rounded-md bg-brand-800 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {sending ? 'Sending...' : 'Send'}
      </MotionButton>
      {status === 'error' && (
        <p role="alert" className="text-sm font-medium text-red-200">
          Sorry, we couldn't send your message. Please try again or email us directly.
        </p>
      )}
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
      <section ref={heroRef} className="relative flex h-svh min-h-[40rem] items-end overflow-hidden bg-ink-900 text-white">
        <motion.div style={{ y: heroBgY }} className="absolute inset-0 scale-[1.15]">
          <HeroVideo src={HERO_VIDEO_SRC} poster="/images/vessel-topdown.jpg" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-900/35 to-ink-950/85" />
        <div className="absolute inset-0 bg-ink-950/25" />

        <motion.div
          style={{ opacity: heroExit.opacity, scale: heroExit.scale, y: heroExit.y }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 sm:pb-24"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-200"
          >
            Ship agency and cargo logistics · Oman and UAE
          </motion.p>
          <div
            className="mt-5 max-w-6xl font-display text-[39px] sm:text-[59px] lg:text-[75px] xl:text-[91px] font-bold leading-[1.05] tracking-tight"
          >
            <KineticText as="h1" text="Complete Logistics." delay={0.25} className="block" />
            <KineticText as="span" text="Endless Efficiency." delay={0.45} className="block" />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl"
          >
            Port calls, cargo handling and marine support across Oman and the UAE, with a 24/7 operations desk.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <MotionLink
              to="/contact"
              whileHover={hoverScale}
              whileTap={tapScale}
              transition={springTransition}
              className="inline-block rounded-full bg-white px-7 py-3.5 text-base font-semibold text-brand-700"
            >
              Request a port service →
            </MotionLink>
            <MotionLink
              to="/services/ship-agency-services"
              whileHover={hoverScale}
              whileTap={tapScale}
              transition={springTransition}
              className="inline-block rounded-full border border-white/70 px-7 py-3.5 text-base font-semibold text-white hover:bg-white/10"
            >
              Explore our services →
            </MotionLink>
          </motion.div>
        </motion.div>

        <p className="absolute bottom-6 right-28 z-10 hidden text-xs tracking-[0.2em] text-white/70 sm:block" aria-hidden="true">
          17.015° N, 54.092° E
        </p>
      </section>

      {/* At a Glance */}
      <section className="relative overflow-hidden bg-ink-50 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_300px_at_20%_0%,rgba(11,80,159,0.12),transparent_60%)] dark:bg-[radial-gradient(900px_300px_at_20%_0%,rgba(18,53,107,0.9),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-14 sm:py-16">
          <Reveal>
            <p className="text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-[0.14em] text-brand-600 dark:text-brand-200">At a Glance</p>
            <h3 className="mt-2 max-w-xl font-display text-[28px] sm:text-[38px] lg:text-[44px] font-semibold">
              From Oman to the UAE: Expanding Maritime Excellence
            </h3>
          </Reveal>
          <Stagger className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-5 lg:gap-x-0">
            {[...atAGlance, { label: 'Customer & Vessel Support', text: '24/7' }].map((s, i) => (
              <StaggerItem key={s.label} className={`lg:px-6 ${i > 0 ? 'lg:border-l lg:border-ink-200 dark:lg:border-white/20' : 'lg:pl-0'}`}>
                <p className="bg-gradient-to-b from-brand-700 to-brand-500 bg-clip-text dark:from-white dark:to-brand-200 font-display text-5xl font-bold leading-none text-transparent tabular-nums sm:text-6xl">
                  {s.text ? s.text : <Counter to={s.to} suffix={s.suffix} />}
                </p>
                <p className="mt-3 text-lg text-ink-600 dark:text-ink-50">{s.label}</p>
                <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-ink-200 dark:bg-white/15">
                  <motion.i
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 1.6, ease: [0.2, 0.7, 0.2, 1] }}
                    className="block h-full bg-brand-500 dark:bg-brand-400"
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <MotionLink
            to="/about"
            whileHover={hoverScale}
            whileTap={tapScale}
            transition={springTransition}
            className="mt-10 inline-block rounded-full border border-brand-600 px-6 py-2.5 text-base font-semibold text-brand-600 hover:bg-brand-600 hover:text-white dark:border-white/70 dark:text-white dark:hover:bg-white dark:hover:text-brand-700"
          >
            Explore More
          </MotionLink>
        </div>
      </section>

      {/* Mission / Vision / Commitment */}
      <section className="bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 md:grid-cols-4">
          <Reveal>
            <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-snug text-ink-900 dark:text-white">
              Know More About Our Mission, Vision & Values
            </h2>
            <MotionLink
              to="/about"
              whileHover={hoverScale}
              whileTap={tapScale}
              transition={springTransition}
              className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-base font-semibold text-white"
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
                <h3 className="font-display text-xl font-semibold text-brand-600 dark:text-brand-400">{p.title}</h3>
                <p className="mt-2 text-lg text-ink-600 dark:text-ink-50">{p.desc}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="md:col-span-4">
            <img
              src={pic1}
              alt="Aerial view of cargo ship at harbor"
              className="mt-4 aspect-[21/9] w-full rounded-xl object-cover shadow-lg"
            />
          </Reveal>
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
            <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">About ILS</p>
            <p className="text-xl text-ink-600 dark:text-ink-50">
              ILS Shipping Services LLC FZ brings the expertise of ILS, a leading maritime
              logistics and ship agency group established in 2018 in Salalah, Sultanate of
              Oman, to the United Arab Emirates. Our expertise spans vessel agency, cargo
              operations, port logistics, crew support, technical services and supply chain
              management.
            </p>
            <p className="mt-4 text-xl text-ink-600 dark:text-ink-50">
              Building on years of trusted operations in Oman, we've taken our next strategic
              step: expanding into the UAE with a presence at Fujairah, Khorfakan and Ras Al
              Khaimah, bringing the same 24/7, customer-focused approach to one of the
              world's most dynamic maritime hubs.
            </p>
            <MotionLink
              to="/about"
              whileHover={hoverScale}
              whileTap={tapScale}
              transition={springTransition}
              className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-base font-semibold text-white"
            >
              Know More
            </MotionLink>
          </Reveal>
        </div>
      </section>

      {/* Our Services, pinned scroll-scrubbed reveal */}
      <PinnedServices
        eyebrow="Our Services"
        heading="Comprehensive maritime solutions, from berth to bunker."
        intro="Four ways we work, from the port call to the vessel itself. Each one is handled by the same Oman and UAE team."
        categories={serviceCategories}
      />

      {/* Who We Serve */}
      <section className="bg-ink-50 py-20 transition-colors duration-300 dark:bg-ink-900">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Who We Serve</p>
            <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold text-ink-900 dark:text-white">
              Serving Every Maritime Sector
            </h2>
            <p className="mt-4 text-xl text-ink-600 dark:text-ink-50">
              We proudly support a wide range of vessel types and maritime industry stakeholders
              across our Oman and UAE network, with 24/7 operational support.
            </p>
          </Reveal>

          <Stagger className="mt-10 flex flex-wrap justify-center gap-3">
            {vesselTypes.map((v) => (
              <StaggerItem key={v}>
                <motion.span
                  whileHover={{ scale: 1.08, backgroundColor: 'rgb(9 67 133)', color: '#fff' }}
                  transition={springTransition}
                  className="inline-block cursor-default rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-medium text-ink-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-50"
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
          <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Operational Scope</p>
          <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold text-ink-900 dark:text-white">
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
              <h3 className="mt-4 font-display text-base font-semibold text-ink-900 dark:text-white">{s.title}</h3>
            </StaggerItem>
          ))}
        </Stagger>

      </section>

      {/* Dry bulk cargoes */}
      <DryCargoSection />

      {/* Quality & Compliance */}
      <section className="bg-ink-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-400">Quality & Compliance</p>
            <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold">
              Operating to Oman & UAE Maritime Regulations
            </h2>
            <p className="mt-4 text-xl text-ink-200">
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
                <p className="text-base font-semibold">{c.title}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why Choose ILS */}
      <section className="relative overflow-hidden bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950">
        <div className="pointer-events-none absolute -right-40 top-1/2 h-[26.25rem] w-[26.25rem] -translate-y-1/2 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-900/20" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 md:grid-cols-2">
          <Reveal direction="right">
            <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Why Clients Choose Us</p>
            <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold text-ink-900 dark:text-white">Why Choose ILS</h2>
            <Stagger className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {whyChooseUs.map((w) => (
                <StaggerItem key={w} direction="right" className="flex items-start gap-3 text-lg text-ink-700 dark:text-ink-50">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400">✓</span>
                  {w}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
          <Reveal direction="left" className="flex items-center">
            <blockquote className="rounded-2xl border border-white/60 bg-white/70 p-8 shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md dark:border-white/10 dark:bg-ink-900/60">
              <span className="font-serif text-5xl leading-none text-brand-600/30 dark:text-brand-400/30">&ldquo;</span>
              <p className="mt-2 font-serif text-lg italic text-ink-700 dark:text-ink-50">
                Whether coordinating a single port call or a full multi-port itinerary, ILS
                delivers the same standard of care our clients have relied on since 2018.
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Global Network & Certifications */}
      <section className="relative overflow-hidden bg-ink-50 py-20 transition-colors duration-300 dark:bg-ink-900">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[31.25rem] w-[31.25rem] -translate-x-1/2 rounded-full bg-brand-200/30 blur-3xl dark:bg-brand-900/20" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Global Network</p>
            <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold text-ink-900 dark:text-white">
              Global Reach, Local Expertise
            </h2>
            <p className="mt-4 text-xl text-ink-600 dark:text-ink-50">
              Supporting clients across the following countries, and continuously expanding
              worldwide.
            </p>
          </Reveal>

          <Stagger className="mt-10 flex flex-wrap justify-center gap-3">
            {globalNetwork.map((c) => (
              <StaggerItem key={c}>
                <motion.span
                  whileHover={{ scale: 1.08, backgroundColor: 'rgb(9 67 133)', color: '#fff' }}
                  transition={springTransition}
                  className={`inline-block cursor-default rounded-full px-5 py-2.5 text-sm font-medium ${
                    c === 'United Arab Emirates'
                      ? 'bg-brand-600 text-white'
                      : 'border border-ink-200 bg-white text-ink-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-50'
                  }`}
                >
                  {c}
                </motion.span>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mx-auto mt-20 max-w-2xl text-center">
            <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">Certifications</p>
            <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold text-ink-900 dark:text-white">
              Trusted. Certified. Compliant.
            </h2>
            <p className="mt-4 text-xl text-ink-600 dark:text-ink-50">
              ILS operates under internationally recognized quality and compliance standards,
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
                  <p className="text-base font-semibold text-ink-900 dark:text-white">{c.title}</p>
                  <p className="mt-1 text-lg text-ink-600 dark:text-ink-50">{c.desc}</p>
                </motion.div>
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
            <span className="font-serif text-6xl leading-none text-white/40">&ldquo;</span>
            <h2 className="mt-2 font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-snug">
              Complete Logistics. Endless Efficiency.
            </h2>
            <p className="mt-4 text-xl text-brand-100">
              One company, two countries, endless possibilities. ILS Shipping Services LLC FZ
              enhances vessel turnaround, operational efficiency and service excellence across
              Oman and the UAE, with a 24/7 customer-focused approach on every port call.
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
