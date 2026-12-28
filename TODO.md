# Waiting for the owner

Fill these in `src/data/site.ts` unless another file is named. Until then the site shows a visible [PLACEHOLDER].

- [ ] What Tafika does, in one line (`oneLine`)
- [ ] Contact email (`email`). Until it is set the forms say "not connected". Once set, they open the visitor's email app
- [ ] Form address (`formEndpoint`), only if messages should arrive without the visitor's email app
- [ ] Phone and WhatsApp (`phone`, `whatsapp`)
- [ ] City and office address (`offices`)
- [ ] Social links (`socials`)
- [ ] Domain (`domain`), needed for the sitemap and link preview
- [ ] Prices: "Price on request" is used until given
- [ ] Real clients or results that may be shown; none are shown now

# Drafts to confirm

- [ ] Services: the draft list of 14 is in use (`src/data/services.ts`)
- [ ] Solutions: four roles and four industries are suggestions (`src/data/solutions.ts`)
- [ ] Logo: option 1 "Reach" is in use; compare at `/logo-options`, then delete that page
- [ ] Hero headline and the six picture notes
- [ ] Channel names in the moving strip: remove any you do not work with (`src/data/home.ts`)
- [ ] The promises in "How we work": keep only what you will really do (`src/data/home.ts`)
      - no work starts without the client's yes; plan and price come first
      - ad accounts, files and website stay in the client's name
      - the client approves work before it goes out
      - reports include what went badly
- [ ] The comparison in "Why Tafika" (`src/data/home.ts`)
- [ ] The three plans, the comparison table and the questions (`src/data/pricing.ts`)
      - minimum term is a [PLACEHOLDER]; "Recommended" stays until "Most popular" is true
      - says that clients pay for ads directly, from an account in their own name
- [ ] The three steps in the contact dialog (`src/components/TalkDialog.astro`): they promise a look at the
      client's search, website and ads before the price
- [ ] The service texts (`src/data/services.ts`). Numbers in the pictures are made up and labelled "Sample data"

# Build stages

- [x] 1. Tokens, logo options, header with menus, hero, footer
- [x] 2. Services explorer, work, why Tafika (and the logo strip)
- [x] 3. Pricing, FAQ, closing CTA, contact dialog, full mobile pass
- [ ] 4. All other pages (replaces `src/pages/[...path].astro`)
- [ ] 5. Titles, link preview, sitemap, speed, accessibility, final check
