export interface Partner {
  name: string;
  logo: string;
  category: 'beverage' | 'hospitality' | 'media' | 'venue' | 'brand' | 'community';
  website?: string;
}

export const partners: Partner[] = [
  {
    name: 'Partner Brand 1',
    logo: '/images/partners/partner-1.svg',
    category: 'beverage',
  },
  {
    name: 'Partner Brand 2',
    logo: '/images/partners/partner-2.svg',
    category: 'hospitality',
  },
  {
    name: 'Partner Brand 3',
    logo: '/images/partners/partner-3.svg',
    category: 'venue',
  },
  {
    name: 'Partner Brand 4',
    logo: '/images/partners/partner-4.svg',
    category: 'brand',
  },
  {
    name: 'Partner Brand 5',
    logo: '/images/partners/partner-5.svg',
    category: 'media',
  },
  {
    name: 'Partner Brand 6',
    logo: '/images/partners/partner-6.svg',
    category: 'community',
  },
];

/* Replace the above placeholders with actual partner data.
   Each partner should have:
   - name: Official brand or company name
   - logo: Path to logo image in /public/images/partners/
   - category: One of beverage, hospitality, media, venue, brand, community
   - website: (optional) URL to partner website
*/
