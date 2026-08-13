import ServicePageTemplate from '../../components/ServicePageTemplate.jsx'
import { subServices } from '../../data/subServices.js'

const items = subServices
  .filter((s) => s.parent === 'marine-support-services')
  .map((s) => ({ title: s.title, desc: s.summary, slug: s.slug }))

export default function MarineSupportServices() {
  return (
    <ServicePageTemplate
      title="Marine Support Services"
      subtitle="Onboard & Port-Side Support"
      heroVideo="/videos/operational-workflow-hero.mp4"
      parentSlug="marine-support-services"
      intro="Keeping vessels supplied, maintained and compliant, coordinating everything a ship needs between arrival and departure — bunkers, provisions, spares and crew welfare."
      items={items}
      otherServices={[
        { to: '/services/ship-agency-services', label: 'Ship Agency Services' },
        { to: '/services/cargo-logistics', label: 'Cargo Logistics' },
        { to: '/services/marine-technical-services', label: 'Marine Technical Services' },
      ]}
    />
  )
}
