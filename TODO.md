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
- [ ] Hero headline
- [ ] Channel names under the opening: remove any you do not work with (`src/data/home.ts`)
- [ ] The promises on the site: keep only what you will really do (`src/data/work.ts`, `src/data/pricing.ts`)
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
- [ ] The service texts (`src/data/services.ts`). Numbers in the pictures are made up and labelled "[Sample]"
- [ ] The 14 service pages: what is included, what the client gives, what they get, and three questions each
      (`details` in `src/data/services.ts`). Remove anything you do not do
- [ ] About page (`src/data/about.ts`): the story and the four beliefs are drafts. The story says research, creative and ads people work side by side: true for you?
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

# New design (branch `ui-redesign`, not online)

- [x] 1. Two looks to choose from. Look B (bold) was chosen on 29 December 2026.
- [x] 2. The new system, the shared parts and the complete home page
- [x] 3. All other pages: services, the 14 service pages, solutions, how we work, about, contact, pricing, 404, privacy, terms
- [x] 4. The old design is gone (parts, styles, fonts, comparison pages; all still in the git history). New link preview
      picture and icons. Security headers. Checks on every page.

New or changed words that need your yes:

- [ ] Under the headline: "We find out where you stand, make what is missing, and keep it running week after week."
- [ ] Menu: "How we work" and "About" (were inside "Resources" and "Company")
- [ ] The four loose ends in the opening picture (`loose` in `src/data/home.ts`): "Old website", "Random posts",
      "Boosted ads", "Unanswered messages"
- [ ] The closing line "Tell us what you want more of." (already in the contact window) now ends every page
- [ ] After the opening (`statement` in `src/data/home.ts`): "One supplier does the logo, another the website, a third the ads.
      Nobody checks that the parts fit. Tafika is one team for all of it, working from one plan that you have read and agreed."
- [ ] The comparison (`choices` in `src/data/home.ts`), shortened, with an honest line for every choice, Tafika too: "We are four
      people. For one small task a freelancer may be enough; for many markets at once, a large agency has more hands."
- [ ] Small labels: "Good at" and "Asks of you" in the comparison, "Compare the three" above the folded price table
- [ ] How we work: "What this looks like for" above the switch Shop / Clinic / Restaurant / Services
- [ ] Phones: "Talk to us" sits in the header after scrolling, in place of the floating button

- [ ] Service pages: "You give" (was "What we need from you"), "You get" and "Next service". The list "More in ..." is gone
- [ ] How we work: "You can stop at any of them." under the headline
- [ ] About: three pieces with "What you learn", "What you say", "Where you say it", and the four co-founders by name
      (`people` in `src/data/about.ts`). Tell us if someone's role should say more than "Co-founder"
- [ ] Contact: "We are based in Greater Noida, India." and, in step four, "In writing: what we would do, ..."
- [ ] Page not found: "The page you asked for" in the search box, and "Start again from the front" beside Home
- [ ] Terms, under "Using this site": pictures are now marked "Sample" or "Example", so that sentence names those words

Made-up examples inside the pictures. All carry "[Sample]" and speak about "Your shop", "Shop A", "Shop B", "Shop C":

- [ ] Opening picture (`src/components/Stage.astro`): the old website, "Happy Monday" post, "Your post is boosted / Shown to
      Everyone / Goal Not set", "Hi, are you open today?", the search result "Shoe repair, ready the same day", the page
      "Worn out is not the end." and the chat about a heel
- [ ] SEO (`src/components/see/Results.astro`): three search results and "What we check"
- [ ] AI search visibility (`Answer.astro`): "Which shoe repair shop is open on Sunday?", "You are not named."
- [ ] Competitor research (`Compare.astro`): "What each shop tells a buyer", "An opening."
- [ ] Brand research (`Words.astro`): "How buyers describe you", with the made-up figures the site already used
- [ ] Brand identity (`src/components/make/Identity.astro`): a boot mark, colours "Sole, Thread, Heel, Polish", a repair ticket
- [ ] Ad creatives (`Ads.astro`): "In by noon. Home by six." in four routes and four sizes
- [ ] Video (`Film.astro`): "In by noon?", four shots in fifteen seconds
- [ ] Creator campaigns (`Creators.astro`): "Creator A" to "Creator D" with a made-up share of nearby followers
- [ ] Paid ads (`src/components/run/Paid.astro`): "This month's split" 45 / 35 / 20 and three changes with their reasons
- [ ] Social media (`Social.astro`): a calendar of three weeks, "Two posts need your yes by Friday"
- [ ] Websites (`Site.astro`): "Drop them in. We take it from there."
- [ ] E-commerce (`Shop.astro`): "Leather care kit" and a listing check
- [ ] Email (`Mail.astro`): "Good as new. Here is how to keep them that way."
- [ ] Reporting (`Report.astro`): "More people asked for a repair. The video did not help." The line has no numbers on purpose.
- [ ] How we work (`examples` in `src/data/work.ts`): 24 lines, six for each of a shoe repair shop, a dental clinic, a family
      restaurant and a plumbing firm. The block carries "[Example, not a client]".
- [ ] How we work page (`src/components/work/`): the note of a first call, a plan on one page, and a draft with the owner's
      corrections. No price is shown; it says "Written here, before any work"

Real photos that would help (the design is complete without them):

- [ ] The four of you at work, 2400 x 1600, for About
- [ ] A table or wall during planning, with real notes, 2400 x 1350, for How we work
- [ ] Hands at work on a layout or a camera, 1600 x 2000, for Make
- [ ] The first client's product or shop, with written permission, 2400 x 1600
- [ ] The street or building in Greater Noida, 1600 x 1200, for Contact

# Security

- [x] A policy in `_headers`, written new by every build (`astro.config.mjs`): the browser runs only this site's own scripts
- [x] Always https, no showing the site inside another site, no camera, microphone, location or payment access
- [x] Forms: length limits, plain text only, and no message is called sent unless it was
- [x] No trackers, cookies, outside scripts, keys or passwords in the code
- [ ] `npm audit` lists weak spots in `svgo`, a tool that Astro brings along for building. It never reaches a visitor and only
      reads our own files. The offered "fix" is an older Astro, so wait for the next Astro and run `npm update astro`
- [ ] If messages should arrive by a form service one day, choose one with spam protection and put its address in `formEndpoint`
- [ ] Two-step sign-in for the email, GitHub and Cloudflare accounts

# Touch and motion (branch `ui-redesign`)

- [x] Stage 1: touch feel, shared motion code and the complete home page on phone, tablet and desktop
- [x] Stage 2: all other pages, page changes, speed work and final checks
- [ ] New words, stage 1: only the count "1/3" under the three plans on a phone. It is hidden from screen readers. No other text changed
- [x] New words, stage 2: none. The buttons "About SEO" and so on in the rows of the Services page were on the home page already
- [ ] On a real Android phone: does each buzz fit (service, step, business type, swipe, sheet, form)? Strengths: `src/scripts/haptic.ts`
- [ ] On a real iPhone, in Safari: swiping the scenes and plans, pulling the contact sheet down, the bar of the browser coming and going.
      There is no vibration for websites there
- [ ] Also there: the rows of the Services and Solutions pages keep the tapped name under the finger, and the name of a service
      grows into its page. Only a browser based on Chromium has been tested so far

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
