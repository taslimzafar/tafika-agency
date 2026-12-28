import { groups, serviceHref } from './services';
import { industries, roles, solutionHref } from './solutions';

export interface NavLink { label: string; href: string }

export const resources = {
  features: [
    { title: 'What it costs', text: 'The plans side by side, with what each one includes.', cta: 'See pricing', href: '/pricing', tone: 'primary' },
    { title: 'How a project runs', text: 'From the first call to the first report, step by step.', cta: 'See how we work', href: '/work', tone: 'ink' },
  ],
  columns: [
    { title: 'Decide', text: 'Work out what you need before you talk to anyone.', links: [
      { label: 'All services', href: '/services' },
      { label: 'Find your fit', href: '/solutions' },
      { label: 'Questions & answers', href: '/pricing#faq' },
    ] },
    { title: 'Reach us', text: 'Who we are and how to start a conversation.', links: [
      { label: 'About Tafika', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ] },
  ],
};

const pick = (slug: string): NavLink => {
  const s = groups.flatMap((g) => g.services).find((x) => x.slug === slug)!;
  return { label: s.name, href: serviceHref(s) };
};

export const footerColumns: { title: string; links: NavLink[] }[] = [
  { title: 'Services', links: [
    { label: 'All services', href: '/services' },
    ...['seo', 'ai-search-visibility', 'brand-identity', 'ad-creatives', 'paid-ads', 'websites', 'reporting'].map(pick),
  ] },
  { title: 'Solutions', links: [...roles, ...industries].map((s) => ({ label: s.name, href: solutionHref(s) })) },
  { title: 'Resources', links: [
    { label: 'Pricing', href: '/pricing' },
    { label: 'How we work', href: '/work' },
    { label: 'Find your fit', href: '/solutions' },
    { label: 'Questions & answers', href: '/pricing#faq' },
  ] },
  { title: 'Company', links: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ] },
];
