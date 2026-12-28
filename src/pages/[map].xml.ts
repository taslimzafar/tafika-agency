/** /sitemap.xml. A sitemap needs full addresses, so there is none until `domain` is set in src/data/site.ts. */
import type { APIRoute, GetStaticPaths } from 'astro';
import { allServices, serviceHref } from '../data/services';
import { site } from '../data/site';

// Pages marked noindex (privacy, terms, logo-options, 404) stay out. Add privacy and terms once they are approved.
const pages = ['/', '/services', ...allServices.map(serviceHref), '/solutions', '/pricing', '/work', '/about', '/contact'];

export const getStaticPaths: GetStaticPaths = () => (site.domain ? [{ params: { map: 'sitemap' } }] : []);
export const GET: APIRoute = ({ site: base }) => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    pages.map((p) => `  <url><loc>${new URL(p.replace(/\/?$/, '/'), base).href}</loc></url>`).join('\n')}\n</urlset>\n`,
  { headers: { 'content-type': 'application/xml' } },
);
