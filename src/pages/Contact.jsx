import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal.jsx'
import { MotionButton, hoverScale, tapScale, springTransition } from '../components/Motion.jsx'
import Honeypot from '../components/Honeypot.jsx'
import { submitToFormspree } from '../lib/formspree.js'
import { useParallaxY } from '../components/useParallax.js'

const info = [
  { label: 'Email', value: 'info@ilsshipping.ae · shafeer@ilsshipping.ae' },
  { label: 'Phone', value: '+971 54 546 0299' },
  { label: 'Hours', value: '24/7 Operations Desk' },
]

const officeGroups = [
  {
    region: 'Oman Offices',
    offices: [
      { city: 'Salalah', address: '#710, 7th Floor, 23rd July Main St., Albaz Commercial Centre' },
      { city: 'Duqm', address: '#2 Ground Floor, Main St., Next to Ministry of Housing' },
      { city: 'Muscat', address: 'No. 303, Beach One, Way 2601, Qurum, Muscat' },
    ],
  },
  {
    region: 'UAE Offices',
    offices: [
      { city: 'Fujairah', address: 'Port Area, Fujairah, United Arab Emirates' },
      { city: 'Khorfakan', address: 'Khorfakan Container Terminal, Sharjah, UAE' },
      { city: 'Ras Al Khaimah', address: 'Mina Saqr (Saqr Port), Ras Al Khaimah, UAE' },
    ],
  },
]

const modes = [
  { id: 'enquiry', title: 'Client Enquiry', desc: 'General questions about our ship agency and logistics services.' },
  { id: 'nomination', title: 'Vessel Nomination', desc: 'Nominate ILS Shipping as agent for an upcoming port call.' },
]

const inputClass =
  'w-full rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-900 outline-none transition-colors focus:border-brand-500 disabled:opacity-60 dark:border-ink-700 dark:bg-ink-900 dark:text-white'

function SubmitButton({ children, sending }) {
  return (
    <MotionButton
      type="submit"
      disabled={sending}
      whileHover={sending ? {} : hoverScale}
      whileTap={sending ? {} : tapScale}
      transition={springTransition}
      className="rounded-full bg-brand-600 px-8 py-3 text-sm font-semibold text-white disabled:opacity-60"
    >
      {sending ? 'Sending…' : children}
    </MotionButton>
  )
}

function RoleCard({ mode, selected, onSelect }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(mode.id)}
      whileHover={{ y: -2 }}
      whileTap={tapScale}
      transition={springTransition}
      className={`relative rounded-2xl border p-6 text-left shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md transition-colors ${
        selected
          ? 'border-brand-500 bg-brand-50/80 dark:bg-brand-950/40'
          : 'border-white/60 bg-white/70 hover:border-brand-300 hover:bg-white/90 dark:border-white/10 dark:bg-ink-900/60 dark:hover:border-brand-500 dark:hover:bg-ink-900/80'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">{mode.title}</h3>
        <span
          className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            selected ? 'border-brand-600 bg-brand-600' : 'border-ink-300 dark:border-ink-600'
          }`}
        >
          {selected && (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <path d="M2 6.5 4.8 9 10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </div>
      <p className="mt-2 text-lg text-ink-600 dark:text-ink-50">{mode.desc}</p>
    </motion.button>
  )
}

function ClientEnquiryForm({ onSubmit, sending }) {
  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <input type="hidden" name="_subject" value="New client enquiry: ILS Shipping website" />
      <input type="hidden" name="form_type" value="Client Enquiry" />
      <Honeypot />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">Name</label>
          <input required disabled={sending} maxLength={200} name="name" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">Email</label>
          <input required disabled={sending} maxLength={320} name="email" type="email" className={inputClass} />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">Subject</label>
        <input disabled={sending} maxLength={200} name="subject" type="text" className={inputClass} />
      </div>
      <div>
        <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">Message</label>
        <textarea required disabled={sending} maxLength={3000} name="message" rows={5} className={inputClass} />
      </div>
      <SubmitButton sending={sending}>Send Message</SubmitButton>
    </form>
  )
}

