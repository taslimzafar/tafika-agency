import { defineConfig } from 'astro/config';

// `site` is set in stage 5, once the real domain is known.
export default defineConfig({
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
});
