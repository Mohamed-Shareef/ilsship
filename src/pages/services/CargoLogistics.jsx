import ServicePageTemplate from '../../components/ServicePageTemplate.jsx'
import DryCargoSection from '../../components/DryCargoSection.jsx'
import { subServices } from '../../data/subServices.js'

const items = subServices
  .filter((s) => s.parent === 'cargo-logistics')
  .map((s) => ({ title: s.title, desc: s.summary, slug: s.slug }))

export default function CargoLogistics() {
  return (
    <ServicePageTemplate
      title="Cargo Logistics"
      parentSlug="cargo-logistics"
      intro="Coordinating cargo handling, clearance and onward movement door to door, from stevedoring at the berth through to warehousing and inland delivery."
      items={items}
      otherServices={[
        { to: '/services/ship-agency-services', label: 'Ship Agency Services' },
        { to: '/services/marine-technical-services', label: 'Marine Technical Services' },
        { to: '/services/marine-support-services', label: 'Marine Support Services' },
      ]}
    >
      <DryCargoSection compact />
    </ServicePageTemplate>
  )
}
