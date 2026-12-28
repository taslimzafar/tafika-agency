export type GroupId = 'see' | 'make' | 'run';
export type Tint = 'indigo' | 'lilac' | 'mint';

export interface Service { slug: string; name: string }
export interface Group {
  id: GroupId; verb: string; title: string; blurb: string; tint: Tint; services: Service[];
}

/** DRAFT list from the brief: the owner has not confirmed these services yet. */
export const groups: Group[] = [
  {
    id: 'see', verb: 'See', title: 'Search & research', tint: 'indigo',
    blurb: 'Where people look for you, and who they find instead.',
    services: [
      { slug: 'seo', name: 'SEO' },
      { slug: 'ai-search-visibility', name: 'AI search visibility' },
      { slug: 'competitor-research', name: 'Competitor research' },
      { slug: 'brand-research', name: 'Brand research' },
    ],
  },
  {
    id: 'make', verb: 'Make', title: 'Brand & creative', tint: 'lilac',
    blurb: 'The look, the ads and the films people remember.',
    services: [
      { slug: 'brand-identity', name: 'Brand identity' },
      { slug: 'ad-creatives', name: 'Ad creatives' },
      { slug: 'video', name: 'Video' },
      { slug: 'creator-campaigns', name: 'Creator campaigns' },
    ],
  },
  {
    id: 'run', verb: 'Run', title: 'Ads & channels', tint: 'mint',
    blurb: 'The week-to-week work that keeps customers coming.',
    services: [
      { slug: 'paid-ads', name: 'Paid ads' },
      { slug: 'social-media', name: 'Social media' },
      { slug: 'websites', name: 'Websites & landing pages' },
      { slug: 'e-commerce', name: 'E-commerce' },
      { slug: 'email', name: 'Email' },
      { slug: 'reporting', name: 'Reporting' },
    ],
  },
];

export const serviceHref = (s: Service) => `/services/${s.slug}`;
