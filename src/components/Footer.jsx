import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from './Reveal.jsx'
import Logo from './Logo.jsx'

const linkHover = { x: 4, color: 'rgb(194 43 32)' }
const linkTransition = { type: 'spring', stiffness: 400, damping: 20 }

function FooterLink({ to, children, className = '' }) {
  return (
    <motion.span whileHover={linkHover} transition={linkTransition} className="inline-block">
      <Link to={to} className={className}>{children}</Link>
    </motion.span>
  )
}

export default function Footer() {
  return (
    <footer className="bg-white text-ink-800 transition-colors duration-300 dark:bg-ink-950 dark:text-ink-100">
      <Stagger className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-ink-100 px-6 py-16 md:grid-cols-4 dark:border-ink-800">
        <StaggerItem>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
            ILS Shipping Services LLC FZ brings the expertise of ILS — a maritime
            logistics and ship agency group established in 2018 in Salalah,
            Sultanate of Oman — to the United Arab Emirates, delivering
            reliable, compliant port services with a 24/7 customer-focused
            approach.
          </p>
        </StaggerItem>

        <StaggerItem>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-ink-900 dark:text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-ink-500 dark:text-ink-400">
            <li><FooterLink to="/">Home</FooterLink></li>
            <li><FooterLink to="/company/team">Our Team</FooterLink></li>
            <li><FooterLink to="/company/careers">Careers</FooterLink></li>
            <li><FooterLink to="/services/ship-agency-services">Ship Agency Services</FooterLink></li>
            <li><FooterLink to="/services/cargo-logistics">Cargo Logistics</FooterLink></li>
            <li><FooterLink to="/services/marine-technical-services">Marine Technical Services</FooterLink></li>
            <li><FooterLink to="/services/marine-support-services">Marine Support Services</FooterLink></li>
            <li><FooterLink to="/contact">Contact Us</FooterLink></li>
          </ul>
        </StaggerItem>

        <StaggerItem>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-ink-900 dark:text-white">Our Offices</h4>
          <ul className="space-y-1 text-sm text-ink-500 dark:text-ink-400">
            <li className="font-medium text-ink-700 dark:text-ink-200">Oman</li>
            <li>Salalah · Duqm · Muscat</li>
            <li className="pt-2 font-medium text-ink-700 dark:text-ink-200">United Arab Emirates</li>
            <li>Fujairah · Khorfakan · Ras Al Khaimah</li>
            <li className="pt-1 text-brand-600">+971 54 546 0299</li>
          </ul>
        </StaggerItem>

        <StaggerItem>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-ink-900 dark:text-white">Get in Touch</h4>
          <ul className="space-y-1 text-sm text-ink-500 dark:text-ink-400">
            <li>info@ilsuae.com</li>
            <li>24/7 Operations Desk</li>
            <li className="pt-1"><FooterLink to="/contact" className="text-brand-600">Contact Us →</FooterLink></li>
          </ul>
        </StaggerItem>
      </Stagger>

      <div className="bg-brand-600 py-4 text-center text-xs text-white">
        © {new Date().getFullYear()} ILS Shipping Services LLC FZ. All rights reserved.
      </div>
    </footer>
  )
}
