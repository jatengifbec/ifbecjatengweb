export const siteConfig = {
  name: 'IFBEC JATENG',
  fullName: 'Indonesian Food & Beverage Executive Association - Central Java Chapter',
  tagline: 'Connecting Food & Beverage Leaders Across Central Java',
  description:
    'IFBEC JATENG brings together professionals, brands, venues, and communities through curated events, industry programs, and meaningful collaboration in the hospitality and F&B ecosystem.',
  url: 'https://ifbecjateng.id',
  locale: 'id_ID',
  language: 'id',

  contact: {
    whatsapp: '6281234567890', // Replace with actual admin number
    whatsappDisplay: '+62 812-3456-7890',
    email: 'info@ifbecjateng.id',
    address: 'Semarang, Jawa Tengah, Indonesia',
  },

  social: {
    instagram: 'https://www.instagram.com/ifbecjateng/',
    instagramHandle: '@ifbecjateng',
  },

  whatsappMessages: {
    general: 'Halo Admin IFBEC JATENG, saya ingin bertanya tentang IFBEC JATENG.',
    membership:
      'Halo Admin IFBEC JATENG, saya ingin bertanya tentang membership IFBEC JATENG.',
    event: (eventName: string) =>
      `Halo Admin IFBEC JATENG, saya ingin bertanya tentang event ${eventName}.`,
    collaboration:
      'Halo Admin IFBEC JATENG, saya ingin bertanya tentang peluang kolaborasi dengan IFBEC JATENG.',
  },

  stats: [
    { label: 'Professional Network', value: '200+', description: 'F&B professionals connected' },
    { label: 'Industry Events', value: '25+', description: 'Curated events organized' },
    { label: 'Brand Collaborations', value: '40+', description: 'Partnership projects delivered' },
    { label: 'Hospitality Community', value: '15+', description: 'Cities across Central Java' },
  ],

  navigation: [
    { label: 'About', href: '/about' },
    { label: 'Activities', href: '/activities' },
    { label: 'Events', href: '/events' },
    { label: 'Membership', href: '/membership' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ],

  footerNavigation: {
    association: [
      { label: 'About IFBEC JATENG', href: '/about' },
      { label: 'Membership', href: '/membership' },
      { label: 'Partners', href: '/partners' },
      { label: 'Contact', href: '/contact' },
    ],
    programs: [
      { label: 'Activities', href: '/activities' },
      { label: 'Events', href: '/events' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Gallery', href: '/gallery' },
    ],
    resources: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Instagram', href: 'https://www.instagram.com/ifbecjateng/' },
    ],
  },
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function getEventWhatsAppUrl(eventName: string): string {
  return getWhatsAppUrl(siteConfig.whatsappMessages.event(eventName));
}
