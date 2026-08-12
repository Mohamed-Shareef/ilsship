import ServicePageTemplate from '../../components/ServicePageTemplate.jsx'
import { subServices } from '../../data/subServices.js'

const items = subServices
  .filter((s) => s.parent === 'ship-agency-logistics')
  .map((s) => ({ title: s.title, desc: s.summary, slug: s.slug }))

export default function ShipAgencyLogistics() {
  return (
    <ServicePageTemplate
      title="Ship Agency & Logistics"
      heroVideo="/videos/ship-agency-hero.mp4"
      parentSlug="ship-agency-logistics"
      intro="We provide comprehensive ship agency and logistics support at every port of call, coordinating vessel formalities, cargo movement and crew logistics so operations run without delay."
      items={items}
      otherServices={[{ to: '/services/operational-workflow', label: 'Operational Workflow' }]}
    />
  )
}
