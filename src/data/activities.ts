export interface Activity {
  id: string;
  title: string;
  category: string;
  status: 'active' | 'seasonal' | 'planned';
  description: string;
  longDescription: string;
  icon: string;
  image: string;
}

export const activities: Activity[] = [
  {
    id: 'industry-gathering',
    title: 'Industry Gathering',
    category: 'Networking',
    status: 'active',
    description:
      'Quarterly networking events connecting F&B executives, venue operators, and brand partners across Central Java.',
    longDescription:
      'The IFBEC JATENG Industry Gathering is a structured networking program held quarterly in different cities across Central Java. Each event brings together F&B professionals, hotel executives, restaurant operators, and brand representatives for an evening of facilitated networking, industry insights, and collaborative discussion. The gatherings have become a key platform for building professional relationships in the regional hospitality ecosystem.',
    icon: '🤝',
    image: '/images/activities/industry-gathering.jpg',
  },
  {
    id: 'mixology-competition',
    title: 'Mixology Competition',
    category: 'Competition',
    status: 'seasonal',
    description:
      'Annual bartending and mixology competition showcasing creative cocktail and mocktail artistry from across the region.',
    longDescription:
      'The Mixology Competition is IFBEC JATENG flagship annual event that brings together bartenders, beverage managers, and F&B professionals to compete in creative beverage categories. Judged by industry experts and brand representatives, the competition provides participants with professional exposure, networking opportunities, and recognition in the Central Java hospitality community.',
    icon: '🍸',
    image: '/images/activities/mixology-competition.jpg',
  },
  {
    id: 'brand-collaboration',
    title: 'Brand Collaboration',
    category: 'Partnership',
    status: 'active',
    description:
      'Connecting beverage and food brands with venues, events, and professional networks for mutual growth.',
    longDescription:
      'IFBEC JATENG facilitates meaningful partnerships between brands and the hospitality community. The Brand Collaboration program connects product brands with venues, events, and professionals through sponsored activations, product launches, and co-branded experiences. This program creates value for both brands seeking market exposure and venues looking for partnership opportunities.',
    icon: '🏷️',
    image: '/images/activities/brand-collaboration.jpg',
  },
  {
    id: 'venue-visit',
    title: 'Venue Visit',
    category: 'Education',
    status: 'active',
    description:
      'Curated tours to explore emerging and established F&B venues, learning about concepts, operations, and growth strategies.',
    longDescription:
      'The Venue Visit program takes IFBEC JATENG members on guided tours to explore noteworthy F&B establishments across Central Java. Each visit includes behind-the-scenes access, conversations with venue operators, and insights into concept development, operations management, and market positioning. The program helps members discover new ideas and build connections with venue operators.',
    icon: '🏨',
    image: '/images/activities/venue-visit.jpg',
  },
  {
    id: 'sharing-session',
    title: 'Professional Sharing Session',
    category: 'Knowledge Sharing',
    status: 'active',
    description:
      'Expert-led sessions on industry topics, from brand building and operations to trends and career development.',
    longDescription:
      'Professional Sharing Sessions are knowledge-focused events where experienced F&B professionals share insights on specific industry topics. Sessions cover brand building, operational efficiency, market trends, career development, and other relevant subjects. Each session is designed to provide actionable knowledge that members can apply to their own professional contexts.',
    icon: '📚',
    image: '/images/activities/sharing-session.jpg',
  },
  {
    id: 'community-networking',
    title: 'Community Networking',
    category: 'Community',
    status: 'active',
    description:
      'Informal community events connecting professionals across different segments of the F&B and hospitality ecosystem.',
    longDescription:
      'Community Networking events provide a relaxed, informal environment for F&B professionals to connect across different segments of the industry. Unlike the structured Industry Gatherings, these events focus on building genuine relationships through shared experiences, casual conversations, and social activities that bring the community closer together.',
    icon: '👥',
    image: '/images/activities/community-networking.jpg',
  },
];
