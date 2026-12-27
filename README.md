# TAFIKA

Independent digital agency website with an original interactive identity. Private review build.

![Desktop hero](desktop.jpg)
<img src="mobile.jpg" alt="Mobile layout" width="270">

## Local preview

Use Node 22.12+ and npm. Run `npm ci`, then `npm run dev -- --host 127.0.0.1`. Open [the local site](http://127.0.0.1:5173). Test briefs go to ignored .wrangler files on this device. Use synthetic data only.

## Architecture

- Vite bundles static HTML, native JavaScript modules and CSS. Section links preserve history and native scrolling.
- art.js lazily loads Three.js and renders three procedural knot geometries using a custom reflection shader. PNG snapshots cover unsupported GPUs. CSS view timelines progressively enhance the portfolio and respect reduced motion.
- data.js contains the service, process, editorial and FAQ copy. main.js handles filters, dialogs and project inquiries.
- worker.js validates same-origin JSON submissions and writes to private Cloudflare KV with a 90-day expiry. Review lead records under INBOX in the dashboard. No notification service is attached.
- Manrope is bundled under the SIL Open Font License. Artwork, mark and previews are generated from this source.

## Quality checks

Run `npm test` for Worker checks, then `node check.mjs` with Chrome installed and the local server running on port 5173. This refreshes the README screenshots and exercises navigation, forms, disclosures, filters and five viewport widths. Run `npm run build` to produce dist.

## Release checklist

1. Confirm the service list, agency language, contact channels and Fujitek URL. Fill config.js with approved email, international WhatsApp digits, booking URL and named social URLs. Blank entries stay hidden. Add only authorized feedback and project outcomes.
2. Confirm privacy and retention requirements. Configure abuse protection and an inbox owner before accepting public submissions.
3. Use `npx wrangler login` with the intended Cloudflare account. Run `npm run build` and `npx wrangler deploy`. Verify the INBOX namespace binding and test a submission on the assigned workers.dev URL. Static hosting alone does not run the API.
4. Add a custom domain under Workers & Pages → Settings → Domains & Routes. Verify HTTPS and update this README with the verified public URL after launch.

