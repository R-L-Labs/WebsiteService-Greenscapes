// Junk Removal & Hauling division — content + colors for /junk-removal
// (rendered by src/components/DivisionPage.astro). Edit freely: each service
// card is one { ... } block.
import { companyStats, icons, type DivisionContent } from './division-types';

export const content: DivisionContent = {
  // Orange
  theme: {
    bright: '#f28c4c',
    mid: '#a8532b',
    dark: '#361d10',
    heroAccent: '#ffb886',
    heroButton: '#c0561e',
    heroButtonHover: '#d4692f',
    cardHover: '#a8532b',
  },
  seo: {
    path: '/junk-removal',
    title: 'Junk Removal & Hauling — Greenscapes South Jersey',
    description:
      'Junk removal and hauling in Sicklerville, NJ and across South Jersey — trash, brush, roofing waste, dirt, and demolition debris removal.',
    breadcrumb: 'Junk Removal & Hauling',
    serviceName: 'Junk Removal & Hauling Services',
    serviceType: 'Junk Removal',
  },
  hero: {
    badge: 'Residential & Commercial Hauling - Sicklerville, NJ',
    title: 'Junk Removal',
    titleAccent: '& Hauling',
    description:
      'Trash, brush, roofing waste, dirt, and demolition debris — we load it up and haul it away so your property is clean and clear.',
    image: '/images/divisions/junk-removal.webp',
    ctaPrimary: { label: 'Get a Free Estimate', href: '#contact' },
    ctaSecondary: { label: 'What We Haul', href: '#services' },
    stats: companyStats,
  },
  services: {
    subtitle: 'What We Haul',
    title: 'Junk Removal Services',
    description:
      'From a yard full of brush to a full demolition cleanup, we handle the heavy lifting and the haul-away.',
    items: [
      {
        title: 'Trash Removal',
        description: 'Household and property trash cleanouts — garages, basements, yards, and rentals.',
        iconPath: icons.trash,
      },
      {
        title: 'Brush Removal',
        description: 'Branches, clippings, overgrowth, and yard debris cleared and hauled away.',
        iconPath: icons.recycle,
      },
      {
        title: 'Roofing Waste',
        description: 'Old shingles and roofing debris removed after tear-offs and roof repairs.',
        iconPath: icons.home,
      },
      {
        title: 'Dirt Removal',
        description: 'Excess dirt and soil from excavation, grading, and landscaping projects hauled off site.',
        iconPath: icons.globe,
      },
      {
        title: 'Demolition & Removal',
        description: 'Demolition work and debris removal to clear the way for your next project.',
        iconPath: icons.wrench,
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
    title: 'Junk Removal FAQs',
    items: [
      {
        question: 'What kinds of junk and debris do you haul?',
        answer:
          'We remove trash, brush and yard debris, roofing waste, dirt, and demolition debris. Not sure if something qualifies? Give us a call and ask.',
      },
      {
        question: 'Do you handle demolition as well as cleanup?',
        answer:
          'Yes. Our demolition and removal service covers taking down what needs to come out and hauling the debris away.',
      },
      {
        question: 'What areas do you serve?',
        answer:
          'We are based in Sicklerville, NJ and serve Camden, Gloucester, Burlington, Atlantic, Cape May, Ocean, Salem, and Cumberland counties. See our service areas page for the full list of towns.',
      },
      {
        question: 'How do I get a quote for junk removal?',
        answer:
          'Call (856) 472-5751, email contact@greenscapesnj.com, or use the estimate form on this page with a description of what needs to go. Estimates are free.',
      },
    ],
  },
};
