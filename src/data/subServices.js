export const subServices = [
  // Ship Agency & Logistics
  {
    slug: 'ship-agency-services',
    parent: 'ship-agency-logistics',
    parentLabel: 'Ship Agency & Logistics',
    title: 'Ship Agency Services',
    summary: 'Full port agency representation handling vessel clearance, documentation and liaison with port authorities.',
    points: [
      'Single point of contact for owners, operators and charterers at every UAE port of call',
      'Vessel clearance coordination with port authorities, coast guard and customs',
      'Pre-arrival, arrival and departure formalities handled end to end',
      'Real-time updates on berth availability, ETA changes and port congestion',
    ],
  },
  {
    slug: 'vessel-husbanding',
    parent: 'ship-agency-logistics',
    parentLabel: 'Ship Agency & Logistics',
    title: 'Vessel Husbanding',
    summary: "Attending to the vessel's needs in port, from crew requirements to owner instructions.",
    points: [
      'Coordination of ship chandelling, stores and provisions delivery',
      'Handling owner and master instructions during the port call',
      'Arranging technical superintendent and surveyor attendance',
      'Managing port disbursement accounts and cost control',
    ],
  },
  {
    slug: 'port-customs-clearance',
    parent: 'ship-agency-logistics',
    parentLabel: 'Ship Agency & Logistics',
    title: 'Port & Customs Clearance',
    summary: 'Managing customs formalities and port entry/exit procedures for smooth, compliant calls.',
    points: [
      'Preparation and submission of customs declarations and manifests',
      'Coordination with UAE customs and port authorities on entry/exit permits',
      'Handling of temporary import/export documentation for cargo and stores',
      'Compliance checks against UAE maritime and customs regulations',
    ],
  },
  {
    slug: 'cargo-handling-freight-forwarding',
    parent: 'ship-agency-logistics',
    parentLabel: 'Ship Agency & Logistics',
    title: 'Cargo Handling & Freight Forwarding',
    summary: 'Coordinating loading, discharge and onward freight movement door to door.',
    points: [
      'Stevedoring and terminal coordination for loading and discharge operations',
      'Freight forwarding arrangements for onward road, sea or air movement',
      'Cargo documentation, bills of lading and delivery order processing',
      'Coordination with terminal operators to minimize cargo dwell time',
    ],
  },
  {
    slug: 'warehousing-inland-transportation',
    parent: 'ship-agency-logistics',
    parentLabel: 'Ship Agency & Logistics',
    title: 'Warehousing & Inland Transportation',
    summary: 'Secure storage and inland haulage connecting the port to final destination.',
    points: [
      'Short and long-term warehousing arrangements near UAE ports',
      'Inland trucking and haulage coordination to final destination',
      'Cargo tracking from discharge through to delivery',
      'Support for bonded and free-zone storage requirements',
    ],
  },
  {
    slug: 'crew-change-immigration-support',
    parent: 'ship-agency-logistics',
    parentLabel: 'Ship Agency & Logistics',
    title: 'Crew Change & Immigration Support',
    summary: 'Arranging crew changes, visas and immigration clearance with minimal vessel downtime.',
    points: [
      'Crew sign-on/sign-off coordination with immigration and port health authorities',
      'Visa processing and documentation support for joining and departing crew',
      'Transport and accommodation arrangements around crew changes',
      'Coordination with manning agents and airlines to minimize delay',
    ],
  },
  // Operational Workflow
  {
    slug: 'bunkering-coordination',
    parent: 'operational-workflow',
    parentLabel: 'Operational Workflow',
    title: 'Bunkering Coordination',
    summary: 'Scheduling and supervising fuel supply to meet voyage requirements and quality standards.',
    points: [
      'Bunker supplier coordination and delivery scheduling around the vessel’s port window',
      'Quantity and quality supervision during bunkering operations',
      'Bunker delivery note verification and documentation',
      'Liaison with owners/charterers on bunker specifications and quantities',
    ],
  },
  {
    slug: 'fresh-water-provisions',
    parent: 'operational-workflow',
    parentLabel: 'Operational Workflow',
    title: 'Fresh Water & Provisions',
    summary: 'Arranging timely delivery of fresh water and provisions for crew and vessel needs.',
    points: [
      'Fresh water supply coordination timed to the vessel’s port call',
      'Provisions ordering and delivery for crew welfare',
      'Supplier vetting for quality and reliability',
      'Delivery confirmation and documentation for owners',
    ],
  },
  {
    slug: 'spare-parts-delivery',
    parent: 'operational-workflow',
    parentLabel: 'Operational Workflow',
    title: 'Spare Parts Delivery',
    summary: 'Sourcing and delivering spare parts to keep vessels operating without delay.',
    points: [
      'Coordination of spare parts clearance through UAE customs',
      'Delivery scheduling aligned with the vessel’s port window',
      'Tracking of shipments from supplier to vessel side',
      'Documentation support for temporary import of spare parts',
    ],
  },
  {
    slug: 'hold-tank-cleaning',
    parent: 'operational-workflow',
    parentLabel: 'Operational Workflow',
    title: 'Hold & Tank Cleaning',
    summary: 'Coordinating hold and tank cleaning services between cargoes.',
    points: [
      'Arranging certified cleaning contractors for holds and tanks',
      'Scheduling to fit within the vessel’s turnaround time',
      'Post-cleaning inspection and certification coordination',
      'Compliance with cargo-specific cleanliness standards',
    ],
  },
  {
    slug: 'vessel-repairs-dry-dock-coordination',
    parent: 'operational-workflow',
    parentLabel: 'Operational Workflow',
    title: 'Vessel Repairs & Dry Dock Coordination',
    summary: 'Managing repair schedules and dry dock arrangements with minimal off-hire time.',
    points: [
      'Coordination with repair yards and dry dock facilities in the UAE',
      'Scheduling of technical superintendents and class surveyors',
      'Managing repair timelines to minimize vessel off-hire',
      'Documentation and reporting for owners throughout the repair period',
    ],
  },
  {
    slug: 'sludge-disposal-medical-travel-visa-assistance',
    parent: 'operational-workflow',
    parentLabel: 'Operational Workflow',
    title: 'Sludge Disposal & Medical/Travel/Visa Assistance',
    summary: 'Arranging sludge disposal alongside medical, travel and visa assistance for crew.',
    points: [
      'Licensed sludge and waste disposal coordination in compliance with MARPOL',
      'Medical assistance arrangements for crew members in port',
      'Travel and visa support for crew joining, departing or requiring shore leave',
      'Documentation for waste disposal receipts and medical records',
    ],
  },
]

export function getSubService(parent, slug) {
  return subServices.find((s) => s.parent === parent && s.slug === slug)
}

export function getSiblingServices(parent, slug) {
  return subServices.filter((s) => s.parent === parent && s.slug !== slug)
}
