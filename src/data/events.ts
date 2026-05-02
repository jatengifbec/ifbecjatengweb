export interface EventItem {
  slug: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  featured: boolean;
  status: 'upcoming' | 'ongoing' | 'completed';
  registrationOpen: boolean;
}

export const events: EventItem[] = [
  {
    slug: 'mixology-competition-2026',
    title: 'IFBEC JATENG Mixology Competition 2026',
    date: '2026-06-15',
    time: '09:00 - 17:00 WIB',
    venue: 'Grand Ballroom, Hotel Tentrem',
    city: 'Semarang',
    category: 'Competition',
    description:
      'Annual mixology competition bringing together the best bartenders and beverage professionals across Central Java to showcase creative cocktail and mocktail artistry.',
    longDescription:
      'The IFBEC JATENG Mixology Competition is the premier beverage competition in Central Java. This annual event brings together bartenders, beverage directors, and F&B professionals to compete in creative cocktail and mocktail categories. Participants gain exposure to industry leaders, judges from top hospitality brands, and networking opportunities with venue operators across the region.',
    image: '/images/events/mixology-competition.jpg',
    featured: true,
    status: 'upcoming',
    registrationOpen: true,
  },
  {
    slug: 'industry-gathering-q3-2026',
    title: 'F&B Industry Gathering Q3 2026',
    date: '2026-07-20',
    time: '18:00 - 21:00 WIB',
    venue: 'Rooftop Lounge, The Axana Hotel',
    city: 'Semarang',
    category: 'Networking',
    description:
      'Quarterly gathering for F&B executives, venue operators, and brand partners to connect, share insights, and explore collaboration opportunities.',
    longDescription:
      'The quarterly F&B Industry Gathering is one of IFBEC JATENG signature programs. Each session brings together key players in the Central Java hospitality ecosystem for an evening of structured networking, industry updates, and collaborative discussion. Past gatherings have led to new brand partnerships, venue collaborations, and professional mentorship connections.',
    image: '/images/events/industry-gathering.jpg',
    featured: false,
    status: 'upcoming',
    registrationOpen: true,
  },
  {
    slug: 'venue-visit-solo-2026',
    title: 'Venue Visit: Solo Culinary Scene',
    date: '2026-08-10',
    time: '10:00 - 16:00 WIB',
    venue: 'Various Venues',
    city: 'Solo',
    category: 'Venue Visit',
    description:
      'Guided venue tour exploring the growing culinary and hospitality scene in Solo, visiting selected restaurants, cafes, and hotel F&B operations.',
    longDescription:
      'IFBEC JATENG Venue Visit program takes members on curated tours to explore emerging and established F&B venues across Central Java. This edition focuses on the Solo culinary scene, visiting innovative restaurants, specialty cafes, and hotel F&B operations to learn about their concepts, operations, and growth strategies.',
    image: '/images/events/venue-visit.jpg',
    featured: false,
    status: 'upcoming',
    registrationOpen: false,
  },
  {
    slug: 'professional-sharing-session-may-2026',
    title: 'Professional Sharing: Building an F&B Brand',
    date: '2026-05-25',
    time: '14:00 - 17:00 WIB',
    venue: 'Co-working Space, Kota Lama',
    city: 'Semarang',
    category: 'Knowledge Sharing',
    description:
      'Expert-led session on building and scaling F&B brands in the Central Java market, featuring case studies from local and national brand builders.',
    longDescription:
      'This Professional Sharing Session features experienced F&B brand builders sharing real-world insights on launching, scaling, and sustaining food and beverage brands. The session covers brand positioning, operational scaling, partnership strategies, and the unique challenges of building brands in the Central Java market.',
    image: '/images/events/sharing-session.jpg',
    featured: false,
    status: 'upcoming',
    registrationOpen: true,
  },
];

export function getUpcomingEvents(): EventItem[] {
  return events.filter((e) => e.status === 'upcoming');
}

export function getFeaturedEvent(): EventItem | undefined {
  return events.find((e) => e.featured);
}

export function getEventBySlug(slug: string): EventItem | undefined {
  return events.find((e) => e.slug === slug);
}
