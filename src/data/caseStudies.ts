export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  heroImage: string;
  challenge: string;
  solution: string;
  participants: string;
  valueForParticipants: string[];
  valueForPartners: string[];
  results: { label: string; value: string }[];
  galleryImages: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'mixology-competition-2025',
    title: 'IFBEC JATENG Mixology Competition 2025',
    subtitle: 'How IFBEC JATENG brought together 50+ bartenders and 10 brand partners for Central Java largest mixology event.',
    category: 'Competition',
    date: '2025-09-20',
    heroImage: '/images/case-studies/mixology-2025-hero.jpg',
    challenge:
      'The bartending and mixology community in Central Java lacked a dedicated platform for professional competition, recognition, and brand connection. Many talented professionals had limited exposure to industry networks and brand partnership opportunities.',
    solution:
      'IFBEC JATENG organized a full-day mixology competition at a premium venue in Semarang, bringing together bartenders from across Central Java with a panel of industry judges and brand partners. The event featured competitive rounds, product demonstrations, and structured networking sessions.',
    participants:
      'Over 50 bartenders and beverage professionals from hotels, bars, restaurants, and independent venues across Central Java participated. Industry judges from national hospitality brands evaluated performances.',
    valueForParticipants: [
      'Professional competition experience and industry recognition',
      'Direct exposure to brand representatives and potential employers',
      'Networking with peers and senior professionals across the region',
      'Skill development through competitive preparation and feedback',
      'Media coverage and portfolio content from event documentation',
    ],
    valueForPartners: [
      'Direct engagement with qualified F&B professionals',
      'Product sampling and demonstration to target audience',
      'Brand visibility through event branding and documentation',
      'Content creation opportunities from event activities',
      'Community goodwill and industry relationship building',
    ],
    results: [
      { label: 'Participants', value: '50+' },
      { label: 'Brand Partners', value: '10' },
      { label: 'Venues Represented', value: '30+' },
      { label: 'Cities', value: '8' },
    ],
    galleryImages: [
      '/images/case-studies/mixology-2025-1.jpg',
      '/images/case-studies/mixology-2025-2.jpg',
      '/images/case-studies/mixology-2025-3.jpg',
      '/images/case-studies/mixology-2025-4.jpg',
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
