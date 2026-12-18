import { Link } from 'react-router-dom'
import Reveal, { Stagger, StaggerItem } from './Reveal.jsx'
import Logo from './Logo.jsx'

function FooterLink({ to, children, className = '' }) {
  return (
    <Link
      to={to}
      className={`inline-block bg-gradient-to-r from-brand-600 to-brand-600 bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat py-1 transition-[background-size] duration-300 hover:bg-[length:100%_2px] focus-visible:bg-[length:100%_2px] dark:from-brand-400 dark:to-brand-400 ${className}`}
    >
      {children}
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="bg-white text-ink-800 transition-colors duration-300 dark:bg-ink-950 dark:text-ink-100">
      <Stagger className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-t border-ink-100 px-6 py-16 md:grid-cols-4 dark:border-ink-800">
        <StaggerItem>
          <Logo />
          <p className="mt-4 text-xl leading-relaxed text-ink-600 dark:text-ink-50">
            ILS Shipping Services LLC FZ brings the expertise of ILS, a maritime
            logistics and ship agency group established in 2018 in Salalah,
            Sultanate of Oman, to the United Arab Emirates, delivering
            reliable, compliant port services with a 24/7 customer-focused
            approach.
          </p>
        </StaggerItem>

        <StaggerItem>
          <h4 className="mb-4 text-lg font-semibold uppercase tracking-wide text-ink-900 dark:text-white">Quick Links</h4>
          <ul className="space-y-2 text-lg text-ink-600 dark:text-ink-50">
            <li><FooterLink to="/">Home</FooterLink></li>
            <li><FooterLink to="/about">About Us</FooterLink></li>
            <li><FooterLink to="/services/ship-agency-services">Ship Agency Services</FooterLink></li>
            <li><FooterLink to="/services/cargo-logistics">Cargo Logistics</FooterLink></li>
            <li><FooterLink to="/services/marine-technical-services">Marine Technical Services</FooterLink></li>
            <li><FooterLink to="/services/marine-support-services">Marine Support Services</FooterLink></li>
            <li><FooterLink to="/contact">Contact Us</FooterLink></li>
          </ul>
        </StaggerItem>

        <StaggerItem>
          <h4 className="mb-4 text-lg font-semibold uppercase tracking-wide text-ink-900 dark:text-white">Our Offices</h4>
          <ul className="space-y-1 text-lg text-ink-600 dark:text-ink-50">
            <li className="font-medium text-ink-700 dark:text-ink-50">Oman</li>
            <li>Salalah · Duqm · Muscat</li>
            <li className="pt-2 font-medium text-ink-700 dark:text-ink-50">United Arab Emirates</li>
            <li>Fujairah · Khorfakan · Ras Al Khaimah</li>
            <li className="pt-1 text-brand-600">+971 54 546 0299</li>
          </ul>
        </StaggerItem>

        <StaggerItem>
          <h4 className="mb-4 text-lg font-semibold uppercase tracking-wide text-ink-900 dark:text-white">Get in Touch</h4>
          <ul className="space-y-1 text-lg text-ink-600 dark:text-ink-50">
            <li>info@ilsshipping.ae</li>
            <li>24/7 Operations Desk</li>
            <li className="pt-1"><FooterLink to="/contact" className="text-brand-600">Contact Us →</FooterLink></li>
          </ul>
        </StaggerItem>
      </Stagger>

      <div className="bg-navy py-4 text-center text-base text-white">
        © {new Date().getFullYear()} ILS Shipping Services LLC FZ. All rights reserved.
      </div>
    </footer>
  )
}
