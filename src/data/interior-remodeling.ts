// Interior Remodeling division — content + colors for /interior-remodeling
// (rendered by src/components/DivisionPage.astro). Edit freely: each service
// card is one { ... } block.
import { companyStats, icons, type DivisionContent } from './division-types';

export const content: DivisionContent = {
  // Teal
  theme: {
    bright: '#4fb3a9',
    mid: '#2f7d76',
    dark: '#15302d',
    heroAccent: '#8fe3d8',
    heroButton: '#23756d',
    heroButtonHover: '#2c8a81',
  },
  seo: {
    path: '/interior-remodeling',
    title: 'Interior Remodeling — Greenscapes South Jersey',
    description:
      'Interior remodeling in Sicklerville, NJ and across South Jersey — drywall installation and finishing, cabinetry, vinyl flooring, carpet, and trim work.',
    breadcrumb: 'Interior Remodeling',
    serviceName: 'Interior Remodeling Services',
    serviceType: 'Interior Remodeling',
  },
  hero: {
    badge: 'Residential & Commercial Remodeling - Sicklerville, NJ',
    title: 'Interior Remodeling',
    titleAccent: 'Finished Right',
    description:
      'From fresh drywall to new floors, cabinets, and trim — we handle the interior work that turns a dated room into a finished space.',
    image: '/images/divisions/interior-remodeling.webp',
    ctaPrimary: { label: 'Get a Free Estimate', href: '#contact' },
    ctaSecondary: { label: 'Our Services', href: '#services' },
    stats: companyStats,
  },
  services: {
    subtitle: 'What We Do',
    title: 'Interior Remodeling Services',
    description:
      'Quality interior work for homes and businesses across South Jersey, handled by the same crew from start to finish.',
    items: [
      {
        title: 'Drywall Installation',
        description:
          'New drywall for remodels, basements, additions, and repairs — hung straight and ready for finishing.',
        iconPath: icons.grid,
      },
      {
        title: 'Mudding & Finishing',
        description:
          'Taping, mudding, and sanding for smooth, seamless walls and ceilings that are ready for paint.',
        iconPath: icons.layers,
      },
      {
        title: 'Cabinetry',
        description:
          'Kitchen, bathroom, and storage cabinet installation that is level, secure, and built to last.',
        iconPath: icons.cabinet,
      },
      {
        title: 'Vinyl Flooring',
        description:
          'Durable, water-resistant vinyl flooring for kitchens, baths, basements, and high-traffic rooms.',
        iconPath: icons.lines,
      },
      {
        title: 'Carpet',
        description:
          'Carpet installation for bedrooms, living spaces, and stairs, with clean seams and transitions.',
        iconPath: icons.home,
      },
      {
        title: 'Trim Work',
        description:
          'Baseboards, casings, crown molding, and finish trim that give every room a polished, complete look.',
        iconPath: icons.frame,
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
    title: 'Interior Remodeling FAQs',
    items: [
      {
        question: 'What interior remodeling services do you offer?',
        answer:
          'We handle drywall installation, taping and mudding, cabinetry, vinyl flooring, carpet, and trim work — the core interior work that takes a room from bare or dated to finished.',
      },
      {
        question: 'Do you work on both homes and commercial spaces?',
        answer:
          'Yes. Greenscapes serves residential and commercial clients across South Jersey. Tell us about your space and we will walk through the scope with you during the estimate.',
      },
      {
        question: 'What areas do you serve?',
        answer:
          'We are based in Sicklerville, NJ and serve Camden, Gloucester, Burlington, Atlantic, Cape May, Ocean, Salem, and Cumberland counties. See our service areas page for the full list of towns.',
      },
      {
        question: 'How do I get an estimate for an interior project?',
        answer:
          'Call (856) 472-5751, email contact@greenscapesnj.com, or use the estimate form on this page. Estimates are free.',
      },
    ],
  },
};
