export interface LocationZone {
  zone: string;
  popularAreas: string[];
  description: string;
  landmarks: string[];
}

export const chennaiLocations: LocationZone[] = [
  {
    zone: 'OMR - IT Corridor & South Coastal',
    popularAreas: [
      'Perungudi',
      'Thoraipakkam',
      'Sholinganallur',
      'Navalur',
      'Siruseri',
      'Padur',
      'Kelambakkam',
      'Kandanchavadi',
      'Karapakkam',
      'Semmancheri'
    ],
    description: 'Same-day installation across major IT tech parks, Hiranandani Upscale, Olympia Opaline, Casagrand, and high-rise apartments along Rajiv Gandhi Salai (OMR).',
    landmarks: ['TCS Siruseri', 'Ascendas Tech Park', 'Tidel Park', 'Hiranandani']
  },
  {
    zone: 'ECR - Coastal Beach Road',
    popularAreas: [
      'Thiruvanmiyur',
      'Kottivakkam',
      'Palavakkam',
      'Neelankarai',
      'Injambakkam',
      'Akkarai',
      'Uthandi',
      'Kanathur',
      'Muttukadu'
    ],
    description: 'Marine-grade 316 invisible grills and corrosion-resistant HDPE safety nets for beach villas, sea-facing duplexes, and luxury residential projects along ECR.',
    landmarks: ['Thiruvanmiyur Beach', 'Mayajaal', 'VGP Golden Beach', 'Prarthana Beach']
  },
  {
    zone: 'South Chennai & Airport Corridor',
    popularAreas: [
      'Velachery',
      'Madipakkam',
      'Medavakkam',
      'Guindy',
      'Adyar',
      'Besant Nagar',
      'Mylapore',
      'Alwarpet',
      'RA Puram',
      'Nanganallur',
      'Keelkattalai',
      'Kovilambakkam'
    ],
    description: 'Fast 60-minute site inspection across Velachery, Phoenix Marketcity surroundings, Adyar river belt, and classic residential neighborhoods.',
    landmarks: ['Phoenix Marketcity', 'Guindy Race Course', 'Adyar Ananda Bhavan Hub', 'IIT Madras']
  },
  {
    zone: 'Central Chennai & Commercial Hub',
    popularAreas: [
      'T. Nagar',
      'Nungambakkam',
      'Kodambakkam',
      'Teynampet',
      'Chetpet',
      'Egmore',
      'Kilpauk',
      'Choolaimedu',
      'Triplicane',
      'Royapettah'
    ],
    description: 'High precision pigeon netting and balcony safety solutions for dense urban apartments, commercial high-rises, and heritage bungalows in Central Chennai.',
    landmarks: ['Panagal Park', 'Express Avenue', 'Apollo Hospitals Greams Road', 'Loyola College']
  },
  {
    zone: 'West Chennai & Porur Belt',
    popularAreas: [
      'Anna Nagar',
      'Mogappair East & West',
      'Nolambur',
      'Ambattur',
      'Porur',
      'Iyyappanthangal',
      'Ramapuram',
      'Koyambedu',
      'Vadapalani',
      'Valasaravakkam',
      'Poonamallee',
      'Manapakkam'
    ],
    description: 'Pigeon protection and child balcony safety nets for premium gated communities, DLF IT SEZ employees, and residential towers in West Chennai.',
    landmarks: ['Anna Nagar Tower', 'DLF Cybercity Porur', 'Vadapalani Murugan Temple', 'MIOT Hospital']
  },
  {
    zone: 'GST Road & Tambaram Zone',
    popularAreas: [
      'Tambaram (East & West)',
      'Chromepet',
      'Pallavaram',
      'Selaiyur',
      'Hasthinapuram',
      'Vandalur',
      'Guduvanchery',
      'Perungalathur',
      'Urapakkam',
      'Camp Road'
    ],
    description: 'Reliable safety netting and monkey protection nets for suburban residential layouts, university dorms, and townships along Grand Southern Trunk Road.',
    landmarks: ['Tambaram Railway Station', 'MEPZ Special Economic Zone', 'Vandalur Zoo', 'SRM University']
  },
  {
    zone: 'North Chennai & Industrial Hub',
    popularAreas: [
      'Kolathur',
      'Madhavaram',
      'Perambur',
      'Villivakkam',
      'Vyasarpadi',
      'Tiruvottiyur',
      'Tondiarpet',
      'Royapuram'
    ],
    description: 'Duct area safety nets, pigeon nets, and industrial warehouse fall protection across North Chennai industrial belts and modern townships.',
    landmarks: ['Perambur Loco Works', 'Madhavaram Milk Colony', 'Kolathur Lake', 'Retteri Junction']
  }
];

export const allChennaiLocalities = chennaiLocations.flatMap(l => l.popularAreas).sort();
