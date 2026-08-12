import ServicePageTemplate from '../../components/ServicePageTemplate.jsx'
import { subServices } from '../../data/subServices.js'

const items = subServices
  .filter((s) => s.parent === 'operational-workflow')
  .map((s) => ({ title: s.title, desc: s.summary, slug: s.slug }))

export default function OperationalWorkflow() {
  return (
    <ServicePageTemplate
      title="Operational Workflow"
      subtitle="Onboard & Port-Side Support"
      heroVideo="/videos/operational-workflow-hero.mp4"
      parentSlug="operational-workflow"
      intro="Our onboard and port-side support keeps vessels supplied, maintained and compliant, coordinating everything a ship needs between arrival and departure."
      items={items}
      otherServices={[{ to: '/services/ship-agency-logistics', label: 'Ship Agency & Logistics' }]}
    />
  )
}
