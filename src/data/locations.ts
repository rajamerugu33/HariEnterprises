// 25-28 Prime Locations Near Velachery & South Chennai
export interface PrimeLocation {
  name: string;
  responseMinutes: string;
  landmark?: string;
}

export const primeLocationsNearVelachery: PrimeLocation[] = [
  { name: 'Velachery', responseMinutes: '30 Mins', landmark: 'Phoenix Marketcity / 100ft Road' },
  { name: 'Madipakkam', responseMinutes: '30 Mins', landmark: 'Madipakkam Koot Road / Lake' },
  { name: 'Medavakkam', responseMinutes: '35 Mins', landmark: 'Medavakkam Junction' },
  { name: 'Pallikaranai', responseMinutes: '30 Mins', landmark: 'Marshland / Radial Road' },
  { name: 'Adyar', responseMinutes: '35 Mins', landmark: 'Adyar Depot / Gandhi Nagar' },
  { name: 'Besant Nagar', responseMinutes: '40 Mins', landmark: 'Elliot Beach / 6th Avenue' },
  { name: 'Thiruvanmiyur', responseMinutes: '35 Mins', landmark: 'Tidel Park / Beach Road' },
  { name: 'Guindy', responseMinutes: '35 Mins', landmark: 'Kathipara / Race Course' },
  { name: 'Perungudi', responseMinutes: '30 Mins', landmark: 'OMR Toll Gate / SRP Tools' },
  { name: 'Thoraipakkam', responseMinutes: '35 Mins', landmark: 'OMR 200ft Radial Road' },
  { name: 'Sholinganallur', responseMinutes: '45 Mins', landmark: 'Sholinganallur Signal / Tech Hub' },
  { name: 'Nanganallur', responseMinutes: '35 Mins', landmark: 'Anjaneyar Temple / SBI Colony' },
  { name: 'Alandur', responseMinutes: '35 Mins', landmark: 'Asarkhana / Metro Station' },
  { name: 'Keelkattalai', responseMinutes: '35 Mins', landmark: 'Keelkattalai Signal' },
  { name: 'Kovilambakkam', responseMinutes: '35 Mins', landmark: '200ft Radial Road' },
  { name: 'Kotturpuram', responseMinutes: '40 Mins', landmark: 'Anna Centenary Library' },
  { name: 'Saidapet', responseMinutes: '40 Mins', landmark: 'Saidapet Court / Anna Salai' },
  { name: 'Mylapore', responseMinutes: '45 Mins', landmark: 'Kapaleeshwarar Temple / Luz' },
  { name: 'Alwarpet', responseMinutes: '45 Mins', landmark: 'TTK Road / Eldams Road' },
  { name: 'RA Puram', responseMinutes: '45 Mins', landmark: 'Greenways Road / Chamiers Road' },
  { name: 'T. Nagar', responseMinutes: '45 Mins', landmark: 'Panagal Park / Usman Road' },
  { name: 'Kottivakkam', responseMinutes: '35 Mins', landmark: 'ECR Sea Breeze Enclave' },
  { name: 'Palavakkam', responseMinutes: '40 Mins', landmark: 'ECR Beach Side' },
  { name: 'Neelankarai', responseMinutes: '40 Mins', landmark: 'Casagrand / ECR Villas' },
  { name: 'Karapakkam', responseMinutes: '40 Mins', landmark: 'TCS Karapakkam / OMR' },
  { name: 'Chromepet', responseMinutes: '45 Mins', landmark: 'MIT Flyover / GST Road' },
  { name: 'Pallavaram', responseMinutes: '45 Mins', landmark: 'Radial Road / GST' },
  { name: 'Tambaram', responseMinutes: '50 Mins', landmark: 'East & West Tambaram' }
];

export const allChennaiLocalities = primeLocationsNearVelachery.map(l => l.name).sort();