function VesselNominationForm({ onSubmit, sending }) {
  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <input type="hidden" name="_subject" value="New vessel nomination: ILS Shipping website" />
      <input type="hidden" name="form_type" value="Vessel Nomination" />
      <Honeypot />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">Vessel Name</label>
          <input required disabled={sending} maxLength={200} name="vessel_name" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">IMO Number</label>
          <input disabled={sending} maxLength={200} name="imo_number" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">Port of Call</label>
          <input required disabled={sending} maxLength={200} name="port_of_call" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">ETA</label>
          <input disabled={sending} name="eta" type="date" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">Owner / Charterer</label>
          <input disabled={sending} maxLength={200} name="owner_charterer" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">Contact Email</label>
          <input required disabled={sending} maxLength={320} name="email" type="email" className={inputClass} />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-base font-medium text-ink-700 dark:text-ink-50">Cargo & Additional Details</label>
        <textarea disabled={sending} maxLength={3000} name="cargo_details" rows={4} className={inputClass} />
      </div>
      <SubmitButton sending={sending}>Submit Nomination</SubmitButton>
    </form>
  )
}

export default function Contact() {
  const [mode, setMode] = useState('enquiry')
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const imgRef = useRef(null)
  const imgY = useParallaxY(imgRef, 24)

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      await submitToFormspree(e.target)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="Talk to our team about ship agency, logistics or onboard operational support."
      />

      <section className="relative overflow-hidden bg-white px-6 py-24 transition-colors duration-300 dark:bg-ink-950">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-900/20" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 md:grid-cols-2">
          <Reveal direction="right">
            <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white">How can we help?</h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {modes.map((m) => (
                <RoleCard key={m.id} mode={m} selected={mode === m.id} onSelect={(id) => { setMode(id); setStatus('idle') }} />
              ))}
            </div>

            {status === 'sent' ? (
              <div className="mt-8 rounded-2xl border border-white/60 bg-white/70 p-8 text-center shadow-[0_8px_30px_-12px_rgba(15,27,46,0.15)] backdrop-blur-md dark:border-white/10 dark:bg-ink-900/60">
                <p className="text-lg font-semibold text-ink-900 dark:text-white">Thank you!</p>
                <p className="mt-2 text-ink-600 dark:text-ink-50">
                  {mode === 'enquiry'
                    ? 'Your message has been received. Our team will be in touch shortly.'
                    : 'Your vessel nomination has been received. Our operations desk will confirm shortly.'}
                </p>
              </div>
            ) : (
              <>
                {status === 'error' && (
                  <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
                    Something went wrong sending your message. Please try again, or email us directly at{' '}
                    <a href="mailto:info@ilsshipping.ae" className="font-semibold underline">info@ilsshipping.ae</a>.
                  </div>
                )}
                {mode === 'enquiry' ? (
                  <ClientEnquiryForm onSubmit={handleSubmit} sending={status === 'sending'} />
                ) : (
                  <VesselNominationForm onSubmit={handleSubmit} sending={status === 'sending'} />
                )}
              </>
            )}
          </Reveal>

          <Reveal direction="left">
            <div ref={imgRef} className="h-64 overflow-hidden rounded-2xl shadow-lg md:h-72">
              <motion.img
                style={{ y: imgY }}
                src="/images/vessel-topdown.jpg"
                alt="Container vessel at sea"
                className="h-full w-full scale-110 object-cover"
              />
            </div>
            <Stagger className="mt-8 space-y-5">
              {info.map((i) => (
                <StaggerItem key={i.label} direction="left" className="flex items-start gap-4 border-b border-ink-100 pb-4 dark:border-ink-800">
                  <span className="w-24 flex-shrink-0 text-sm font-semibold uppercase tracking-wide text-ink-600 dark:text-ink-50">
                    {i.label}
                  </span>
                  <span className="text-lg text-ink-700 dark:text-ink-50">{i.value}</span>
                </StaggerItem>
              ))}
            </Stagger>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {officeGroups.map((g) => (
                <div key={g.region}>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">{g.region}</h3>
                  <Stagger className="space-y-4">
                    {g.offices.map((o) => (
                      <StaggerItem key={o.city} direction="left">
                        <p className="text-base font-semibold text-ink-900 dark:text-white">{o.city}</p>
                        <p className="text-lg text-ink-600 dark:text-ink-50">{o.address}</p>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
