import type { FrameFinish } from '../components/3d/Winora3DWindow';

export type ProductSystemId =
  | 'sliding'
  | 'casement'
  | 'sliding-folding'
  | 'tilt-turn'
  | 'handrails'
  | 'patch-fittings';

export type ProductGroupFilter = 'all' | 'Windows' | 'Doors' | 'Architectural Hardware';

export interface WinoraProduct {
  id: ProductSystemId;
  title: string;
  shortTitle: string;
  enquiryValue: string;
  group: Exclude<ProductGroupFilter, 'all'>[];
  categoryLabel: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  specs: {
    acousticRating: string;
    windLoad: string;
    glassThickness: string;
    profileDepth: string;
    sealingSystem: string;
    hardwareOrigin: string;
  };
  highlights: string[];
}

export const WINORA_PRODUCTS: WinoraProduct[] = [
  {
    id: 'sliding',
    title: 'Sliding Windows & Doors',
    shortTitle: 'Sliding Systems',
    enquiryValue: 'Sliding windows and doors',
    group: ['Windows', 'Doors'],
    categoryLabel: 'Windows & Doors',
    ctaLabel: 'Explore Sliding →',
    image: '/images/products/sliding-windows-doors.jpg',
    imageAlt: 'Modern sliding window and sliding door system with smooth track',
    shortDescription:
      'Smooth glide multi-track systems with whisper-quiet rollers and expansive glass views.',
    fullDescription:
      'Engineered for effortless glide performance with multi-track architectural systems, stainless-steel precision rails, and heavy-duty whisper-quiet tandem rollers.',
    specs: {
      acousticRating: 'Up to 40 dB (DGU)',
      windLoad: '2,400 Pa Cyclonic',
      glassThickness: '6mm – 32mm DGU / TGU',
      profileDepth: '88mm – 120mm Multi-Track',
      sealingSystem: 'Dual EPDM + Interlock Brush',
      hardwareOrigin: 'German Precision Rollers',
    },
    highlights: [
      'Ultra-slim 22mm central interlock sightline',
      'Heavy-duty 300kg per sash lift-and-slide option',
      'Concealed drainage channels for monsoon storms',
    ],
  },
  {
    id: 'casement',
    title: 'Casement Windows & Doors',
    shortTitle: 'Casement Systems',
    enquiryValue: 'Casement windows and doors',
    group: ['Windows', 'Doors'],
    categoryLabel: 'Windows & Doors',
    ctaLabel: 'Explore Casement →',
    image: '/images/products/casement-windows-doors.jpg',
    imageAlt: 'Open casement window and door showing side hinges and handle',
    shortDescription:
      'Airtight compression sealing with 90° opening and maximum monsoon storm insulation.',
    fullDescription:
      'Classic side-hung and top-hung outward or inward opening designs delivering maximum natural ventilation, multi-point mushroom-cam security, and airtight monsoon storm insulation.',
    specs: {
      acousticRating: 'Up to 42 dB (Acoustic DGU)',
      windLoad: '2,800 Pa Storm-Rated',
      glassThickness: '5mm – 32mm DGU',
      profileDepth: '60mm – 75mm Thermal Break',
      sealingSystem: 'Triple Co-Extruded EPDM',
      hardwareOrigin: 'European Multi-Point Lock',
    },
    highlights: [
      '90° friction-stay opening for easy cleaning',
      'Triple-gasket compression seal blocks -42dB city noise',
      'Multi-point espagnolette locking security',
    ],
  },
  {
    id: 'sliding-folding',
    title: 'Sliding & Folding Systems',
    shortTitle: 'Bi-Fold Systems',
    enquiryValue: 'Sliding and folding windows and doors',
    group: ['Doors'],
    categoryLabel: 'Architectural Doors',
    ctaLabel: 'Explore Bi-Fold →',
    image: '/images/products/sliding-folding.jpg',
    imageAlt: 'Bi-fold sliding and folding doors stacked neatly to side',
    shortDescription:
      'Concertina bi-fold panels that stack neatly to create wide, open architectural spaces.',
    fullDescription:
      'Concertina bi-fold systems that slide and fold smoothly to one or both sides, eliminating barriers between luxury interiors, patios, pools, and landscaped decks.',
    specs: {
      acousticRating: 'Up to 39 dB',
      windLoad: '2,200 Pa Structural',
      glassThickness: '8mm – 28mm Toughened DGU',
      profileDepth: '70mm – 80mm Heavy Duty',
      sealingSystem: 'Continuous Perimeter EPDM',
      hardwareOrigin: 'European Bogie Wheel Carrier',
    },
    highlights: [
      'Up to 92% clear aperture opening',
      'Flush low-threshold floor track option',
      'Finger-safe anti-pinch EPDM gaskets',
    ],
  },
  {
    id: 'tilt-turn',
    title: 'Tilt & Turn Windows',
    shortTitle: 'Tilt & Turn',
    enquiryValue: 'Tilt and turn windows',
    group: ['Windows'],
    categoryLabel: 'European Windows',
    ctaLabel: 'Explore Tilt & Turn →',
    image: '/images/products/tilt-and-turn.jpg',
    imageAlt: 'Tilt and turn window tilted inwards from top for ventilation',
    shortDescription:
      'Dual-action European engineering: tilt for draft-free ventilation or turn open for cleaning.',
    fullDescription:
      'Versatile European dual-function system: tilt inward from the top for draft-free, rain-safe ventilation, or turn completely open inward for effortless exterior glass cleaning and maximum airflow.',
    specs: {
      acousticRating: 'Up to 42 dB (Maximum Seal)',
      windLoad: '2,600 Pa High-Rise Rated',
      glassThickness: '6mm – 32mm Low-E DGU',
      profileDepth: '68mm – 76mm Multi-Chamber',
      sealingSystem: '3-Plane Compression Gasket',
      hardwareOrigin: 'German Concealed Hinges',
    },
    highlights: [
      'Child-safe inward tilt mode for continuous airflow',
      'Superior thermal break uPVC & aluminium variants',
      'Concealed scissor-stay hardware aesthetic',
    ],
  },
  {
    id: 'handrails',
    title: 'SS & Aluminium Handrails',
    shortTitle: 'Handrails',
    enquiryValue: 'SS and Aluminium handrails',
    group: ['Architectural Hardware'],
    categoryLabel: 'Architectural Hardware',
    ctaLabel: 'Explore Handrails →',
    image: '/images/products/ss-aluminium-handrails.jpg',
    imageAlt: 'Modern stainless steel and aluminium glass balustrade handrails',
    shortDescription:
      'Modern structural glass railings crafted with marine-grade SS and architectural aluminium.',
    fullDescription:
      'Contemporary structural glass balustrades and railings crafted with SS316 marine-grade stainless steel and anodized architectural aluminium U-channels for staircases, balconies, and sky-decks.',
    specs: {
      acousticRating: 'Wind Deflection Tested',
      windLoad: '3,000 Pa Balustrade Load',
      glassThickness: '12mm – 21.52mm Laminated PVB',
      profileDepth: 'Base Shoe 48mm × 110mm',
      sealingSystem: 'Structural Wedge & EPDM',
      hardwareOrigin: 'SS316 Marine-Grade Alloy',
    },
    highlights: [
      'Unobstructed panoramic frameless sightlines',
      'Corrosion-proof anodized & brushed finishes',
      'Shatter-safe SentryGlas / PVB laminated glass',
    ],
  },
  {
    id: 'patch-fittings',
    title: 'Patch Fittings',
    shortTitle: 'Patch Fittings',
    enquiryValue: 'Patch fittings',
    group: ['Architectural Hardware'],
    categoryLabel: 'Architectural Hardware',
    ctaLabel: 'Explore Patch Fittings →',
    image: '/images/products/patch-fittings.jpg',
    imageAlt: 'Stainless steel patch fittings and pivot hinges for frameless glass doors',
    shortDescription:
      'Precision pivot hinges, floor springs, and patch locks for frameless architectural glass doors.',
    fullDescription:
      'Precision-engineered stainless steel patch fittings, hydraulic floor springs, and architectural locks crafted for seamless frameless glass entrances and executive interiors.',
    specs: {
      acousticRating: 'Precision Door Sweep Seal',
      windLoad: '500,000+ Cycle Tested',
      glassThickness: '10mm – 15mm Toughened',
      profileDepth: 'Minimalist 32mm Patch Body',
      sealingSystem: 'Hydraulic Soft-Close Dampening',
      hardwareOrigin: 'EN 1154 Certified Hydraulics',
    },
    highlights: [
      'Concealed 90° hold-open hydraulic floor spring',
      'Champagne gold, matte obsidian & satin SS finishes',
      'Supports frameless glass doors up to 120kg',
    ],
  },
];

