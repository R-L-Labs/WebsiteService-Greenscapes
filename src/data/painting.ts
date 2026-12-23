// Painting division — content + colors for /painting
// (rendered by src/components/DivisionPage.astro). Edit freely: each service
// card is one { ... } block.
import { companyStats, icons, type DivisionContent } from './division-types';

export const content: DivisionContent = {
  // Purple
  theme: {
    bright: '#a98bf0',
    mid: '#6a4fb0',
    dark: '#251c3a',
    heroAccent: '#cbb8ff',
    heroButton: '#6b4cc4',
    heroButtonHover: '#7d5fd6',
    cardHover: '#6a4fb0',
  },
  seo: {
    path: '/painting',
    title: 'Interior & Exterior Painting — Greenscapes South Jersey',
    description:
      'Interior and exterior painting in Sicklerville, NJ and across South Jersey — walls, ceilings, trim, doors, wallpaper, siding, stucco, fences, decks, and shutters.',
    breadcrumb: 'Painting',
    serviceName: 'Interior & Exterior Painting Services',
    serviceType: 'Painting',
  },
  hero: {
    badge: 'Interior & Exterior Painting - Sicklerville, NJ',
    title: 'Professional Painting',
    titleAccent: 'Inside & Out',
    description:
      'Clean lines, even coats, and careful prep — interior and exterior painting for homes and businesses across South Jersey.',
    image: '/images/divisions/painting.webp',
    ctaPrimary: { label: 'Get a Free Estimate', href: '#contact' },
    ctaSecondary: { label: 'Our Services', href: '#services' },
    stats: companyStats,
  },
  services: {
    subtitle: 'Interior & Exterior',
    title: 'Painting Services',
    description:
      'Every room and every surface — from the foyer to the front door, the ceiling to the shutters.',
    items: [
      // Interior
      {
        title: 'Interior Walls',
        description: 'Smooth, even wall painting with careful prep, patching, and clean cut-in lines.',
        iconPath: icons.brush,
        image: '/images/services/interior-wall-painting.webp',
      },
      {
        title: 'Ceilings',
        description: 'Fresh, uniform ceiling coats that brighten a room without drips or roller marks.',
        iconPath: icons.layers,
      },
      {
        title: 'Trim',
        description: 'Baseboards, casings, and molding painted crisp and clean for a finished look.',
        iconPath: icons.frame,
      },
      {
        title: 'Interior Doors',
        description: 'Durable, smooth finishes on interior doors and frames that stand up to daily use.',
        iconPath: icons.door,
      },
      {
        title: 'Foyers',
        description: 'Entryways and foyers — including high walls — painted to make a strong first impression.',
        iconPath: icons.home,
      },
      {
        title: 'Wallpaper',
        description: 'Wallpaper work with walls properly prepped for a clean, lasting result.',
        iconPath: icons.swatch,
      },
      // Exterior
      {
        title: 'Siding',
        description: 'Exterior siding painting that refreshes curb appeal and protects against the weather.',
        iconPath: icons.building,
      },
      {
        title: 'Stucco',
        description: 'Stucco painting with coatings suited to masonry surfaces for an even, durable finish.',
        iconPath: icons.cube,
      },
      {
        title: 'Fences & Decking',
        description: 'Paint and finish for fences and decks to protect the wood and restore its look.',
        iconPath: icons.lines,
      },
      {
        title: 'Garage & Front Doors',
        description: 'Bold or classic — garage and front doors painted to stand out and hold up outdoors.',
        iconPath: icons.door,
      },
      {
        title: 'Shutters',
        description: 'Shutters painted to match or accent your home for a sharp, finished exterior.',
        iconPath: icons.grid,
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
    title: 'Painting FAQs',
    items: [
      {
        question: 'Do you do both interior and exterior painting?',
        answer:
          'Yes. Inside, we paint walls, ceilings, trim, doors, and foyers and handle wallpaper. Outside, we paint siding, stucco, fences and decking, garage and front doors, and shutters.',
      },
      {
        question: 'Do you paint for businesses as well as homes?',
        answer:
          'Yes. Greenscapes works with residential and commercial clients across South Jersey.',
      },
      {
        question: 'What areas do you serve?',
        answer:
          'We are based in Sicklerville, NJ and serve Camden, Gloucester, Burlington, Atlantic, Cape May, Ocean, Salem, and Cumberland counties. See our service areas page for the full list of towns.',
      },
      {
        question: 'How do I get a painting estimate?',
        answer:
          'Call (856) 472-5751, email contact@greenscapesnj.com, or use the estimate form on this page. Estimates are free.',
      },
    ],
  },
};
