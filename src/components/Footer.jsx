import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal, { Stagger, StaggerItem } from './Reveal.jsx'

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
    <footer className="bg-white text-ink-800">
      <Stagger className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-ink-100 px-6 py-16 md:grid-cols-4">
        <StaggerItem>
          <h3 className="font-display text-xl font-extrabold text-ink-900">
            ILS<span className="text-brand-600">Shipping</span>
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-ink-500">
            ILS Shipping Services LLC FZ — a UAE-based maritime logistics and
            ship agency company delivering reliable, compliant port services
            with a 24/7 customer-focused approach.
          </p>
        </StaggerItem>

        <StaggerItem>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-ink-900">Quick Links</h4>
          <ul className="space-y-2 text-sm text-ink-500">
            <li><FooterLink to="/">Home</FooterLink></li>
            <li><FooterLink to="/company/team">Our Team</FooterLink></li>
            <li><FooterLink to="/company/careers">Careers</FooterLink></li>
            <li><FooterLink to="/services/ship-agency-logistics">Ship Agency & Logistics</FooterLink></li>
            <li><FooterLink to="/services/operational-workflow">Operational Workflow</FooterLink></li>
            <li><FooterLink to="/contact">Contact Us</FooterLink></li>
          </ul>
        </StaggerItem>

        <StaggerItem>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-ink-900">UAE Office</h4>
          <ul className="space-y-1 text-sm text-ink-500">
            <li className="font-medium text-ink-700">ILS Shipping Services LLC FZ</li>
            <li>Meydan Grandstand, 6th Floor</li>
            <li>Meydan Road, Nad Al Sheba</li>
            <li>Dubai, United Arab Emirates</li>
            <li className="pt-1 text-brand-600">+971 58 260 5383</li>
          </ul>
        </StaggerItem>

        <StaggerItem>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-ink-900">Get in Touch</h4>
          <ul className="space-y-1 text-sm text-ink-500">
            <li>ilsshipping11@gmail.com</li>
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