export interface FinishSwatch {
  id: FrameFinish;
  name: string;
  code: string;
  hex: string;
  ring: string;
  description: string;
}

export const FINISH_SWATCHES: FinishSwatch[] = [
  {
    id: 'obsidian',
    name: 'Matte Obsidian',
    code: 'RAL 9005',
    hex: '#18202c',
    ring: 'rgba(148, 163, 184, 0.4)',
    description: 'Deep architectural charcoal-black anodized powder coat',
  },
  {
    id: 'gold',
    name: 'Champagne Gold',
    code: 'ANO-CG01',
    hex: '#e6bd6b',
    ring: 'rgba(230, 189, 107, 0.65)',
    description: 'Brushed luxury satin champagne anodization',
  },
  {
    id: 'bronze',
    name: 'Architectural Bronze',
    code: 'ANO-BZ04',
    hex: '#5c4636',
    ring: 'rgba(180, 130, 90, 0.5)',
    description: 'Warm metallic dark umber bronze finish',
  },
  {
    id: 'pearl',
    name: 'Pearl White',
    code: 'RAL 9010',
    hex: '#e8edf2',
    ring: 'rgba(255, 255, 255, 0.7)',
    description: 'Crisp marine-grade architectural alabaster coat',
  },
];

export interface PartnerItem {
  name: string;
  subtitle: string;
  image: string;
}

