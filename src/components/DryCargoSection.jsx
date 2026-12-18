import Reveal from './Reveal.jsx'
import CurvedGallery from './CurvedGallery.jsx'
import { MotionLink, hoverScale, tapScale, springTransition } from './Motion.jsx'
import dryCargo from '../data/dryCargo.js'

export default function DryCargoSection({ compact = false, className = '' }) {
  return (
    <section className={`overflow-hidden bg-ink-50 py-20 transition-colors duration-300 dark:bg-ink-900 ${className}`}>
      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <p className="mb-3 text-[16px] sm:text-[17px] lg:text-[18px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">What We Carry</p>
        <h2 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-bold text-ink-900 dark:text-white">Dry Bulk Cargoes We Handle</h2>
        <p className="mt-4 text-xl text-ink-600 dark:text-ink-50">
          From iron ore and coal to grains and fertilizers, we coordinate handling for the full range of dry bulk cargoes.
        </p>
      </Reveal>

      <Reveal className="mt-10">
        <CurvedGallery items={dryCargo} />
      </Reveal>

      <div className="mt-10 text-center">
        <MotionLink
          to="/contact"
          whileHover={hoverScale}
          whileTap={tapScale}
          transition={springTransition}
          className="inline-block rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white"
        >
          Enquire about your cargo
        </MotionLink>
      </div>
    </section>
  )
}
