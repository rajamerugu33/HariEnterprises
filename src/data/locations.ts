// 30 Prime Locations Across OMR Chennai, Velachery & Nearby Areas
export interface PrimeLocation {
  name: string;
  responseMinutes: string;
  landmark?: string;
}

export const primeLocationsNearVelachery: PrimeLocation[] = [
  { name: 'OMR Chennai', responseMinutes: '30 Mins', landmark: 'Old Mahabalipuram Road IT Corridor' },
  { name: 'Perungudi', responseMinutes: '30 Mins', landmark: 'OMR Toll Gate / SRP Tools' },
  { name: 'Thoraipakkam', responseMinutes: '35 Mins', landmark: 'OMR 200ft Radial Road' },
  { name: 'Karapakkam', responseMinutes: '35 Mins', landmark: 'TCS Karapakkam / OMR' },
  { name: 'Sholinganallur', responseMinutes: '40 Mins', landmark: 'Sholinganallur Signal / OMR Hub' },
  { name: 'Semmencherry', responseMinutes: '40 Mins', landmark: 'Jeppiaar Nagar / OMR' },
  { name: 'Navalur', responseMinutes: '45 Mins', landmark: 'Marina Mall / OMR Main Road' },
  { name: 'Egattur', responseMinutes: '45 Mins', landmark: 'House of Hiranandani / OMR' },
  { name: 'Siruseri', responseMinutes: '45 Mins', landmark: 'SIPCOT IT Park / OMR' },
  { name: 'Padur', responseMinutes: '45 Mins', landmark: 'Hindustan University / OMR' },
  { name: 'Kelambakkam', responseMinutes: '50 Mins', landmark: 'OMR Junction / Vandalur Road' },
  { name: 'Taramani', responseMinutes: '35 Mins', landmark: 'TIDEL Park / OMR Start' },
  { name: 'Velachery', responseMinutes: '30 Mins', landmark: 'Phoenix Marketcity / 100ft Road' },
  { name: 'Madipakkam', responseMinutes: '30 Mins', landmark: 'Madipakkam Koot Road / Lake' },
  { name: 'Medavakkam', responseMinutes: '35 Mins', landmark: 'Medavakkam Junction' },
  { name: 'Pallikaranai', responseMinutes: '30 Mins', landmark: 'Marshland / Radial Road' },
  { name: 'Adyar', responseMinutes: '35 Mins', landmark: 'Adyar Depot / Gandhi Nagar' },
  { name: 'Besant Nagar', responseMinutes: '40 Mins', landmark: 'Elliot Beach / 6th Avenue' },
  { name: 'Thiruvanmiyur', responseMinutes: '35 Mins', landmark: 'Tidel Park / Beach Road' },
  { name: 'Guindy', responseMinutes: '35 Mins', landmark: 'Kathipara / Race Course' },
  { name: 'Nanganallur', responseMinutes: '35 Mins', landmark: 'Anjaneyar Temple / SBI Colony' },
  { name: 'Alandur', responseMinutes: '35 Mins', landmark: 'Asarkhana / Metro Station' },
  { name: 'Keelkattalai', responseMinutes: '35 Mins', landmark: 'Keelkattalai Signal' },
  { name: 'Kovilambakkam', responseMinutes: '35 Mins', landmark: '200ft Radial Road' },
  { name: 'Kottivakkam', responseMinutes: '35 Mins', landmark: 'ECR Sea Breeze Enclave' },
  { name: 'Palavakkam', responseMinutes: '40 Mins', landmark: 'ECR Beach Side' },
  { name: 'Neelankarai', responseMinutes: '40 Mins', landmark: 'Casagrand / ECR Villas' },
  { name: 'Chromepet', responseMinutes: '45 Mins', landmark: 'MIT Flyover / GST Road' },
  { name: 'Pallavaram', responseMinutes: '45 Mins', landmark: 'Radial Road / GST' },
  { name: 'Tambaram', responseMinutes: '50 Mins', landmark: 'East & West Tambaram' }
];

export const allChennaiLocalities = primeLocationsNearVelachery.map(l => l.name).sort();
