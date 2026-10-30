export interface Testimonial {
  id: string;
  name: string;
  society: string;
  locality: string;
  rating: number;
  service: string;
  review: string;
  date: string;
  avatar: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: 't-1',
    name: 'Senthil Kumaran',
    society: 'Casagrand Supremus',
    locality: 'Thalambur / OMR, Chennai',
    rating: 5,
    service: 'Balcony Safety Nets & Pigeon Nets',
    review: 'Hari Enterprises provided exceptional service for our 12th-floor balcony. Pigeons were a huge nuisance for months. The technician reached within 45 minutes of my call, showed genuine Garware sample netting, and finished the installation in under 2 hours. Very clean work, no damage to tiles. Highly recommend them!',
    date: 'March 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't-2',
    name: 'Kavitha Ramachandran',
    society: 'Hiranandani Upscale',
    locality: 'Egattur / OMR, Chennai',
    rating: 5,
    service: 'Invisible Grills (Grade 316)',
    review: 'We wanted unobstructed views of the Muttukadu backwaters while keeping our 3-year-old child completely safe. The invisible grills installed by Hari Enterprises are ultra-premium! Grade 316 stainless steel with beautiful aluminum tracks. The peach-pink finish of their customer service and prompt delivery was outstanding.',
    date: 'February 2026',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't-3',
    name: 'Rajesh Venkat',
    society: 'Appaswamy Trellis',
    locality: 'Vadapalani, Chennai',
    rating: 5,
    service: 'Children Safety Nets',
    review: 'Total peace of mind. The net tension is rock solid, and they used heavy-duty stainless steel fasteners. The pricing was completely transparent per square foot without any hidden charges or inspection fees. Best safety net contractor in Chennai!',
    date: 'January 2026',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't-4',
    name: 'Divya & Anand Subramanian',
    society: 'Prestige Courtyards',
    locality: 'Sholinganallur, Chennai',
    rating: 5,
    service: 'Balcony & AC Duct Pigeon Nets',
    review: 'Pigeon droppings were ruining our split AC and balcony garden. Hari Enterprises team did a neat invisible net job. From ground level, you cannot even see the nets! Courteous technicians who cleaned up completely after drilling.',
    date: 'February 2026',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 't-5',
    name: 'Muruganandam P.',
    society: 'Radiance Blossom',
    locality: 'Porur / Iyyappanthangal, Chennai',
    rating: 5,
    service: 'Cricket Practice Net & Box Turf',
    review: 'Installed a rooftop cricket practice box for our society children. Heavy gauge twisted polyethylene net with strong GI pole structure. Even full-speed leather ball hits don’t cause any slack. Excellent 5-year warranty card provided.',
    date: 'March 2026',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80'
  }
];
