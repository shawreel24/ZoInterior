/**
 * Centralised Portfolio & Photography Data for ZO INTERIOR & CO.
 *
 * HOW TO UPDATE PROJECTS & PHOTOGRAPHS:
 * 1. Place new photographs in `public/images/projects/`.
 * 2. Update `HERO_SLIDES`, `ABOUT_IMAGE`, or `PROJECTS` below with the
 *    corresponding image paths, official project titles, categories, and descriptions.
 *
 * NOTE: The groupings below use actual photographs supplied by ZO INTERIOR & CO.
 * with descriptive studio labels. Replace titles/descriptions with official
 * project names if desired.
 */

export type ProjectCategory = 'Residential' | 'Commercial';

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  subtitle: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  gallery: {
    src: string;
    alt: string;
  }[];
  details?: {
    scope?: string;
    palette?: string;
  };
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-1',
    src: '/images/projects/retail-boutique-01.jpg',
    alt: 'Minimalist boutique interior with an indoor tree in a circular wooden bench and arched doorway',
    caption: 'Commercial · Boutique Interior',
  },
  {
    id: 'hero-2',
    src: '/images/projects/residential-living-01.jpg',
    alt: 'Warm living room with vaulted ceiling, exposed timber beams, linen sofas, and brass chandelier',
    caption: 'Residential · Living Space',
  },
  {
    id: 'hero-3',
    src: '/images/projects/residential-staircase-01.jpg',
    alt: 'Curved timber and wrought-iron staircase with arched doorway and indoor greenery',
    caption: 'Residential · Staircase & Foyer',
  },
  {
    id: 'hero-4',
    src: '/images/projects/residential-kitchen-01.jpg',
    alt: 'Open-plan kitchen island with white stone countertop, dark cabinetry, and warm wood dining area',
    caption: 'Residential · Kitchen & Dining',
  },
  {
    id: 'hero-5',
    src: '/images/projects/residential-vanity-01.jpg',
    alt: 'Natural live-edge wood vanity counter with stone wall, round mirror, and warm pendant lighting',
    caption: 'Residential · Stone & Timber Detail',
  },
  {
    id: 'hero-6',
    src: '/images/projects/commercial-dining-01.jpg',
    alt: 'Commercial dining space with arched mirrors, terracotta seating, and hanging botanical lighting',
    caption: 'Commercial · Hospitality Interior',
  },
];

export const ABOUT_IMAGE = {
  src: '/images/projects/residential-living-01.jpg',
  alt: 'Light-filled living room designed by ZO INTERIOR & CO. featuring warm timber beams, linen upholstery, and natural stone tones',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'residential-living-kitchen',
    title: 'Warm Timber Living & Kitchen',
    category: 'Residential',
    subtitle: 'Living, Kitchen & Dining',
    description:
      'Light-filled open living and dining spaces anchored by exposed ceiling beams, warm wood cabinetry, stone countertops, and soft neutral textiles.',
    coverImage: '/images/projects/residential-living-01.jpg',
    coverAlt: 'Warm living room with vaulted ceiling, timber beams, and cream sofas',
    gallery: [
      {
        src: '/images/projects/residential-living-01.jpg',
        alt: 'Living room with vaulted ceiling, timber beams, and cream linen sofas',
      },
      {
        src: '/images/projects/residential-kitchen-01.jpg',
        alt: 'Open-plan kitchen island with stone countertop and dark wood drawers',
      },
      {
        src: '/images/projects/residential-vanity-01.jpg',
        alt: 'Natural wood vanity counter against textured stone tiles',
      },
    ],
    details: {
      scope: 'Full Interior Design',
      palette: 'Natural wood, linen neutrals, brushed brass & stone',
    },
  },
  {
    id: 'commercial-retail-boutique',
    title: 'Botanical Retail Boutique',
    category: 'Commercial',
    subtitle: 'Retail Interior',
    description:
      'A calm, gallery-like retail environment defined by curved plaster archways, warm oak display joinery, and a central indoor tree.',
    coverImage: '/images/projects/retail-boutique-01.jpg',
    coverAlt: 'Minimalist clothing boutique with an indoor tree and circular wooden bench',
    gallery: [
      {
        src: '/images/projects/retail-boutique-01.jpg',
        alt: 'Boutique interior with arched doorway and central tree seating',
      },
      {
        src: '/images/projects/commercial-glasshouse-01.jpg',
        alt: 'Black steel-framed glass storefront with potted palms',
      },
    ],
    details: {
      scope: 'Retail Space Planning & Interior',
      palette: 'Warm plaster, natural oak, matte black steel',
    },
  },
  {
    id: 'residential-staircase-foyer',
    title: 'Curved Staircase & Residence',
    category: 'Residential',
    subtitle: 'Foyer & Architectural Detail',
    description:
      'A sweeping timber staircase paired with cascading glass pendant lighting, arched panelled doors, and warm oak flooring.',
    coverImage: '/images/projects/residential-staircase-01.jpg',
    coverAlt: 'Curved wooden staircase with black balusters and arched white door',
    gallery: [
      {
        src: '/images/projects/residential-staircase-01.jpg',
        alt: 'Ground-floor view of curved timber staircase and arched door',
      },
      {
        src: '/images/projects/residential-staircase-02.jpg',
        alt: 'Upper-level view looking down the multi-storey staircase and pendant lights',
      },
      {
        src: '/images/projects/residential-facade-01.jpg',
        alt: 'Exterior architectural elevation with textured stone arch and warm sconces',
      },
      {
        src: '/images/projects/residential-facade-02.jpg',
        alt: 'Full exterior residence view at dusk with warm lighting',
      },
    ],
    details: {
      scope: 'Interior Architecture & Detailing',
      palette: 'Stained hardwood, warm ivory walls, textured glass',
    },
  },
  {
    id: 'commercial-hospitality-dining',
    title: 'Arched Dining & Lounge',
    category: 'Commercial',
    subtitle: 'Hospitality & Cafe',
    description:
      'Layered hospitality interiors combining arched mirrors, warm terracotta upholstery, slatted timber walls, and lush overhead greenery.',
    coverImage: '/images/projects/commercial-dining-01.jpg',
    coverAlt: 'Hospitality dining room with arched mirrors, terracotta chairs, and hanging greenery',
    gallery: [
      {
        src: '/images/projects/commercial-dining-01.jpg',
        alt: 'Dining room with arched mirrors and woven pendant lamps',
      },
      {
        src: '/images/projects/commercial-dining-02.jpg',
        alt: 'Bright dining room with frosted glass partitions and wood tables',
      },
      {
        src: '/images/projects/commercial-bar-01.jpg',
        alt: 'Dark wood bar counter beneath suspended greenery and glassware',
      },
      {
        src: '/images/projects/commercial-lounge-01.jpg',
        alt: 'Textured charcoal cafe wall with vertical timber slatting',
      },
      {
        src: '/images/projects/commercial-lounge-02.jpg',
        alt: 'Lounge corner with hanging rattan chair and steel partition',
      },
      {
        src: '/images/projects/commercial-cafe-01.jpg',
        alt: 'Cafe interior with frosted glass dividers and upholstered seating',
      },
      {
        src: '/images/projects/commercial-cafe-02.jpg',
        alt: 'Booth seating area with dark fluted panelling and warm lighting',
      },
    ],
    details: {
      scope: 'Commercial Interior Design',
      palette: 'Terracotta, warm oak, textured charcoal & botanicals',
    },
  },
];