export const TRUSTED_PARTNERS: PartnerItem[] = [
  { name: 'DNV', subtitle: 'Since 2008', image: '/images/partners/dnv.png' },
  { name: 'McCoy / SOUDAL', subtitle: 'Sealants & Solutions', image: '/images/partners/mccoy-soudal.png' },
  { name: 'Saint-Gobain', subtitle: 'Glass Innovations', image: '/images/partners/saint-gobain.png' },
  { name: 'AIS Glass', subtitle: 'Asahi India Glass', image: '/images/partners/ais.png' },
  { name: 'INTACT uPVC', subtitle: 'Precision Profiles', image: '/images/clients/intact.jpeg' },
  { name: 'LG PuroTec', subtitle: 'uPVC Engineering', image: '/images/clients/LG.jpeg' },
];

export type ProjectFilter = 'All' | 'Luxury Residences' | 'Commercial Spaces' | 'Villas & Penthouses';

export interface WinoraProject {
  id: string;
  title: string;
  categoryLabel: string;
  filterGroup: Exclude<ProjectFilter, 'All'>;
  location: string;
  systemUsed: string;
  glazingType: string;
  acousticPerf: string;
  image: string;
  description: string;
  architectureNotes: string;
}

export const WINORA_PROJECTS: WinoraProject[] = [
  {
    id: 'lakeside-residence',
    title: 'Contemporary Lakeside Residence',
    categoryLabel: 'Residential Villa',
    filterGroup: 'Villas & Penthouses',
    location: 'North Bangalore',
    systemUsed: 'Slimline Aluminium Casement & Corner Sliding',
    glazingType: '28mm Saint-Gobain Low-E DGU',
    acousticPerf: '41 dB Attenuation',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
    description:
      'Floor-to-ceiling slimline aluminium casements and corner sliding systems maximizing natural light and water vistas.',
    architectureNotes:
      'Engineered with a zero-post mitered glass corner joint and concealed drainage track to preserve uninterrupted lakeside sightlines.',
  },
  {
    id: 'palm-estate',
    title: 'The Palm Estate',
    categoryLabel: 'Luxury Living',
    filterGroup: 'Luxury Residences',
    location: 'Sadashivanagar, Bengaluru',
    systemUsed: '4-Track Lift & Slide + Bi-Fold Doors',
    glazingType: '24mm Solar-Control Toughened DGU',
    acousticPerf: '40 dB Attenuation',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
    description:
      'Multi-track sliding door systems connecting open-concept living rooms with private swimming pools and gardens.',
    architectureNotes:
      'Flush floor-integrated stainless tracks allow effortless indoor-outdoor flow across a 9.5-meter span.',
  },
  {
    id: 'urban-horizon',
    title: 'Urban Horizon Villa',
    categoryLabel: 'Modern Architecture',
    filterGroup: 'Villas & Penthouses',
    location: 'Indiranagar, Bengaluru',
    systemUsed: 'Acoustic uPVC Tilt & Turn + Sliding',
    glazingType: '32mm Acoustic Laminated DGU',
    acousticPerf: '42 dB Attenuation',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    description:
      'A fusion of energy-efficient uPVC windows with acoustic double-glazing in a bustling urban environment.',
    architectureNotes:
      'Triple-gasket EPDM compression seals reduce urban arterial traffic noise by up to 42 decibels while lowering HVAC loads.',
  },
  {
    id: 'minimalist-penthouse',
    title: 'Minimalist Penthouse',
    categoryLabel: 'Interior Design',
    filterGroup: 'Villas & Penthouses',
    location: 'UB City Enclave, Bengaluru',
    systemUsed: 'Panoramic Fixed Picture + Frameless Handrails',
    glazingType: '28mm Low-E Neutral Solar DGU',
    acousticPerf: '42 dB Attenuation',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    description:
      'Panoramic fixed picture windows with solar control glazing providing clear skyline views without thermal heat gain.',
    architectureNotes:
      'Paired with SS316 cantilevered terrace glass balustrades rated to 3,000 Pa wind load.',
  },
  {
    id: 'hilltop-manor',
    title: 'Hilltop Manor',
    categoryLabel: 'Private Residence',
    filterGroup: 'Luxury Residences',
    location: 'Nandi Hills Ridge',
    systemUsed: 'Storm-Rated Casement & Tilt-Turn',
    glazingType: '26mm Tempered Argon-Filled DGU',
    acousticPerf: '41 dB Attenuation',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
    description:
      'Heavy-duty storm-resistant casement windows and tilt-and-turn units engineered for elevated mountain wind zones.',
    architectureNotes:
      'Multi-point mushroom-head cam locks and 2,800 Pa pressure resistance keep interiors serene through highland monsoons.',
  },
  {
    id: 'signature-corporate',
    title: 'Signature Corporate Suites',
    categoryLabel: 'Commercial Facade',
    filterGroup: 'Commercial Spaces',
    location: 'Whitefield Tech Corridor',
    systemUsed: 'Curtain Wall Glazing & Patch-Fitted Entrances',
    glazingType: '32mm High-Reflectance Acoustic DGU',
    acousticPerf: '42 dB Attenuation',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85',
    description:
      'Curtain wall glazing and commercial entrance doors featuring high-security multipoint electronic access integration.',
    architectureNotes:
      'Frameless architectural glass doors mounted with EN 1154 hydraulic patch fittings rated for 500,000+ cycles.',
  },
];

export const WINORA_CONTACT = {
  company: 'WINORA BUILDING SYSTEMS PVT LTD',
  email: 'info@winorabs.com',
  phone: '+91 7795595926',
  phoneHref: 'tel:+917795595926',
  whatsappHref: 'https://wa.me/917795595926',
  address:
    'No. 456 D, Vinayaka Nagar, 1st Main Road, 9th Mile, Nagasandra, Bangalore North Taluk, Bangalore — 560073',
  hours: 'Monday – Saturday: 9:00 AM – 6:00 PM',
  instagram: 'https://www.instagram.com/winorabs?fqnt=ODh6a2h3MzF3MGc=',
};
