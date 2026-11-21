export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  warranty: string;
  material: string;
  badge?: string;
  image: string;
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
    shortDesc: 'Garware virgin nylon & HDPE netting ensuring 100% child and pet safety without blocking sunlight or coastal breeze in Chennai.',
    fullDesc: 'Hari Enterprises provides Chennai’s most reliable Balcony Safety Nets installed with Grade 316 marine stainless steel anchors. Built with 100% virgin polymer Garware materials, our balcony nets withstand Chennai’s coastal heat and strong winds while blending cleanly into high-rise apartment architecture.',
    features: [
      'Genuine Garware IS:5175 certified high-tensile nylon',
      'Tested to withstand up to 250 kg breaking load',
      'UV-stabilized for 10+ years against Chennai coastal heat',
      'Maintains 100% natural airflow and scenic panoramic view',
      'Custom millimeter fitting for all balcony curves and railings'
    ],
    warranty: '5 - 10 Years Warranty',
    material: 'Garware Monofilament 0.8mm - 2.5mm HDPE',
    image: '/images/balcony-safety-nets.webp',
    specifications: [
      { label: 'Mesh Size', value: '25mm / 30mm square aperture' },
      { label: 'Tensile Strength', value: '250 kg load tested' },
      { label: 'Fasteners', value: '316 Marine Stainless Steel anchor hooks' },
      { label: 'Durability', value: 'UV treated for coastal Chennai climate' },
      { label: 'Installation', value: 'Same-day completion (2 to 3 hours)' }
    ],
    benefits: [
      'Complete peace of mind for families with active toddlers and pets',
      'Stops clothes, toys, and accidental household items from falling',
      'Ultra-clean semi-transparent look from ground level',
      '100% rust-proof and weather-proof'
    ]
  },
  {
    id: 'pigeon-nets-for-balcony',
    slug: 'pigeon-nets-for-balcony',
    title: 'Pigeon & Anti-Bird Nets',
    shortDesc: 'Humane, transparent netting preventing pigeons from nesting on balconies, AC units, and window ledges without harming any birds.',
    fullDesc: 'Pigeon droppings carry disease-causing pathogens and foul odor in Chennai apartments. Hari Enterprises installs humane, non-injurious, UV-stabilized pigeon nets that permanently block bird entry while preserving your scenic balcony view and ventilation.',
    features: [
      '100% Humane & bird-friendly (No injury or entanglement)',
      'Permanent protection against acidic bird droppings',
      'Protects expensive AC outdoor units from feather clogging',
      'Ultra-thin transparent monofilament mesh',
      'Zero maintenance required once installed'
    ],
    warranty: '5 Years Replacement Warranty',
    material: 'UV-Treated Garware High-Density Nylon',
    image: '/images/pigeon-nets.webp',
    specifications: [
      { label: 'Mesh Aperture', value: '25mm (Stops pigeons & small birds)' },
      { label: 'Mesh Color', value: 'Transparent Pearl / Soft White' },
      { label: 'UV Resistance', value: '10,000+ hours solar UV protection' },
      { label: 'Anchoring', value: 'Stainless steel eye-bolts with lead anchors' },
      { label: 'Cleaning', value: 'Easily washable with water spray' }
    ],
    benefits: [
      'Eliminates foul bird odor, parasitic bird mites, and health hazards',
      'Keeps balcony tiles and plants clean and hygienic',
      'Protects AC inverter outdoor units from damage',
      'Maintains clean airflow and bright natural sunlight'
    ]
  },
  {
    id: 'invisible-grills',
    slug: 'invisible-grills',
    title: 'Invisible Grills (Grade 316)',
    shortDesc: 'Ultra-modern 316 Marine Grade stainless steel cables with 400kg+ tensile strength for panoramic, unblocked Chennai skyline views.',
    fullDesc: 'Upgrade your high-rise flat into a modern architectural luxury. Hari Enterprises Invisible Grills are engineered with imported Grade 316 Marine Stainless Steel cables encased in transparent protective nylon. They provide child safety with 400kg+ tensile strength without the heavy cage feeling of iron grills.',
    features: [
      'Grade 316 Marine Stainless Steel (Never rusts in coastal air)',
      'Tensile breaking strength exceeding 400+ kg per cable',
      'Clear nylon sheath for smooth child-safe touch',
      'Unobstructed 180-degree panoramic skyline and sea view',
      'Quick emergency cutting mechanism for fire safety'
    ],
    warranty: '10 Years Replacement Warranty',
    material: '316 Marine Stainless Steel (2.5mm / 3.0mm)',
    image: '/images/invisible-grills.webp',
    specifications: [
      { label: 'Cable Diameter', value: '2.5mm / 3.0mm coated steel' },
      { label: 'Cable Gap', value: '2 inches (50mm) / 3 inches (75mm)' },
      { label: 'Frame Channel', value: 'Heavy Duty Anodized Aluminum' },
      { label: 'Corrosion Class', value: 'Grade 316 Marine (Sea breeze immune)' },
      { label: 'Orientation', value: 'Vertical or Horizontal layout' }
    ],
    benefits: [
      'Eliminates the dark cage feeling of traditional iron grills',
      'Permits 100% natural sunlight and fresh Chennai sea air',
      'Enhances the resale value and elegance of your apartment',
      'Child and pet safe spacing'
    ]
  },
  {
    id: 'children-safety-nets',
    slug: 'children-safety-nets',
    title: 'Children & Pet Safety Nets',
    shortDesc: 'Reinforced double-knotted braided polymer nets bridging railing gaps to prevent toddler and pet fall accidents.',
    fullDesc: 'Modern Chennai apartment railings often have hazardous gaps. Hari Enterprises installs heavy-duty child safety nets designed specifically to prevent children and pets from slipping through railings, backed by certified impact load testing.',
    features: [
      'Tested for active child bounce impact loads',
      'Reinforced double-knotting prevents twine slippage',
      'Zero sharp metal edges or abrasive surfaces',
      'Chew-resistant virgin polymer for cats and dogs',
      'Clean border finishing matching balcony woodwork'
    ],
    warranty: '7 Years Warranty',
    material: 'Multi-strand Braided Virgin Polymer',
    image: '/images/children-safety-nets.webp',
    specifications: [
      { label: 'Tear Resistance', value: 'Exceeds 300 kg force' },
      { label: 'Border Rope', value: '12mm double-braided perimeter rope' },
      { label: 'Toxicity', value: '100% Non-toxic food-safe grade' },
      { label: 'Color', value: 'Translucent White / Soft Sand' }
    ],
    benefits: [
      'Children can play freely on the balcony with full peace of mind',
      'Protects pets from slipping through wide railing bars',
      'Clean, aesthetic installation without wall damage'
    ]
  },
  {
    id: 'cricket-practice-nets',
    slug: 'cricket-practice-nets',
    title: 'Box Cricket Practice & Sports Nets',
    shortDesc: 'Heavy-duty box cricket turf enclosures, practice pitches, and sports cage nets for apartments, academies, and sports grounds in Chennai.',
    fullDesc: 'Hari Enterprises fabricates tournament-grade box cricket practice pitches, turf box enclosures, and multi-sport cage netting across Chennai. Using high-impact twisted polyethylene, our nets absorb heavy cricket ball strikes without sagging.',
    features: [
      'High impact absorption for genuine leather cricket balls',
      'Heavy-duty boundary ropes with turnbuckles for tight tension',
      'Custom GI pipe structural frame fabrication',
      'Suitable for outdoor box turf, open grounds, and sports setups',
      'UV treated to withstand intense Chennai sunlight'
    ],
    warranty: '5 Years Warranty',
    material: 'High-Density Polyethylene Twisted Filament',
    image: '/images/cricket-practice-nets.webp',
    specifications: [
      { label: 'Twine Thickness', value: '2.0mm / 2.5mm / 3.0mm' },
      { label: 'Mesh Pattern', value: 'Square 40mm / 45mm' },
      { label: 'Support Frame', value: 'GI Pipes / Wire ropes / Pulleys' },
      { label: 'Usage', value: 'Leather cricket ball, tennis ball' }
    ],
    benefits: [
      'Practice cricket safely in a professional box turf enclosure without losing balls',
      'Safe sports environment for society children',
      'Durable, weather-proof build that lasts for years'
    ]
  },
  {
    id: 'duct-area-safety-nets',
    slug: 'duct-area-safety-nets',
    title: 'Duct Area & Building Shaft Nets',
    shortDesc: 'Heavy-duty safety nets covering open plumbing shafts and utility voids in Chennai gated communities and societies.',
    fullDesc: 'Open duct areas and plumbing shafts in Chennai towers present severe fall hazards and attract pigeon infestation. Hari Enterprises installs industrial-strength duct safety nets horizontally and vertically to safeguard maintenance workers and block pests.',
    features: [
      'Prevents maintenance staff or residents from falling into open shafts',
      'Stops trash, dead birds, and debris accumulation in deep shafts',
      'Blocks pigeons and rodents from entering bathroom exhaust areas',
      'Allows unobstructed ventilation and plumbing access',
      'Compliant with residential welfare association (RWA) guidelines'
    ],
    warranty: '5 - 8 Years Warranty',
    material: 'Garware Heavy Industrial Polyamide / HDPE',
    image: '/images/duct-area-safety-nets.webp',
    specifications: [
      { label: 'Load Rating', value: 'Horizontal fall arrest up to 200 kg' },
      { label: 'Anchor System', value: 'Heavy Duty Expansion Anchor Bolts' },
      { label: 'Ventilation', value: '100% Free natural airflow' },
      { label: 'Mesh Gauge', value: '30mm / 40mm industrial gauge' }
    ],
    benefits: [
      'Saves societies heavy recurring costs in shaft cleaning',
      'Ensures worker safety during plumbing and exterior painting',
      'Keeps the entire apartment complex clean and pest-free'
    ]
  },
  {
    id: 'cloth-drying-hangers',
    slug: 'cloth-drying-hangers',
    title: 'Ceiling Cloth Drying Hangers',
    shortDesc: 'Space-saving ceiling-mounted stainless steel pulley cloth drying hangers for apartments and balconies across Chennai.',
    fullDesc: 'Upgrade your apartment balcony with Hari Enterprises heavy-duty Ceiling Cloth Drying Hangers. Engineered with 100% rust-proof Grade 304 stainless steel pipes and high-durability nylon pulley ropes, each pipe operates individually so you can easily pull down, hang wet clothes, and pull back up to the ceiling without losing floor space or balcony aesthetics.',
    features: [
      '100% Rust-proof Grade 304 Stainless Steel pipes',
      'Individual pulley mechanism for smooth up-and-down operation',
      'Heavy load bearing capacity: up to 25 kg per pipe',
      'Frees up 100% balcony floor space and keeps clothes dry faster',
      'Weather-proof nylon ropes with brass/nylon pulley wheels'
    ],
    warranty: '3 - 5 Years Warranty',
    material: 'Grade 304 Stainless Steel & Heavy Duty Nylon Pulleys',
    image: '/images/cloth-drying-hangers.webp',
    specifications: [
      { label: 'Pipe Material', value: 'Grade 304 Rust-Proof Stainless Steel' },
      { label: 'Configuration', value: '4 / 6 / 8 Individual Pulley Pipes' },
      { label: 'Pipe Length', value: '4ft / 5ft / 6ft / 7ft / 8ft custom sizes' },
      { label: 'Rope System', value: 'UV-resistant high-tensile braided nylon cord' },
      { label: 'Mounting Type', value: 'Ceiling mounted with heavy-duty metal anchor fasteners' }
    ],
    benefits: [
      '100% floor-free balcony space for relaxation and plants',
      'Takes advantage of natural ceiling warmth for quicker drying',
      'Easy to operate for elders and homemakers without reaching high',
      'Aesthetic, clutter-free look for modern Chennai apartments'
    ]
  },
  {
    id: 'staircase-safety-nets',
    slug: 'staircase-safety-nets',
    title: 'Staircase & Open Terrace Nets',
    shortDesc: 'Protective vertical netting for open spiral staircases, duplex interior cutouts, shopping malls, and school stairwells.',
    fullDesc: 'Duplex villas, schools, and modern apartments often have open well staircases with dangerous drops. Hari Enterprises designs elegant, tailor-made staircase safety nets that seamlessly blend with interior woodwork and balustrades.',
    features: [
      'Protects young children and elders from falling through staircase gaps',
      'Custom styled with neat borders matching interior decoration',
      'Zero obstruction to movement or staircase lighting',
      'Tightly tensioned so children cannot push their heads through',
      'Clean installation without damaging marble or wood'
    ],
    warranty: '5 Years Warranty',
    material: 'Soft-touch Virgin Nylon Monofilament',
    image: '/images/staircase-safety-nets.webp',
    specifications: [
      { label: 'Impact Absorption', value: '180 kg tested' },
      { label: 'Finish', value: 'Sleek Transparent / Pearl White' },
      { label: 'Hardware', value: 'Concealed anchor clips' }
    ],
    benefits: [
      'Total safety for children and seniors navigating staircases',
      'Preserves modern open-concept architectural aesthetics',
      'Fast, clean, dust-free installation'
    ]
  }
];
