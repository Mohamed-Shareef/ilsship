import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal.jsx'
import { MotionButton, hoverScale, tapScale, springTransition } from '../components/Motion.jsx'
import { submitToFormspree } from '../lib/formspree.js'

const info = [
  { label: 'Address', value: 'Meydan Grandstand, 6th Floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E.' },
  { label: 'Email', value: 'ilsshipping11@gmail.com' },
  { label: 'Phone', value: '+971 58 260 5383' },
  { label: 'Hours', value: '24/7 Operations Desk' },
]

const modes = [
  { id: 'enquiry', title: 'Client Enquiry', desc: 'General questions about our ship agency and logistics services.' },
  { id: 'nomination', title: 'Vessel Nomination', desc: 'Nominate ILS Shipping as agent for an upcoming port call.' },
]

const inputClass =
  'w-full rounded-lg border border-ink-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-brand-500 disabled:opacity-60'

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
      className={`relative rounded-2xl border p-6 text-left transition-colors ${
        selected ? 'border-brand-600 bg-brand-50' : 'border-ink-200 bg-white hover:border-brand-300'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display font-semibold text-ink-900">{mode.title}</h3>
        <span
          className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            selected ? 'border-brand-600 bg-brand-600' : 'border-ink-300'
          }`}
        >
          {selected && (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <path d="M2 6.5 4.8 9 10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </div>
      <p className="mt-2 text-sm text-ink-500">{mode.desc}</p>
    </motion.button>
  )
}

function ClientEnquiryForm({ onSubmit, sending }) {
  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <input type="hidden" name="_subject" value="New client enquiry — ILS Shipping website" />
      <input type="hidden" name="form_type" value="Client Enquiry" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">Name</label>
          <input required disabled={sending} name="name" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">Email</label>
          <input required disabled={sending} name="email" type="email" className={inputClass} />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink-700">Subject</label>
        <input disabled={sending} name="subject" type="text" className={inputClass} />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink-700">Message</label>
        <textarea required disabled={sending} name="message" rows={5} className={inputClass} />
      </div>
      <SubmitButton sending={sending}>Send Message</SubmitButton>
    </form>
  )
}

function VesselNominationForm({ onSubmit, sending }) {
  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <input type="hidden" name="_subject" value="New vessel nomination — ILS Shipping website" />
      <input type="hidden" name="form_type" value="Vessel Nomination" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">Vessel Name</label>
          <input required disabled={sending} name="vessel_name" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">IMO Number</label>
          <input disabled={sending} name="imo_number" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">Port of Call</label>
          <input required disabled={sending} name="port_of_call" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">ETA</label>
          <input disabled={sending} name="eta" type="date" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">Owner / Charterer</label>
          <input disabled={sending} name="owner_charterer" type="text" className={inputClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700">Contact Email</label>
          <input required disabled={sending} name="email" type="email" className={inputClass} />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink-700">Cargo & Additional Details</label>
        <textarea disabled={sending} name="cargo_details" rows={4} className={inputClass} />
      </div>
      <SubmitButton sending={sending}>Submit Nomination</SubmitButton>
    </form>
  )
}

export default function Contact() {
  const [mode, setMode] = useState('enquiry')
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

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

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <Reveal direction="right">
            <h2 className="font-display text-2xl font-bold text-ink-900">How can we help?</h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {modes.map((m) => (
                <RoleCard key={m.id} mode={m} selected={mode === m.id} onSelect={(id) => { setMode(id); setStatus('idle') }} />
              ))}
            </div>

            {status === 'sent' ? (
              <div className="mt-8 rounded-2xl bg-brand-50 p-8 text-center">
                <p className="text-lg font-semibold text-ink-900">Thank you!</p>
                <p className="mt-2 text-ink-600">
                  {mode === 'enquiry'
                    ? 'Your message has been received. Our team will be in touch shortly.'
                    : 'Your vessel nomination has been received. Our operations desk will confirm shortly.'}
                </p>
              </div>
            ) : (
              <>
                {status === 'error' && (
                  <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    Something went wrong sending your message. Please try again, or email us directly at{' '}
                    <a href="mailto:ilsshipping11@gmail.com" className="font-semibold underline">ilsshipping11@gmail.com</a>.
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
            <img
              src="/images/vessel-topdown.jpg"
              alt="Container vessel at sea"
              className="h-64 w-full rounded-2xl object-cover shadow-lg md:h-72"
            />
            <Stagger className="mt-8 space-y-5">
              {info.map((i) => (
                <StaggerItem key={i.label} direction="left" className="flex items-start gap-4 border-b border-ink-100 pb-4">
                  <span className="w-24 flex-shrink-0 text-sm font-semibold uppercase tracking-wide text-ink-400">
                    {i.label}
                  </span>
                  <span className="text-sm text-ink-700">{i.value}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
