export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  material: string;
  badge?: string;
  image: string;
  width: number;
  height: number;
  specifications: {
    label: string;
    value: string;
  }[];
  benefits: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: 'balcony-safety-nets',
    slug: 'balcony-safety-nets',
    title: 'Balcony Safety Nets',
    shortDesc: 'UV-stabilized Garware nylon and HDPE netting for dependable child and pet safety without obstructing daylight or coastal airflow.',
    fullDesc: 'Hari Enterprises installs high-tensile Garware Balcony Safety Nets anchored with Grade 316 marine stainless steel fasteners. Designed for Chennai apartments and high-rise residences, the transparent polymer mesh resists UV heat and coastal humidity while blending neatly with modern architecture.',
    features: [
      'Garware IS:5175 grade high-tensile nylon & HDPE mesh',
      'Engineered for high breaking load resistance',
      'UV-stabilized for coastal heat and sunlight exposure',
      'Preserves natural ventilation and panoramic skyline views',
      'Custom-fitted to balcony curves, railings, and parapets'
    ],
    material: 'Garware Monofilament 0.8mm – 2.5mm HDPE',
    image: '/images/balcony-safety-nets.webp',
    width: 768,
    height: 1024,
    specifications: [
      { label: 'Mesh Size', value: '25mm / 30mm square aperture' },
      { label: 'Fasteners', value: 'Grade 316 Marine Stainless Steel anchor hooks' },
      { label: 'UV Protection', value: 'UV-stabilized polymer for coastal Chennai weather' },
      { label: 'Fitting Method', value: 'Custom perimeter wire & tensioned anchoring' },
      { label: 'Site Survey', value: 'Free doorstep measurement & material samples' }
    ],
    benefits: [
      'Added peace of mind for families with active toddlers and pets',
      'Helps prevent accidental drops of clothes, toys, and household items',
      'Discreet, semi-transparent profile from exterior ground level',
      'Weather-resistant and corrosion-resistant stainless steel hardware'
    ]
  },
  {
    id: 'pigeon-nets-for-balcony',
    slug: 'pigeon-nets-for-balcony',
    title: 'Pigeon & Anti-Bird Nets',
    shortDesc: 'Humane, discreet netting that blocks pigeons from nesting on balconies, AC units, and window ledges without harming birds.',
    fullDesc: 'Pigeon droppings and nesting debris create hygiene concerns on balconies and outdoor AC ledges. Hari Enterprises installs humane, non-injurious, UV-stabilized anti-bird nets that block bird entry cleanly while maintaining full natural light and fresh air.',
    features: [
      'Humane, non-injurious barrier (no entanglement)',
      'Protects balconies and railings from acidic bird droppings',
      'Shields outdoor AC units from feathers and nesting debris',
      'Fine, low-visibility monofilament mesh profile',
      'Washable and low-maintenance architectural finish'
    ],
    material: 'UV-Treated Garware High-Density Nylon',
    image: '/images/pigeon-nets.webp',
    width: 768,
    height: 1024,
    specifications: [
      { label: 'Mesh Aperture', value: '25mm (blocks pigeons and small birds)' },
      { label: 'Mesh Finish', value: 'Translucent Pearl / Neutral Tint' },
      { label: 'UV Resistance', value: 'Solar UV stabilized monofilament' },
      { label: 'Anchoring', value: 'Stainless steel eye-bolts with wall plugs' },
      { label: 'Maintenance', value: 'Easily washable with water spray' }
    ],
    benefits: [
      'Helps eliminate bird droppings, mites, and unpleasant odors',
      'Keeps balcony floors, planters, and drying zones hygienic',
      'Protects split AC outdoor condensers from nesting damage',
      'Allows uninterrupted natural daylight and cross-ventilation'
    ]
  },
  {
    id: 'invisible-grills',
    slug: 'invisible-grills',
    title: 'Invisible Grills (Grade 316)',
    shortDesc: 'Architectural Grade 316 marine stainless steel cable systems delivering high-rise safety with unobstructed skyline views.',
    fullDesc: 'Designed for contemporary apartments and sea-facing balconies, Hari Enterprises Invisible Grills combine Grade 316 marine-grade stainless steel cables with protective nylon sleeving and heavy-duty anodized aluminum tracks—replacing bulky iron bars with a clean, open aesthetic.',
    features: [
      'Grade 316 marine stainless steel built for coastal humidity',
      'High-tensile tensioned cable architecture',
      'Protective clear nylon sleeve for a smooth, child-safe touch',
      'Unobstructed 180-degree daylight and exterior views',
      'Quick-release cutting access for emergency preparedness'
    ],
    material: 'Grade 316 Marine Stainless Steel (2.5mm / 3.0mm)',
    image: '/images/invisible-grills.webp',
    width: 768,
    height: 1024,
    specifications: [
      { label: 'Cable Diameter', value: '2.5mm / 3.0mm nylon-coated steel' },
      { label: 'Cable Spacing', value: '2 inches (50mm) / 3 inches (75mm)' },
      { label: 'Frame Channel', value: 'Heavy-Duty Anodized Aluminum Track' },
      { label: 'Steel Grade', value: 'Grade 316 Marine Stainless Steel' },
      { label: 'Orientation', value: 'Vertical or Horizontal custom layout' }
    ],
    benefits: [
      'Replaces heavy, cage-like iron grilles with sleek vertical cables',
      'Permits maximum natural light and coastal breeze',
      'Maintains exterior building elevation and modern architectural lines',
      'Precision spacing tailored for children and apartment pets'
    ]
  },
  {
    id: 'children-safety-nets',
    slug: 'children-safety-nets',
    title: 'Children & Pet Safety Nets',
    shortDesc: 'Reinforced double-knotted polymer netting bridging wide balcony railing gaps to safeguard young children and pets.',
    fullDesc: 'Contemporary apartment railings and sit-outs often leave wide vertical or horizontal gaps. Hari Enterprises installs reinforced child and pet safety nets engineered with tightly tensioned perimeter ropes to close off hazardous openings cleanly.',
    features: [
      'Heavy-load polymer mesh for reliable fall protection',
      'Reinforced double-knotting resists twine shifting',
      'Smooth polymer finish with zero sharp metal edges',
      'Durable virgin polymer suited for cats and dogs',
      'Neat border finishing tailored to balcony woodwork & railings'
    ],
    material: 'Multi-Strand Braided Virgin Polymer',
    image: '/images/children-safety-nets.webp',
    width: 768,
    height: 1024,
    specifications: [
      { label: 'Construction', value: 'Multi-strand double-knotted virgin polymer' },
      { label: 'Border Rope', value: 'Reinforced braided perimeter cord' },
      { label: 'Finish', value: 'Non-toxic, smooth polymer strands' },
      { label: 'Color Options', value: 'Translucent White / Soft Sand' }
    ],
    benefits: [
      'Safer balcony play space for toddlers and young children',
      'Helps prevent cats and small pets from slipping through railings',
      'Discreet, tensioned finish without cluttering the balcony'
    ]
  },
  {
    id: 'cricket-practice-nets',
    slug: 'cricket-practice-nets',
    title: 'Box Cricket Practice & Sports Nets',
    shortDesc: 'Heavy-duty box cricket turf enclosures, practice pitches, and multi-sport cage nets for grounds, academies, and terraces.',
    fullDesc: 'Hari Enterprises fabricates sturdy box cricket enclosures, practice pitches, and multi-sport containment nets across Chennai. Constructed with thick twisted HDPE twine and tensioned perimeter support, the enclosures absorb heavy ball impact without sagging.',
    features: [
      'Impact-resistant twisted HDPE mesh for leather & tennis balls',
      'Heavy-duty boundary ropes with turnbuckles for tight tension',
      'Custom GI pipe structural framing options',
      'Suited for rooftop box turf, residential layouts & academies',
      'UV-treated filament for continuous outdoor exposure'
    ],
    material: 'High-Density Polyethylene Twisted Filament',
    image: '/images/cricket-practice-nets.webp',
    width: 1024,
    height: 935,
    specifications: [
      { label: 'Twine Thickness', value: '2.0mm / 2.5mm / 3.0mm' },
      { label: 'Mesh Pattern', value: 'Square 40mm / 45mm' },
      { label: 'Support Structure', value: 'GI Pipes / Wire Ropes / Pulleys' },
      { label: 'Application', value: 'Leather ball & tennis ball practice setups' }
    ],
    benefits: [
      'Contained practice environment without losing balls outside the turf',
      'Organized sports enclosure for apartment communities and schools',
      'Weather-resistant outdoor construction built for year-round play'
    ]
  },
  {
    id: 'duct-area-safety-nets',
    slug: 'duct-area-safety-nets',
    title: 'Duct Area & Building Safety Nets',
    shortDesc: 'Industrial-grade safety nets covering open apartment balconies, exterior elevations, plumbing shafts, and vertical utility voids in multi-storey buildings.',
    fullDesc: 'Open service ducts, balconies, and utility shafts in multi-storey buildings pose fall hazards and attract pigeons and debris. Hari Enterprises installs heavy-duty horizontal and vertical building safety netting to secure open elevations and shafts while keeping airflow unobstructed.',
    features: [
      'Secures open shafts and multi-floor elevations safely',
      'Helps prevent debris, litter, and bird nesting inside voids',
      'Blocks pigeons from entering utility exhaust openings',
      'Maintains 100% ventilation and daylight across buildings',
      'Suited for apartment associations and commercial towers'
    ],
    material: 'Garware Heavy Industrial Polyamide / HDPE',
    image: '/images/duct-area-safety-nets.webp',
    width: 675,
    height: 1024,
    specifications: [
      { label: 'Mounting Pattern', value: 'Horizontal & vertical void tensioning' },
      { label: 'Anchor System', value: 'Heavy-duty stainless expansion anchor bolts' },
      { label: 'Ventilation', value: 'Full unobstructed air circulation' },
      { label: 'Mesh Gauge', value: '30mm / 40mm heavy industrial gauge' }
    ],
    benefits: [
      'Reduces recurring shaft cleaning effort for housing societies',
      'Improves safety for maintenance teams working near utility voids',
      'Keeps exhaust and plumbing corridors cleaner and bird-free'
    ]
  },
  {
    id: 'cloth-drying-hangers',
    slug: 'cloth-drying-hangers',
    title: 'Ceiling Cloth Drying Hangers',
    shortDesc: 'Space-saving ceiling-mounted Grade 304 stainless steel pulley cloth drying systems for modern apartment balconies.',
    fullDesc: 'Reclaim valuable balcony floor space with Hari Enterprises Ceiling Cloth Drying Hangers. Built with rust-resistant Grade 304 stainless steel rods and smooth individual pulley ropes, each rod lowers independently for effortless loading and lifts cleanly out of the way.',
    features: [
      'Rust-resistant Grade 304 stainless steel drying rods',
      'Independent pulley system for individual rod lowering',
      'Compact ceiling installation frees up 100% floor area',
      'Braided high-tensile nylon cords with durable pulleys',
      'Available in custom lengths tailored to balcony dimensions'
    ],
    material: 'Grade 304 Stainless Steel & Braided Nylon Pulleys',
    image: '/images/cloth-drying-hangers.webp',
    width: 576,
    height: 1024,
    specifications: [
      { label: 'Rod Material', value: 'Grade 304 Stainless Steel pipes' },
      { label: 'Configurations', value: '4 / 6 / 8 Individual Pulley Rods' },
      { label: 'Rod Lengths', value: '4ft / 5ft / 6ft / 7ft / 8ft custom options' },
      { label: 'Cord System', value: 'UV-resistant braided nylon pulley rope' },
      { label: 'Mounting', value: 'Ceiling-anchored metal brackets' }
    ],
    benefits: [
      'Leaves balcony floor open for seating, plants, and movement',
      'Elevates laundry toward warm ceiling airflow for faster drying',
      'Smooth, effortless pulley operation suitable for daily family use',
      'Clean, organized appearance inside modern residential balconies'
    ]
  },
  {
    id: 'staircase-safety-nets',
    slug: 'staircase-safety-nets',
    title: 'Staircase & Open Terrace Nets',
    shortDesc: 'Architectural vertical safety netting for open spiral staircases, duplex interiors, schools, and rooftop terraces.',
    fullDesc: 'Duplex residences, schools, and open-plan interiors with open staircases or rooftop terraces benefit from unobtrusive vertical barrier netting. Hari Enterprises custom-fits staircase nets neatly alongside timber, glass, or steel balustrades.',
    features: [
      'Protects children and elders around open stairwell drops',
      'Clean border detailing tailored to interior finishes',
      'Maintains natural interior light and open sightlines',
      'Tightly tensioned vertical span to close open gaps',
      'Careful installation protecting marble, tile, and wood surfaces'
    ],
    material: 'Soft-Touch Virgin Nylon Monofilament',
    image: '/images/staircase-safety-nets.webp',
    width: 935,
    height: 1024,
    specifications: [
      { label: 'Finish', value: 'Sleek Transparent / Neutral White' },
      { label: 'Hardware', value: 'Discreet concealed anchor clips' },
      { label: 'Application', value: 'Duplex stairwells, atriums, open terraces' }
    ],
    benefits: [
      'Added safety for children and elders navigating multi-level stairs',
      'Preserves open-concept architectural sightlines and daylight',
      'Clean, dust-controlled installation in finished interiors'
    ]
  }
];
