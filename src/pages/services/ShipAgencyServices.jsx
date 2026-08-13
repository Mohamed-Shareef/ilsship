import ServicePageTemplate from '../../components/ServicePageTemplate.jsx'
import { subServices } from '../../data/subServices.js'

const items = subServices
  .filter((s) => s.parent === 'ship-agency-services')
  .map((s) => ({ title: s.title, desc: s.summary, slug: s.slug }))

export default function ShipAgencyServices() {
  return (
    <ServicePageTemplate
      title="Ship Agency Services"
      heroVideo="/videos/ship-agency-hero.mp4"
      parentSlug="ship-agency-services"
      intro="Full port agency representation at every port of call, coordinating vessel formalities, documentation and crew logistics so operations run without delay."
      items={items}
      otherServices={[
        { to: '/services/cargo-logistics', label: 'Cargo Logistics' },
        { to: '/services/marine-technical-services', label: 'Marine Technical Services' },
        { to: '/services/marine-support-services', label: 'Marine Support Services' },
      ]}
    />
  )
}
