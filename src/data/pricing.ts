/**
 * Centralised Services & Rates Data for ZO INTERIOR & CO.
 * Source: ZO INTERIOR.pdf (Authoritative business & pricing document).
 *
 * Update rates, units, or process notes here.
 */

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  rate: string;
  unit: string;
  shortDescription: string;
  fullDescription: string;
  processSteps: string[];
  notes?: string;
}

export interface ConsultationRate {
  title: string;
  rate: string;
  description: string;
}

export interface AdditionalServiceRate {
  id: string;
  name: string;
  rates: {
    label?: string;
    value: string;
  }[];
}

export interface UnconfirmedPricingItem {
  id: string;
  labelInSource: string;
  rateInSource: string;
  requiresConfirmation: true;
  note: string;
}

export const MAIN_SERVICES: ServiceItem[] = [
  {
    id: '2d-drawing',
    code: '01',
    title: '2D Drawing',
    rate: '₹40',
    unit: 'per sq.ft',
    shortDescription:
      'Detailed 2D interior drawings planned around your requirements and space.',
    fullDescription:
      'Comprehensive 2D space planning and technical layout drawings developed through close discussion so every room works naturally for how you live or work.',
    processSteps: [
      'Initial discussion with the client to understand needs, lifestyle, and spatial goals.',
      'Preparation of 2–5 distinct 2D drawing options for review.',
      'Once the final layout is selected, detailed window sizes, elevations, and room partition details are provided.',
    ],
  },
  {
    id: '3d-drawing',
    code: '02',
    title: '3D Drawing',
    rate: '₹35',
    unit: 'per sq.ft',
    shortDescription:
      'Visual representations of your interior design after the 2D layout is finalised.',
    fullDescription:
      'Detailed 3D interior visualisations that bring materials, proportions, lighting, and atmosphere to life before execution begins.',
    processSteps: [
      'Prepared only after the 2D layout has been finalised and approved.',
      'Helps preview finishes, furniture placement, lighting, and spatial mood.',
    ],
    notes:
      'Additional charges apply if changes are requested after the 3D design has been finalised.',
  },
  {
    id: '2d-3d-package',
    code: '03',
    title: '2D + 3D Package',
    rate: '₹75',
    unit: 'per sq.ft',
    shortDescription:
      'A combined design package including both 2D drawings and 3D visualisation.',
    fullDescription:
      'An integrated design package taking your space from initial 2D layout exploration through technical details and full 3D visualisation.',
    processSteps: [
      'Client discussion followed by 2–5 2D layout options.',
      'Finalised layout with window sizes, elevations, and room partition details.',
      '3D design visualisation prepared once the 2D layout is finalised (additional charges apply for post-finalisation 3D changes).',
    ],
  },
  {
    id: 'supervision',
    code: '04',
    title: 'Supervision',
    rate: '₹75',
    unit: 'per sq.ft',
    shortDescription:
      'Project supervision to support the execution of your interior design.',
    fullDescription:
      'Dedicated on-site supervision and design coordination to ensure the finished space aligns with the approved drawings, materials, and craftsmanship standards.',
    processSteps: [
      'Site coordination and regular progress checks during execution.',
      'Guidance on layout alignment, finishes, and design detailing on site.',
    ],
  },
];

export const SITE_VISIT_CONSULTATION: ConsultationRate = {
  title: 'Site Visit & Consultation',
  rate: '₹3,000',
  description:
    "For clients who need a designer's consultation and site visit without requiring drawings.",
};

export const ADDITIONAL_SERVICES: AdditionalServiceRate[] = [
  {
    id: 'carpentry',
    name: 'Carpentry',
    rates: [
      { label: 'Board', value: '₹120–160 / sq.ft' },
      { label: 'Wood', value: '₹500–600 / sq.ft' },
    ],
  },
  {
    id: 'false-ceiling',
    name: 'False Ceiling',
    rates: [{ value: '₹95–120 / sq.ft' }],
  },
  {
    id: 'electrical-work',
    name: 'Electrical Work',
    rates: [{ value: '₹300–550 / point' }],
  },
  {
    id: 'plumbing',
    name: 'Plumbing',
    rates: [{ value: '₹300–550 / point' }],
  },
  {
    id: 'rawnghnawih-painting',
    name: 'Rawnghnawih / Painting',
    rates: [
      { label: 'Interior', value: '₹7–15 / sq.ft' },
      { label: 'Exterior', value: 'Negotiable' },
    ],
  },
];

/**
 * Items from ZO INTERIOR.pdf requiring business-owner confirmation before
 * public display. Kept here intentionally and excluded from public UI.
 */
export const UNCONFIRMED_PRICING_ITEMS: UnconfirmedPricingItem[] = [
  {
    id: 'plumbing-kg-ft-unconfirmed',
    labelInSource: 'Plumbing',
    rateInSource: '₹180–550 / kg/ft',
    requiresConfirmation: true,
    note: 'Listed separately in ZO INTERIOR.pdf page 2 alongside "Plumbing ₹300–550 / point". Confirm with business owner whether this refers to a specific piping/metalwork scope before publishing.',
  },
];
