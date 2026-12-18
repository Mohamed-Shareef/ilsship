import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MotionLink, hoverScale, tapScale, springTransition } from './Motion.jsx'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const servicesLinks = [
  {
    to: '/services/ship-agency-services',
    label: 'Ship Agency Services',
    desc: 'Port calls, husbandry, clearance and crew change.',
    icon: 'M12 2v4M12 6a2 2 0 1 0 0 .01M5 12H2a10 10 0 0 0 20 0h-3M12 8v14',
  },
  {
    to: '/services/cargo-logistics',
    label: 'Cargo Logistics',
    desc: 'Handling, warehousing and inland delivery.',
    icon: 'M3 7l9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7M12 11v10',
  },
  {
    to: '/services/marine-technical-services',
    label: 'Marine Technical Services',
    desc: 'Dry dock, hull cleaning and repairs.',
    icon: 'M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-2.3-.7-.7-2.3 2.4-2.4Z',
  },
  {
    to: '/services/marine-support-services',
    label: 'Marine Support Services',
    desc: 'Bunkers, water, provisions and spares.',
    icon: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z',
  },
]

const items = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'services', label: 'Services', menu: true },
  { key: 'about', label: 'About Us', to: '/about' },
  { key: 'contact', label: 'Contact Us', to: '/contact' },
]

const activeKeyFor = (p) =>
  p === '/' ? 'home' : p.startsWith('/services') ? 'services' : p.startsWith('/about') ? 'about' : p.startsWith('/contact') ? 'contact' : null

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hovered, setHovered] = useState(null)
  const [bar, setBar] = useState({ left: 0, width: 0 })
  const { pathname } = useLocation()
  const headerRef = useRef(null)
  const navRef = useRef(null)
  const itemRefs = useRef({})
  const closeTimer = useRef(null)
  const [height, setHeight] = useState(0)
  const isHome = pathname === '/'
  // On the home page the bar floats over the hero video until the page is scrolled.
  const overlay = isHome && !scrolled && !mobileOpen
  const activeKey = activeKeyFor(pathname)
  const target = hovered || activeKey

  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setHeight(e.target.getBoundingClientRect().height))
    ro.observe(headerRef.current)
    return () => ro.disconnect()
  }, [])

  useLayoutEffect(() => {
    const measure = () => {
      const el = itemRefs.current[target]
      const nav = navRef.current
      if (!el || !nav) return setBar((b) => (b.width ? { ...b, width: 0 } : b))
      const a = el.getBoundingClientRect()
      const n = nav.getBoundingClientRect()
      setBar({ left: a.left - n.left, width: a.width })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [target, overlay])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setMobileOpen(false)
  }, [pathname])

  const openMenu = () => {
    clearTimeout(closeTimer.current)
    setMenuOpen(true)
  }
  const closeMenu = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setMenuOpen(false), 150)
  }

  const linkColor = overlay
    ? 'text-white hover:text-white'
    : 'text-ink-800 hover:text-brand-600 dark:text-ink-100 dark:hover:text-brand-400'
  const linkBase = `relative py-2 text-[17px] font-medium transition-colors ${linkColor}`

  return (
    <motion.header
      ref={headerRef}
      style={{ marginBottom: isHome ? -height : 0 }}
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`sticky top-0 z-50 transition-colors duration-300 ${overlay ? 'bg-transparent' : 'bg-white dark:bg-ink-950'} ${scrolled ? 'shadow-md dark:shadow-black/40' : ''}`}
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/">
          <Logo light={overlay} />
        </Link>

        <nav
          ref={navRef}
          className="relative hidden items-center gap-8 whitespace-nowrap lg:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {items.map((it) =>
            it.menu ? (
              <div
                key={it.key}
                ref={(el) => (itemRefs.current[it.key] = el)}
                onMouseEnter={() => {
                  setHovered(it.key)
                  openMenu()
                }}
                onMouseLeave={closeMenu}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={menuOpen}
                  onFocus={openMenu}
                  onKeyDown={(e) => e.key === 'Escape' && setMenuOpen(false)}
                  className={`${linkBase} flex items-center gap-1`}
                >
                  {it.label}
                  <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`}>
                    <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  </svg>
                </button>
              </div>
            ) : (
              <Link
                key={it.key}
                to={it.to}
                ref={(el) => (itemRefs.current[it.key] = el)}
                onMouseEnter={() => {
                  setHovered(it.key)
                  setMenuOpen(false)
                }}
                className={`${linkBase} ${activeKey === it.key && !overlay ? 'text-brand-600 dark:text-brand-400' : ''}`}
              >
                {it.label}
              </Link>
            ),
          )}

          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ left: bar.left, width: bar.width, opacity: bar.width ? 1 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 40 }}
            className={`pointer-events-none absolute -bottom-0.5 h-0.5 rounded-full ${overlay ? 'bg-white' : 'bg-brand-600 dark:bg-brand-400'}`}
          />

        </nav>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, x: '-50%' }}
                animate={{ opacity: 1, y: 0, x: '-50%' }}
                exit={{ opacity: 0, y: -8, x: '-50%' }}
                transition={{ duration: 0.18 }}
                onMouseEnter={openMenu}
                onMouseLeave={closeMenu}
                className="absolute left-1/2 top-full z-10 w-[min(36rem,calc(100vw-2rem))] pt-1"
              >
                <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-white p-3 text-ink-900 shadow-2xl ring-1 ring-black/5 dark:bg-ink-900 dark:text-white dark:ring-white/10">
                  {servicesLinks.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setMenuOpen(false)}
                      className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-brand-50 dark:hover:bg-white/5"
                    >
                      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-600 text-white">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d={l.icon} />
                        </svg>
                      </span>
                      <span>
                        <span className="block text-[18px] font-semibold group-hover:text-brand-600 dark:group-hover:text-brand-400">{l.label}</span>
                        <span className="mt-0.5 block text-[15px] leading-snug text-ink-600 dark:text-ink-50">{l.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        <div className="hidden items-center gap-4 lg:flex">
          <ThemeToggle className={overlay ? '!border-white/60 !text-white hover:!bg-white/10' : ''} />
          <MotionLink
            to="/contact"
            whileHover={hoverScale}
            whileTap={tapScale}
            transition={springTransition}
            className={`inline-block whitespace-nowrap rounded-full px-5 py-2 text-[16px] font-semibold transition-colors ${overlay ? 'border border-white/80 text-white hover:bg-white hover:text-brand-700' : 'bg-brand-600 text-white'}`}
          >
            Get a Quote
          </MotionLink>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle className={overlay ? '!border-white/60 !text-white' : ''} />
          <button
            className={overlay ? 'text-white' : 'text-ink-900 dark:text-white'}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-ink-100 bg-white lg:hidden dark:border-ink-800 dark:bg-ink-950"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              <Link to="/" onClick={() => setMobileOpen(false)} className="py-2 text-[18px] text-ink-900 dark:text-white">
                Home
              </Link>
              <span className="mt-2 text-[15px] font-semibold uppercase text-ink-600 dark:text-ink-50">Services</span>
              {servicesLinks.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="py-2 text-[18px] pl-2 text-ink-800 dark:text-ink-100">
                  {l.label}
                </Link>
              ))}
              <Link to="/about" onClick={() => setMobileOpen(false)} className="py-2 text-[18px] text-ink-900 dark:text-white">
                About Us
              </Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="py-2 text-[18px] text-ink-900 dark:text-white">
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
