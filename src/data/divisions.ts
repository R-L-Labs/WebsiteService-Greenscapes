// --------------------------------------------------------------------------
// Service divisions — the single list that drives the home page panels, the
// navbar "Services" dropdown, and the footer links.
//
// TO ADD a division: add an entry here, create src/data/<slug>.ts (copy one of
// the new division files), and a page at src/pages/<slug>.astro.
// TO HIDE one: delete or comment out its entry (keep the page/data files if it
// may come back — see "Not yet" below).
//
// Not yet: Roofing & Siding (planned — add an entry here when it launches).
// --------------------------------------------------------------------------

export interface Division {
  /** Full name — home panel heading */
  title: string;
  /** Short name — nav menus, footer, "Explore" button */
  label: string;
  href: string;
  /** Home panel hover text */
  description: string;
  /** Home panel background photo */
  image: string;
  /** Home panel button colors */
  buttonColor: string;
  buttonHoverColor: string;
}

export const divisions: Division[] = [
  {
    title: 'Landscaping',
    label: 'Landscaping',
    href: '/landscaping',
    description:
      'Expert landscaping services for residential and commercial clients. From custom garden designs to complete landscape transformations.',
    image: '/images/gallery/landscaping/lakefront-property-gazebo-view.webp',
    buttonColor: '#1e7d1e',
    buttonHoverColor: '#2ca02c',
  },
  {
    title: 'Hardscaping',
    label: 'Hardscaping',
    href: '/hardscaping',
    description:
      'Patio construction, retaining walls, walkways, and outdoor living areas crafted with premium materials and precision workmanship.',
    image: '/images/hardscaping.webp',
    buttonColor: '#2d6aa3',
    buttonHoverColor: '#3a7cbb',
  },
  {
    title: 'Interior Remodeling',
    label: 'Interior Remodeling',
    href: '/interior-remodeling',
    description:
      'Drywall, mudding, cabinetry, vinyl flooring, carpet, and trim work — finished interiors done right, room by room.',
    image: '/images/divisions/interior-remodeling.webp',
    buttonColor: '#23756d',
    buttonHoverColor: '#2c8a81',
  },
  {
    title: 'Painting',
    label: 'Painting',
    href: '/painting',
    description:
      'Interior and exterior painting — walls, ceilings, trim, doors, siding, stucco, fences, decks, and shutters.',
    image: '/images/divisions/painting.webp',
    buttonColor: '#6b4cc4',
    buttonHoverColor: '#7d5fd6',
  },
  {
    title: 'Junk Removal & Hauling',
    label: 'Junk Removal',
    href: '/junk-removal',
    description:
      'Trash, brush, roofing waste, dirt, and demolition debris hauled away so your property is clean and clear.',
    image: '/images/divisions/junk-removal.webp',
    buttonColor: '#c0561e',
    buttonHoverColor: '#d4692f',
  },
  {
    title: 'Bulk Landscape Supply Deliveries',
    label: 'Landscape Supply',
    href: '/landscape-supply',
    description:
      'Gravel, paver base, topsoil, fill dirt, river rock, and mulch delivered by the load to your home or job site.',
    image: '/images/divisions/landscape-supply.webp',
    buttonColor: '#956f1f',
    buttonHoverColor: '#ab8128',
  },
];
