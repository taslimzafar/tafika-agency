# Waiting for the owner

Fill these in `src/data/site.ts` unless another file is named. Until then the site shows a visible [PLACEHOLDER].

- [x] What Tafika does, in one line (`oneLine`): "one agency for search, creative and ads". Change it if you prefer other words
- [x] Contact email (`email`): set, so the forms open the visitor's email app
- [ ] Form address (`formEndpoint`), only if messages should arrive without the visitor's email app
- [x] Phone and WhatsApp (`phone`, `whatsapp`): one number for both, written with +91
- [x] City: Greater Noida
- [ ] Street address (`lines` in `offices`), only if clients may visit
- [x] Social links (`socials`): Instagram and X
- [ ] Domain (`domain`), such as `example.com`. Setting it switches on `/sitemap.xml`, page addresses, the link
      preview picture and the data for search engines. All are built and tested, and off until then.
      Without it every page also asks search engines to stay away, so a trial address never competes with the real one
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
      - no minimum term, 30 days' notice; "Recommended" stays until "Most popular" is true
      - says that clients pay for ads directly, from an account in their own name
- [ ] The three steps in the contact dialog (`src/components/TalkDialog.astro`): they promise a look at the
      client's search, website and ads before the price
- [ ] The service texts (`src/data/services.ts`). Numbers in the pictures are made up and labelled "Sample data"
- [ ] The 14 service pages: what is included, what the client gives, what they get, and three questions each
      (`details` in `src/data/services.ts`). Remove anything you do not do
- [ ] About page (`src/data/about.ts`): the story and the four beliefs are drafts. The team section is
      hidden until `people` in that file has names and roles. The story says research, creative and ads people work side by side: true for you?
- [ ] "How we work" page (`src/data/work.ts`): six steps, and a promise that the client can stop at any of them
- [ ] Work to show: `cases` in the same file is empty, and the page says so. When it has real work, the hero
      button can say "See our work" again (`Hero.astro`, `Header.astro`)
- [ ] Contact page (`src/pages/contact.astro`): the four steps
- [ ] Privacy and Terms (`src/pages/privacy.astro`, `terms.astro`): written as ordinary terms for a new agency, still
      marked as drafts and kept out of search. The owner agreed to these choices on 28 December 2026:
      - project: half before the start, half before the final files; monthly: at the start of the month; 7 days to pay
      - no minimum term, 30 days' notice; a stopped project is paid up to that day and the rest is returned
      - most we pay if we cause a loss: three months of that job's fees
      - law of India, courts of Gautam Buddha Nagar; messages from people who do not become clients go within 12 months
      Add the registered name and address once the business is registered, and the hosting company once it is chosen.
      A lawyer should read both. Then remove the draft note and `noindex` in `src/layouts/Legal.astro`
- [ ] Titles and descriptions for search results: in each page file, and `title` / `description` for the services
      in `src/data/services.ts`
- [ ] Link preview picture (`public/preview.jpg`), made from `art/preview-card.astro`. Make it and the icons again if
      the headline or the logo changes

# Motion redesign (branch `motion-redesign`, not online)

New words that need your yes:

- [ ] The four loose ends in the opening picture (`loose` in `src/data/home.ts`): "Old website", "Random posts",
      "Boosted ads", "Unanswered messages"

To choose:

- [ ] Headline in Newsreader (home page) or in Geist (`/hero-geist`). Then delete `src/pages/hero-geist.astro`, its name in
      the `pack` command, and `face` / `.sans` in `src/components/Hero.astro`

Gone from the opening: the six pictures with their notes, which the thread replaces.

# Before going live

- [x] No [PLACEHOLDER] left: `grep -rn PLACEHOLDER dist --include=*.html -l`
- [ ] Privacy and Terms approved, then `noindex` removed and both added to `src/pages/[map].xml.ts`
- [ ] `/logo-options` deleted
- [ ] A test message sent through the real form, and it arrived
- [ ] Looked at on a real iPhone and Android phone, in Safari and Firefox, and once with a screen reader

# Build stages

- [x] 1. Tokens, logo options, header with menus, hero, footer
- [x] 2. Services explorer, work, why Tafika (and the logo strip)
- [x] 3. Pricing, FAQ, closing CTA, contact dialog, full mobile pass
- [x] 4. All other pages: services, solutions, pricing, work, about, contact, privacy, terms, 404
- [x] 5. Titles, link preview, sitemap, speed, accessibility, final check
