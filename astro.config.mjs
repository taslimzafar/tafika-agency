import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';

export default defineConfig({
  // Until the domain is known, nothing on the site claims an address: no sitemap, canonical links or preview picture.
  site: site.domain ? `https://${site.domain}` : undefined,
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
});
