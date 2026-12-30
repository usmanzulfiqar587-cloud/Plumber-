export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  details: string[];
  image?: string;
  imageAlt?: string;
  iconKey:
    | 'emergency'
    | 'pipe'
    | 'bathroom'
    | 'drainage'
    | 'tank'
    | 'pump'
    | 'commercial'
    | 'large';
}

export interface ProjectGalleryItem {
  id: string;
  title: string;
  category:
    | 'Bathroom Plumbing'
    | 'Water Pipe Installation'
    | 'Water Tank Installation'
    | 'Pump Installation'
    | 'Commercial Plumbing'
    | 'Large Plumbing Projects'
    | 'Pipe Fitting';
  locationLabel: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  isIllustrative: boolean;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  roleOrCity: string;
  serviceUsed: string;
  comment: string;
  rating: number;
  dateLabel: string;
  isSample: boolean;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  city: string;
  service: string;
  description: string;
  createdAt: string;
  emailSent: boolean;
}

export const BUSINESS_INFO = {
  companyName: 'TRUST FLOW PLUMBER',
  companyNameLine1: 'TRUST FLOW',
  companyNameLine2: 'PLUMBER',
  tagline: 'Your Trusted Plumbing Partner',
  ownerName: 'Usman Zulfiqar',
  phoneDisplay: '03091836174',
  phoneTel: 'tel:+923091836174',
  whatsappNumberIntl: '923091836174',
  email: 'usmanzulfiqar587@gmail.com',
  emailMailto: 'mailto:usmanzulfiqar587@gmail.com',
  addressLine:
    'Main Shakargarh, Near PSO Petrol Pump, Noorkot Road, Tehsil Shakargarh, District Narowal, Punjab, Pakistan.',
  addressShort: 'Shakargarh, District Narowal, Punjab, Pakistan.',
  addressQuery:
    'PSO Petrol Pump, Noorkot Road, Shakargarh, Narowal, Punjab, Pakistan',
  addressFallbackQuery: 'Shakargarh, Narowal, Punjab, Pakistan',
  workingHours: '24 Hours / 7 Days',
  workingHoursShort: '24/7',
  copyrightYear: new Date().getFullYear(),
  getWhatsAppUrl: (message?: string) => {
    const base = `https://wa.me/923091836174`;
    const text =
      message ||
      'Assalam-o-Alaikum TRUST FLOW PLUMBER, I would like to enquire about plumbing services.';
    return `${base}?text=${encodeURIComponent(text)}`;
  },
  getDirectionsUrl: (coords?: { lat: number; lng: number } | null) => {
    if (coords) {
      return `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`;
    }
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      'Main Shakargarh, Near PSO Petrol Pump, Noorkot Road, Tehsil Shakargarh, District Narowal, Punjab, Pakistan'
    )}`;
  },
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_plumber_1798647521861.jpg',
  alt: 'Professional plumber inspecting pressurized water supply manifold pipes and brass shutoff valves',
};

export const ABOUT_IMAGE = {
  src: '/src/assets/images/about_craftsmanship_1798647522136.jpg',
  alt: 'Plumbing technician tightening a brass compression fitting with a torque wrench on a residential water manifold',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'emergency-plumbing',
    number: '01',
    title: 'Emergency Plumbing',
    shortTitle: 'Emergency Repairs',
    description:
      'Water leakage, burst pipes and urgent plumbing repairs handled promptly to protect your property.',
    details: [
      'Active leak containment & shutoff valve repair',
      'Burst supply pipe replacement',
      'Urgent bathroom & kitchen fixture faults',
    ],
    image: '/src/assets/images/hero_plumber_1798647521861.jpg',
    imageAlt: 'Technician performing urgent valve and pipe inspection',
    iconKey: 'emergency',
  },
  {
    id: 'pipe-installation-repair',
    number: '02',
    title: 'Pipe Installation & Repair',
    shortTitle: 'Pipes & Fitting',
    description:
      'Water supply pipelines, pipe fitting and maintenance for durable, leak-resistant water distribution.',
    details: [
      'Hot & cold PPR and CPVC water supply lines',
      'Concealed wall piping & manifold layout',
      'Leak detection and joint re-sealing',
    ],
    image: '/src/assets/images/pipe_installation_1798647523173.jpg',
    imageAlt: 'Aligned green PPR and insulated supply pipelines with brass ball valves',
    iconKey: 'pipe',
  },
  {
    id: 'bathroom-installation',
    number: '03',
    title: 'Bathroom Installation',
    shortTitle: 'Bathroom Plumbing',
    description:
      'Complete bathroom plumbing, showers, taps and sanitary fittings finished neatly for everyday comfort.',
    details: [
      'Concealed shower mixers & rain shower sets',
      'Vanity basins, WC units & cistern fittings',
      'Floor drains and water-seal traps',
    ],
    image: '/src/assets/images/bathroom_installation_1798647523583.jpg',
    imageAlt: 'Completed modern bathroom installation with chrome shower and floating basin',
    iconKey: 'bathroom',
  },
  {
    id: 'drainage-sewerage',
    number: '04',
    title: 'Drainage & Sewerage',
    shortTitle: 'Drainage & Sewer',
    description:
      'Drain cleaning, blocked pipes and sewerage solutions to keep residential and commercial drains clear.',
    details: [
      'Blocked waste pipe & floor trap clearing',
      'Main sewerage line laying & slope correction',
      'Inspection chambers & grease trap connections',
    ],
    iconKey: 'drainage',
  },
  {
    id: 'water-tank-installation',
    number: '05',
    title: 'Water Tank Installation',
    shortTitle: 'Water Tanks',
    description:
      'Water storage tanks, connections and pipeline installations with clean inlet, outlet and overflow lines.',
    details: [
      'Overhead & underground tank plumbing',
      'Float valves, non-return valves & bypass lines',
      'Multi-tank balancing and cleanout drains',
    ],
    image: '/src/assets/images/water_tank_pump_1798647523232.jpg',
    imageAlt: 'Twin insulated rooftop water storage tanks connected to PPR piping',
    iconKey: 'tank',
  },
  {
    id: 'motor-water-pump',
    number: '06',
    title: 'Motor & Water Pump Installation',
    shortTitle: 'Motors & Pumps',
    description:
      'Water pump fitting, replacement and plumbing connections designed for steady household and building pressure.',
    details: [
      'Booster pumps & monoblock motor fitting',
      'Suction & delivery line check valves',
      'Pressure switch & tank auto-fill connections',
    ],
    iconKey: 'pump',
  },
  {
    id: 'commercial-plumbing',
    number: '07',
    title: 'Commercial Plumbing',
    shortTitle: 'Commercial Work',
    description:
      'Professional plumbing solutions for shops, offices and commercial buildings across Punjab.',
    details: [
      'Multi-floor water supply risers & headers',
      'Commercial washrooms & kitchen rough-ins',
      'Preventive pipe and valve maintenance',
    ],
    image: '/src/assets/images/commercial_plumbing_1798647524575.jpg',
    imageAlt: 'Commercial building pump room with pressurized headers and booster pumps',
    iconKey: 'commercial',
  },
  {
    id: 'large-plumbing-projects',
    number: '08',
    title: 'Large Plumbing Projects',
    shortTitle: 'Large Contracts',
    description:
      'Plumbing installation and infrastructure work for large projects and contracts throughout Pakistan.',
    details: [
      'Residential plazas, schools & institutional sites',
      'Complete sanitary, drainage & pumping packages',
      'Scheduled project execution & site coordination',
    ],
    iconKey: 'large',
  },
];

export const TRUST_POINTS = [
  {
    id: '247',
    title: 'Available 24/7',
    description:
      'Round-the-clock phone and WhatsApp response for urgent leaks, pipe faults and plumbing enquiries every day of the week.',
    iconKey: 'clock' as const,
  },
  {
    id: 'customer',
    title: 'Customer-Focused Service',
    description:
      'Clear explanations before work begins, respectful care for your home or workspace, and practical solutions built to last.',
    iconKey: 'users' as const,
  },
  {
    id: 'professional',
    title: 'Professional Plumbing Solutions',
    description:
      'Structured pipe layouts, neat valve placement, and dependable fittings across residential, commercial and utility systems.',
    iconKey: 'wrench' as const,
  },
  {
    id: 'punjab',
    title: 'Punjab-Wide Service Coverage',
    description:
      'Based in Shakargarh, District Narowal, serving customers across major cities and towns throughout Punjab.',
    iconKey: 'map' as const,
  },
  {
    id: 'projects',
    title: 'Large Project Handling',
    description:
      'Prepared to undertake full plumbing contracts and infrastructure work for commercial and large-scale sites across Pakistan.',
    iconKey: 'building' as const,
  },
  {
    id: 'communication',
    title: 'Reliable Communication',
    description:
      'Direct coordination with owner Usman Zulfiqar from initial phone call or site assessment through final handover.',
    iconKey: 'message' as const,
  },
];

export const PUNJAB_CITIES = [
  { name: 'Shakargarh', note: 'Main Base & Local Dispatch' },
  { name: 'Narowal', note: 'District Service Coverage' },
  { name: 'Lahore', note: 'Scheduled & Project Work' },
  { name: 'Gujranwala', note: 'Scheduled & Project Work' },
  { name: 'Sialkot', note: 'Scheduled & Project Work' },
  { name: 'Faisalabad', note: 'Scheduled & Project Work' },
  { name: 'Rawalpindi', note: 'Scheduled & Project Work' },
  { name: 'Multan', note: 'Scheduled & Project Work' },
  { name: 'Gujrat', note: 'Scheduled & Project Work' },
  { name: 'Sheikhupura', note: 'Scheduled & Project Work' },
  { name: 'Other Punjab Cities', note: 'Contact to Confirm Schedule' },
] as const;

export const GALLERY_CATEGORIES = [
  'All',
  'Bathroom Plumbing',
  'Water Pipe Installation',
  'Water Tank Installation',
  'Pump Installation',
  'Commercial Plumbing',
  'Large Plumbing Projects',
  'Pipe Fitting',
] as const;

export const DEFAULT_GALLERY_ITEMS: ProjectGalleryItem[] = [
  {
    id: 'gal-bathroom',
    title: 'Modern Bathroom Sanitary & Shower Setup',
    category: 'Bathroom Plumbing',
    locationLabel: 'Illustrative Showcase',
    description:
      'Concealed wall-mounted mixer valves, rain shower fitting, floating ceramic washbasin and neat floor drainage.',
    imageUrl: '/src/assets/images/bathroom_installation_1798647523583.jpg',
    imageAlt: 'Modern bathroom plumbing installation with chrome mixer taps and rain shower',
    isIllustrative: true,
  },
  {
    id: 'gal-pipes',
    title: 'Pressurized PPR & Insulated Supply Lines',
    category: 'Water Pipe Installation',
    locationLabel: 'Illustrative Showcase',
    description:
      'Level wall-mounted cold and hot water distribution pipes featuring brass ball valves, pressure gauge and steel brackets.',
    imageUrl: '/src/assets/images/pipe_installation_1798647523173.jpg',
    imageAlt: 'Green PPR and insulated hot/cold supply pipelines mounted on wall',
    isIllustrative: true,
  },
  {
    id: 'gal-tanks',
    title: 'Dual Rooftop Water Storage System',
    category: 'Water Tank Installation',
    locationLabel: 'Illustrative Showcase',
    description:
      'Insulated food-grade water storage tanks connected with balanced PPR inlets, outlet isolation valves and booster line.',
    imageUrl: '/src/assets/images/water_tank_pump_1798647523232.jpg',
    imageAlt: 'Two insulated overhead water tanks connected to PPR piping and pump',
    isIllustrative: true,
  },
  {
    id: 'gal-pump',
    title: 'Booster Motor & Pressure Vessel Fitting',
    category: 'Pump Installation',
    locationLabel: 'Illustrative Showcase',
    description:
      'Clean plinth-mounted water booster pump integrated with suction strainer, non-return valves and pressure gauge.',
    imageUrl: '/src/assets/images/water_tank_pump_1798647523232.jpg',
    imageAlt: 'Blue booster water pump motor and pressure tank installation',
    isIllustrative: true,
  },
  {
    id: 'gal-commercial',
    title: 'Commercial Building Mechanical Pump Room',
    category: 'Commercial Plumbing',
    locationLabel: 'Illustrative Showcase',
    description:
      'Multi-line pressurized distribution headers, isolation gate valves and booster pumps for commercial properties.',
    imageUrl: '/src/assets/images/commercial_plumbing_1798647524575.jpg',
    imageAlt: 'Commercial mechanical room with steel water headers and booster pumps',
    isIllustrative: true,
  },
  {
    id: 'gal-large',
    title: 'Large-Scale Plumbing Infrastructure Work',
    category: 'Large Plumbing Projects',
    locationLabel: 'Illustrative Showcase',
    description:
      'Structured mechanical piping and multi-zone pump systems suitable for large commercial contracts across Pakistan.',
    imageUrl: '/src/assets/images/commercial_plumbing_1798647524575.jpg',
    imageAlt: 'Large-scale commercial plumbing infrastructure with multi-pump headers',
    isIllustrative: true,
  },
  {
    id: 'gal-fitting',
    title: 'Precision Manifold & Brass Valve Fitting',
    category: 'Pipe Fitting',
    locationLabel: 'Illustrative Showcase',
    description:
      'Accurate torque tightening of brass compression fittings on hot and cold residential water distribution manifolds.',
    imageUrl: '/src/assets/images/about_craftsmanship_1798647522136.jpg',
    imageAlt: 'Plumber tightening brass manifold compression fitting with torque wrench',
    isIllustrative: true,
  },
];

export const DEFAULT_SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'sample-1',
    authorName: 'Sample Review Slot 1',
    roleOrCity: 'Residential Customer · Shakargarh',
    serviceUsed: 'Emergency Plumbing',
    comment:
      'Placeholder entry for demonstration only. Replace this sample slot with a verified customer review describing the leak repair, timeliness and workmanship.',
    rating: 5,
    dateLabel: 'Sample Entry',
    isSample: true,
  },
  {
    id: 'sample-2',
    authorName: 'Sample Review Slot 2',
    roleOrCity: 'Homeowner · Narowal',
    serviceUsed: 'Bathroom Installation',
    comment:
      'Placeholder entry for demonstration only. Add real customer feedback after completing a bathroom sanitary, shower and water supply installation.',
    rating: 5,
    dateLabel: 'Sample Entry',
    isSample: true,
  },
  {
    id: 'sample-3',
    authorName: 'Sample Review Slot 3',
    roleOrCity: 'Commercial Client · Punjab',
    serviceUsed: 'Commercial Plumbing',
    comment:
      'Placeholder entry for demonstration only. Use the owner review manager to publish genuine feedback from commercial and large project clients.',
    rating: 5,
    dateLabel: 'Sample Entry',
    isSample: true,
  },
];
