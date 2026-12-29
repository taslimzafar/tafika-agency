# Tafika

The website of Tafika, an agency for search, creative and ads. Built with Astro: plain files, no server, no trackers.

## Work on it

Needs Node 22.12 or newer.

```bash
npm ci
npm run dev
```

The site opens at https://tafika.tafikatech.workers.dev.

## Where things are

- `src/data/`: all facts and most of the wording. Contact details and the domain are in `site.ts`
- `src/pages/`: one file per page
- `src/components/`: the parts. The sample pictures are in `see/`, `make/`, `run/` and `work/`
- `src/styles/ui.css`: the design system: colours, type, spacing, buttons, forms and motion
- `src/scripts/motion.ts`: reveals and smooth wheel scrolling. `SMOOTH_WHEEL = false` turns the second off.
- `build/lean.mjs`: after each build it gives every page only the CSS it needs
- `public/_headers`: caching and safety settings for the host. Each build adds a policy that lets only this site's own scripts run (`astro.config.mjs`)
- `TODO.md`: what is still open

## Put it online

```bash
npm run pack
```

This builds the site and makes `tafika-site.zip`, without the internal `/logo-options` page. Upload that file in the Cloudflare dashboard under Workers & Pages, as a new deployment of the project `tafika`. Pushing to GitHub does not change the live site.

There are two copies, so upload to both:

- https://tafika.tafikatech.workers.dev
- https://tafika.pages.dev (some internet providers block `pages.dev`)

## When the domain is ready

1. Set `domain` in `src/data/site.ts`, for example `'example.com'`. This switches on the sitemap, page addresses, link previews and search data, and stops asking search engines to stay away. Privacy and Terms stay out of search until they are approved.
2. Run `npm run pack` and upload.
3. Add the domain to the project in Cloudflare.
