import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MotionLink, hoverScale, tapScale, springTransition } from './Motion.jsx'

const servicesLinks = [
  { to: '/services/ship-agency-logistics', label: 'Ship Agency & Logistics' },
  { to: '/services/operational-workflow', label: 'Operational Workflow' },
]

const companyLinks = [
  { to: '/company/team', label: 'Our Team' },
  { to: '/company/careers', label: 'Careers' },
]

function Dropdown({ label, links }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1 py-2 text-sm font-medium text-ink-800 transition-colors hover:text-brand-600">
        {label}
        <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 top-full min-w-[220px] rounded-xl border border-ink-100 bg-white py-2 shadow-xl"
          >
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className="block px-4 py-2 text-sm text-ink-800 hover:bg-brand-50 hover:text-brand-600"
              >
                {l.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const navLinkClass = ({ isActive }) =>
  `relative py-2 text-sm font-medium transition-colors hover:text-brand-600 ${
    isActive ? 'text-brand-600' : 'text-ink-800'
  }`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-2xl font-extrabold text-ink-900">
          ILS<span className="text-brand-600">Shipping</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <Dropdown label="Company" links={companyLinks} />
          <Dropdown label="Our Services" links={servicesLinks} />
          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        <MotionLink
          to="/contact"
          whileHover={hoverScale}
          whileTap={tapScale}
          transition={springTransition}
          className="hidden rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white md:inline-block"
        >
          Get a Quote
        </MotionLink>

        <button
          className="text-ink-900 md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-ink-100 bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              <Link to="/" onClick={() => setMobileOpen(false)} className="py-2 text-ink-900">
                Home
              </Link>
              <span className="mt-2 text-xs font-semibold uppercase text-ink-400">Company</span>
              {companyLinks.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="py-2 pl-2 text-ink-800">
                  {l.label}
                </Link>
              ))}
              <span className="mt-2 text-xs font-semibold uppercase text-ink-400">Our Services</span>
              {servicesLinks.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="py-2 pl-2 text-ink-800">
                  {l.label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="py-2 text-ink-900">
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
