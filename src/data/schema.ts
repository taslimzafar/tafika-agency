/** schema.org data for search engines. Only what is known and true: empty details are left out. */
import { about } from './about';
import { site } from './site';
type Abs = (path: string) => string;

export const organisation = (abs: Abs) => ({
  '@type': 'Organization',
  '@id': abs('/#business'),
  name: site.name,
  url: abs('/'),
  logo: abs('/logo.png'),
  ...(site.oneLine && { description: site.oneLine }),
  ...(site.email && { email: site.email }),
  ...(site.phone && { telephone: site.phone }),
  ...(about.started && { foundingDate: about.started }),
  ...(about.people.length && { founder: about.people.map((p) => ({ '@type': 'Person', name: p.name })) }),
  ...(site.socials.length && { sameAs: site.socials.map((s) => s.href) }),
});

export const crumbs = (abs: Abs, trail: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});
