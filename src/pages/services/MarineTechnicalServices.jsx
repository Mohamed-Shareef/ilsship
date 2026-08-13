import ServicePageTemplate from '../../components/ServicePageTemplate.jsx'
import { subServices } from '../../data/subServices.js'
import hero_image from "../../assets/marine_technical.mp4"

const items = subServices
  .filter((s) => s.parent === 'marine-technical-services')
  .map((s) => ({ title: s.title, desc: s.summary, slug: s.slug }))

export default function MarineTechnicalServices() {
  return (
    <ServicePageTemplate
      title="Marine Technical Services"
      subtitle="Dry Dock, Cleaning & Repair Coordination"
      heroVideo={hero_image}
      parentSlug="marine-technical-services"
      intro="Coordinating dry dock arrangements, hull and tank cleaning, and vessel repairs so technical work is completed safely and with minimal off-hire time."
      items={items}
      otherServices={[
        { to: '/services/ship-agency-services', label: 'Ship Agency Services' },
        { to: '/services/cargo-logistics', label: 'Cargo Logistics' },
        { to: '/services/marine-support-services', label: 'Marine Support Services' },
      ]}
    />
  )
}
