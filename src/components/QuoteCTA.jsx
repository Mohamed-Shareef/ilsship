import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import Honeypot from './Honeypot.jsx'
import { useFormspree } from '../lib/formspree.js'
import { MotionButton, hoverScale, tapScale, springTransition } from './Motion.jsx'

function WorldDots() {
  // Generic scattered dot-grid motif (not a literal map trace) to echo a globe graphic.
  const dots = []
  for (let row = 0; row < 22; row++) {
    for (let col = 0; col < 34; col++) {
      const seed = Math.sin(row * 12.9898 + col * 78.233) * 43758.5453
      if (seed - Math.floor(seed) > 0.45) continue
      dots.push([col * 8, row * 8])
    }
  }
  return (
    <svg viewBox="0 0 272 176" className="h-full w-full opacity-20">
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="white" />
      ))}
    </svg>
  )
}

export default function QuoteCTA({ heading, subtext, compact = false }) {
  const { status, handleSubmit, sending } = useFormspree()
  const submitted = status === 'sent'

  return (
    <section className="relative overflow-hidden bg-brand-600 py-20 text-white">
      <div className="pointer-events-none absolute left-0 top-1/2 h-[26.25rem] w-[26.25rem] -translate-y-1/2">
        <WorldDots />
      </div>
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2">
        <Reveal direction="right">
          <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold leading-snug ">{heading}</h2>
          <p className="mt-4 max-w-md text-brand-100">{subtext}</p>
        </Reveal>

        <Reveal direction="left">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={springTransition}
                className="rounded-xl bg-white/10 p-8 text-center backdrop-blur"
              >
                <p className="text-lg font-semibold text-white">Thank you!</p>
                <p className="mt-2 text-brand-100">We've received your request and will be in touch shortly.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <input type="hidden" name="_subject" value="New quote request: ILS Shipping website (service page)" />
                <input type="hidden" name="form_type" value="Service page quote request" />
                <Honeypot />
                <input required disabled={sending} maxLength={200} name="name" placeholder="Name*" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
                <input required disabled={sending} maxLength={200} name="mobile" placeholder="Mobile*" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
                <input disabled={sending} maxLength={320} name="email" type="email" placeholder="Email" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
                <textarea rows={compact ? 3 : 4} disabled={sending} maxLength={3000} name="message" placeholder="Message" className="w-full rounded-md border border-white/30 bg-white/95 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400" />
                <MotionButton
                  type="submit"
                  whileHover={hoverScale}
                  whileTap={tapScale}
                  transition={springTransition}
                  disabled={sending}
                  className="w-full rounded-md bg-white py-3 text-sm font-semibold text-brand-700 disabled:opacity-60"
                >
                  {sending ? 'Sending...' : 'Send'}
                </MotionButton>
                {status === 'error' && (
                  <p role="alert" className="text-sm font-medium text-red-200">
                    Sorry, we couldn't send your message. Please try again or email us directly.
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
