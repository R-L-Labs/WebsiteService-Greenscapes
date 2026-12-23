// Bulk Landscape Supply Deliveries division — content + colors for
// /landscape-supply (rendered by src/components/DivisionPage.astro). Edit
// freely: each material card is one { ... } block.
import { companyStats, icons, type DivisionContent } from './division-types';

export const content: DivisionContent = {
  // Earthy gold
  theme: {
    bright: '#d9ad4f',
    mid: '#8c6b2a',
    dark: '#2d2413',
    heroAccent: '#f3d58a',
    heroButton: '#956f1f',
    heroButtonHover: '#ab8128',
    cardHover: '#8c6b2a',
  },
  seo: {
    path: '/landscape-supply',
    title: 'Bulk Landscape Supply Delivery — Greenscapes South Jersey',
    description:
      'Bulk landscape supply delivery in Sicklerville, NJ and across South Jersey — gravel, paver base, topsoil, fill dirt, river rock, and mulch.',
    breadcrumb: 'Landscape Supply Deliveries',
    serviceName: 'Bulk Landscape Supply Delivery',
    serviceType: 'Landscape Supply Delivery',
  },
  hero: {
    badge: 'Bulk Material Delivery - Sicklerville, NJ',
    title: 'Bulk Landscape Supply',
    titleAccent: 'Delivered',
    description:
      'Gravel, paver base, topsoil, fill dirt, river rock, and mulch — delivered by the load to your home or job site.',
    image: '/images/divisions/landscape-supply.webp',
    ctaPrimary: { label: 'Get a Free Estimate', href: '#contact' },
    ctaSecondary: { label: 'Browse Stone & Mulch', href: '/catalog/stone-mulch' },
    stats: companyStats,
  },
  services: {
    subtitle: 'Materials We Deliver',
    title: 'Bulk Landscape Supplies',
    description:
      'The core materials for patios, beds, driveways, and grading projects — delivered in bulk so you can get to work.',
    items: [
      {
        title: 'Gravel',
        description: 'Gravel for driveways, paths, drainage, and base layers.',
        iconPath: icons.cube,
        image: '/images/gallery/hardscaping/paver-patio-fire-pit-cobblestone-border.webp',
      },
      {
        title: 'Paver Base',
        description: 'Compactable base material that gives patios and walkways a solid, level foundation.',
        iconPath: icons.layers,
      },
      {
        title: 'Topsoil',
        description: 'Topsoil for new lawns, garden beds, and leveling low spots in the yard.',
        iconPath: icons.sparkles,
        image: '/images/services/topsoil-grading.webp',
      },
      {
        title: 'Fill Dirt',
        description: 'Fill dirt for grading, backfilling, and raising low areas before finishing.',
        iconPath: icons.globe,
      },
      {
        title: 'River Rock',
        description: 'Smooth, rounded river rock for beds, borders, drainage, and decorative accents.',
        iconPath: icons.drop,
      },
      {
        title: 'Mulch',
        description: 'Bulk mulch to refresh beds, hold in moisture, and keep weeds down.',
        iconPath: icons.recycle,
        image: '/images/gallery/landscaping/backyard-mulch-beds-stepping-stones.webp',
      },
    ],
  },
  testimonials: {
    subtitle: 'Testimonials',
    title: 'What Our Clients Say',
    description: 'Real reviews from Greenscapes customers across South Jersey.',
  },
  faqs: {
    subtitle: 'Frequently Asked Questions',
    title: 'Landscape Supply FAQs',
    items: [
      {
        question: 'What materials do you deliver?',
        answer:
          'We deliver gravel, paver base, topsoil, fill dirt, river rock, and mulch in bulk. Browse our Stone & Mulch catalog to see the specific stone and mulch options we carry.',
      },
      {
        question: 'Can you install the material too?',
        answer:
          'Yes — Greenscapes is also a full landscaping and hardscaping company, so we can deliver materials on their own or spread and install them as part of a project.',
      },
      {
        question: 'What areas do you deliver to?',
        answer:
          'We are based in Sicklerville, NJ and serve Camden, Gloucester, Burlington, Atlantic, Cape May, Ocean, Salem, and Cumberland counties. See our service areas page for the full list of towns.',
      },
      {
        question: 'How do I order a delivery?',
        answer:
          'Call (856) 472-5751, email contact@greenscapesnj.com, or use the estimate form on this page with the material and amount you need. Quotes are free.',
      },
    ],
  },
};
