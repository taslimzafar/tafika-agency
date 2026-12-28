export type GroupId = 'see' | 'make' | 'run';
export type Tint = 'indigo' | 'lilac' | 'mint';
export type Shape = 'mark' | 'letter' | 'swatch' | 'poster' | 'photo' | 'play' | 'chat' | 'frame';
type Row = [label: string, percent: number];

/**
 * The picture beside each service. Every number is made up for the drawing,
 * and every window carries a "Sample data" label.
 */
export interface Mock {
  title: string;
  label: string;
  /** One of: a donut with a number, four small pictures, or one bar split in parts. */
  score?: { value: number; note: string };
  board?: Shape[];
  split?: Row[];
  rowsLabel: string;
  rows: Row[];
  side: { title: string; text: string; chips: [string, string] };
}
export interface Service {
  slug: string; name: string;
  /** One sentence for lists. */
  line: string;
  /** Heading and text under the picture. */
  head: string; more: string;
  mock: Mock;
}
export interface Group {
  id: GroupId; verb: string; title: string; blurb: string; short: string; tint: Tint;
  panelTitle: string; panelText: string; services: Service[];
}

/** DRAFT list and wording: the owner has not confirmed these services yet. */
export const groups: Group[] = [
  {
    id: 'see', verb: 'See', title: 'Search & research', tint: 'indigo',
    blurb: 'Where people look for you, and who they find instead.',
    short: 'Find out where you stand.',
    panelTitle: 'Learn where you stand first.',
    panelText: 'Before spending on anything new, we look at what people search for, what they find and what they think of you.',
    services: [
      {
        slug: 'seo', name: 'SEO',
        line: 'Pages that answer what your buyers type into a search box.',
        head: 'Be there when someone looks.',
        more: 'We fix what stops your pages from being found, then write the ones that are missing.',
        mock: { title: 'Search check', label: 'Pages in good shape', score: { value: 62, note: 'of pages pass every check' }, rowsLabel: 'By check',
          rows: [['Titles', 88], ['Speed', 54], ['Links', 71], ['Content', 46], ['Mobile', 80]],
          side: { title: 'Next fix', text: '“shoe repair near me” has no page', chips: ['Write', 'High need'] } },
      },
      {
        slug: 'ai-search-visibility', name: 'AI search visibility',
        line: 'What AI assistants say about you when a buyer asks for advice.',
        head: 'Know what the answer says about you.',
        more: 'We ask the questions your buyers ask, note who gets named, and work on the gaps.',
        mock: { title: 'Answer check', label: 'Answers that name you', score: { value: 38, note: 'of the questions we asked' }, rowsLabel: 'By question type',
          rows: [['Best of', 24], ['Compare', 41], ['Price', 33], ['Near me', 57], ['How to', 35]],
          side: { title: 'One answer', text: '“Which bakery delivers on Sunday?”', chips: ['Not named', 'Add a page'] } },
      },
      {
        slug: 'competitor-research', name: 'Competitor research',
        line: 'What others in your market offer, say and spend their effort on.',
        head: 'See the market the way a buyer does.',
        more: 'A side-by-side look at offers, prices, pages and ads, with the openings marked.',
        mock: { title: 'Side by side', label: 'Topics you cover', score: { value: 45, note: 'of what buyers ask about' }, rowsLabel: 'Topics covered',
          rows: [['You', 45], ['Rival A', 68], ['Rival B', 52], ['Rival C', 39], ['Rival D', 27]],
          side: { title: 'An opening', text: 'Nobody explains the return policy', chips: ['Gap', 'Easy win'] } },
      },
      {
        slug: 'brand-research', name: 'Brand research',
        line: 'What people already think of you, in their own words.',
        head: 'Hear it before you change it.',
        more: 'We talk to buyers, read what they write and sort it into things you can act on.',
        mock: { title: 'What people say', label: 'Know your name', score: { value: 29, note: 'of people we asked' }, rowsLabel: 'Words they use',
          rows: [['Friendly', 74], ['Careful', 61], ['Local', 55], ['Slow', 32], ['Costly', 21]],
          side: { title: 'Worth keeping', text: 'Buyers mention the packaging unasked', chips: ['Strength', 'Use in ads'] } },
      },
    ],
  },
  {
    id: 'make', verb: 'Make', title: 'Brand & creative', tint: 'lilac',
    blurb: 'The look, the ads and the films people remember.',
    short: 'Give people something to remember.',
    panelTitle: 'Make things worth stopping for.',
    panelText: 'One team draws the brand, writes the ads and films the video, so everything looks like it came from the same place.',
    services: [
      {
        slug: 'brand-identity', name: 'Brand identity',
        line: 'A logo, colours, type and the rules that keep them together.',
        head: 'One look that holds everywhere.',
        more: 'From the first sketches to a short guide your printer and your team can both follow.',
        mock: { title: 'Brand board', label: 'The kit', board: ['mark', 'letter', 'swatch', 'frame'], rowsLabel: 'Ready to use',
          rows: [['Logo', 100], ['Colour', 100], ['Type', 80], ['Guide', 45]],
          side: { title: 'Size test', text: 'The mark still reads on a pen', chips: ['Passed', 'Print'] } },
      },
      {
        slug: 'ad-creatives', name: 'Ad creatives',
        line: 'Several ideas for one message, so you can compare before you spend.',
        head: 'Try ideas on paper first.',
        more: 'You see different routes side by side, pick the ones you believe in, and we make every size.',
        mock: { title: 'Ad wall', label: 'Four routes', board: ['poster', 'photo', 'chat', 'letter'], rowsLabel: 'Team votes',
          rows: [['Route A', 72], ['Route B', 48], ['Route C', 63], ['Route D', 30]],
          side: { title: 'Route A', text: 'Clear offer, readable without sound', chips: ['Make it', '4 sizes'] } },
      },
      {
        slug: 'video', name: 'Video',
        line: 'Short films planned for the place people will watch them.',
        head: 'Say it in the first few seconds.',
        more: 'Script, filming and editing, with captions and a cut for each channel.',
        mock: { title: 'Storyboard', label: 'Scenes', board: ['photo', 'play', 'chat', 'mark'], rowsLabel: 'Progress',
          rows: [['Script', 100], ['Filming', 85], ['Edit', 50], ['Captions', 20]],
          side: { title: 'Opening shot', text: 'Show the product before the name', chips: ['Scene 1', 'Upright'] } },
      },
      {
        slug: 'creator-campaigns', name: 'Creator campaigns',
        line: 'The right people talking about you, briefed and labelled properly.',
        head: 'Borrow a voice people trust.',
        more: 'We shortlist creators, check their audience, agree the terms and mark paid posts as paid.',
        mock: { title: 'Shortlist', label: 'Creators', board: ['photo', 'chat', 'photo', 'play'], rowsLabel: 'Audience match',
          rows: [['Creator A', 82], ['Creator B', 67], ['Creator C', 58], ['Creator D', 34]],
          side: { title: 'Before we ask', text: 'Do their followers live near you?', chips: ['Checked', 'Paid label'] } },
      },
    ],
  },
  {
    id: 'run', verb: 'Run', title: 'Ads & channels', tint: 'mint',
    blurb: 'The week-to-week work that keeps customers coming.',
    short: 'Keep it going, week after week.',
    panelTitle: 'Keep the good work going.',
    panelText: 'Launching is the short part. We look after the channels, move effort to what works and tell you what changed.',
    services: [
      {
        slug: 'paid-ads', name: 'Paid ads',
        line: 'Search, social and video ads, looked after by a person.',
        head: 'Spend where it is working.',
        more: 'We set it up in your own ad account, review it often and explain every change.',
        mock: { title: 'Ad budget', label: 'This month’s split', split: [['Search', 45], ['Social', 35], ['Video', 20]], rowsLabel: 'Budget used',
          rows: [['Search', 64], ['Social', 52], ['Video', 31], ['Tests', 40]],
          side: { title: 'A change', text: 'Moved some budget from video to search', chips: ['Done', 'Reason noted'] } },
      },
      {
        slug: 'social-media', name: 'Social media',
        line: 'A plan, the posts and the replies, on the channels that suit you.',
        head: 'Show up without the daily scramble.',
        more: 'You approve a calendar in advance; we write, design, post and answer.',
        mock: { title: 'Post calendar', label: 'What we post', split: [['Useful', 50], ['Behind scenes', 30], ['Offers', 20]], rowsLabel: 'Ready ahead',
          rows: [['Week 1', 100], ['Week 2', 90], ['Week 3', 55], ['Week 4', 20]],
          side: { title: 'Waiting for you', text: 'Two posts need a yes by Friday', chips: ['Approve', 'Edit'] } },
      },
      {
        slug: 'websites', name: 'Websites & landing pages',
        line: 'Fast pages with one clear next step, easy to edit later.',
        head: 'A page that knows its job.',
        more: 'We write, design and build it, then show you how to change it yourself.',
        mock: { title: 'Page plan', label: 'Where people go next', split: [['Contact', 40], ['Services', 35], ['Prices', 25]], rowsLabel: 'Build progress',
          rows: [['Words', 100], ['Design', 90], ['Build', 60], ['Testing', 25]],
          side: { title: 'Phone check', text: 'The button is reachable with a thumb', chips: ['Passed', 'Phone'] } },
      },
      {
        slug: 'e-commerce', name: 'E-commerce',
        line: 'Product pages, listings and offers that help people decide.',
        head: 'Fewer doubts before the basket.',
        more: 'Better photos, clearer details and tidy listings on your shop and the marketplaces.',
        mock: { title: 'Shop shelf', label: 'Where orders start', split: [['Own shop', 55], ['Marketplace', 30], ['Social', 15]], rowsLabel: 'Listing quality',
          rows: [['Photos', 78], ['Details', 60], ['Reviews', 42], ['Stock', 95]],
          side: { title: 'Fix today', text: 'Size chart missing on six products', chips: ['To do', 'Quick'] } },
      },
      {
        slug: 'email', name: 'Email',
        line: 'Messages people asked for, sent when they are useful.',
        head: 'Stay in touch with people who said yes.',
        more: 'Welcome notes, reminders and news, sent only to people who signed up.',
        mock: { title: 'Email plan', label: 'What we send', split: [['Welcome', 30], ['News', 45], ['Reminders', 25]], rowsLabel: 'Opened',
          rows: [['Welcome', 66], ['Offer', 38], ['News', 44], ['Reminder', 51]],
          side: { title: 'Next send', text: '“Your order, and how to look after it”', chips: ['Draft', 'Tuesday'] } },
      },
      {
        slug: 'reporting', name: 'Reporting',
        line: 'What we did, what changed and what we suggest next.',
        head: 'A report you will actually read.',
        more: 'Plain words first, numbers second, and the bad news is never left out.',
        mock: { title: 'Monthly report', label: 'Where enquiries came from', split: [['Search', 50], ['Ads', 30], ['Social', 20]], rowsLabel: 'Towards the goal',
          rows: [['Enquiries', 72], ['Visits', 84], ['Orders', 58], ['Sign-ups', 36]],
          side: { title: 'What we suggest', text: 'Pause one ad and write two more pages', chips: ['Your call', 'Next month'] } },
      },
    ],
  },
];

export const serviceHref = (s: Pick<Service, 'slug'>) => `/services/${s.slug}`;

/** The rest of each service's own page. DRAFT wording, like the list above. */
export interface Detail {
  /** For search results and shared links. The title gets “| Tafika” after it. */
  title: string; description: string;
  intro: string;
  /** What the service includes: a short title and one sentence. */
  does: [string, string][];
  good: string; needs: string[]; gets: string[];
  faq: [string, string][];
  /** Three services that go well with this one. */
  pairs: [string, string, string];
}

export const details: Record<string, Detail> = {
  'seo': {
    title: 'SEO: pages that answer what buyers search',
    description: 'We check what stops your pages being found, find the words your buyers type, then fix or write the pages that should answer them. By Tafika.',
    intro: 'People tell a search box what they need in their own words. We find those words, check whether your site answers them, and fix or write the pages that should.',
    does: [
      ['Site check', 'We look for what stops pages from being found: slow loading, broken links, missing titles and pages nobody links to.'],
      ['Search terms', 'A list of what your buyers type, sorted by how close they are to buying and how hard each term is to win.'],
      ['Pages and rewrites', 'New pages where you have none, and clearer ones where you do. You read each page before it goes live.'],
      ['Local results', 'Your map listing, opening hours, photos and address, matching everywhere they appear.'],
    ],
    good: 'Businesses whose buyers already search for what they sell, but find someone else first.',
    needs: ['Access to your website', 'Access to your search and analytics accounts, if you have them', 'Someone who can answer questions about what you sell'],
    gets: ['A list of fixes, most useful first', 'Pages written, checked and published', 'A plain note on what moved and what did not'],
    faq: [
      ['How long does it take?', 'Usually months, not weeks. Fixes to existing pages can show sooner than new pages do. We will tell you what looks realistic for your site before you decide.'],
      ['Can you get us to the top spot?', 'Nobody can promise that, because search engines decide the order. We can make your pages easier to find and more useful to read, and show you what changed.'],
      ['Do we need a new website first?', 'Often not. We check the one you have and tell you honestly whether repairing it is enough.'],
    ],
    pairs: ['websites', 'ai-search-visibility', 'reporting'],
  },
  'ai-search-visibility': {
    title: 'AI search visibility: be in the answer',
    description: 'See what AI assistants say about you when a buyer asks for advice, what they get wrong, and what to publish so that the answer can include you.',
    intro: 'More buyers now ask an assistant before they ask a search box. We check what those answers say about you, where they get it from, and what would give them something better to say.',
    does: [
      ['Question list', 'The things your buyers would really ask, from “best near me” to “is it worth the price”.'],
      ['Answer check', 'We ask several assistants, more than once, and note who gets named and what is said.'],
      ['Source check', 'Which pages the answers lean on, and whether any of them are yours or out of date.'],
      ['Gaps closed', 'Clear pages, correct facts and tidy listings, so there is something accurate to quote.'],
    ],
    good: 'Businesses people compare before they buy, where being left out of the answer costs a sale.',
    needs: ['A short list of the rivals you lose to', 'The facts about you that must be right', 'Access to edit your website'],
    gets: ['A record of what each assistant said, with dates', 'A list of wrong or missing facts', 'New and corrected pages'],
    faq: [
      ['Can you make an assistant recommend us?', 'No one can control the answer. We can make sure that accurate, easy-to-quote information about you exists where these tools look.'],
      ['Why do the answers keep changing?', 'They are written fresh each time, so two people can see different ones. That is why we ask the same question many times and look at the pattern.'],
      ['Is this instead of SEO?', 'No. Much of the work is shared: clear pages, correct facts and a site that is easy to read. We usually do them together.'],
    ],
    pairs: ['seo', 'brand-research', 'websites'],
  },
  'competitor-research': {
    title: 'Competitor research before you commit',
    description: 'What others in your market offer, say and spend their effort on, seen the way a buyer sees it. Useful before a new price, launch or website.',
    intro: 'You know your rivals by name. We look at them the way a buyer does: the offer, the price, the page, the ad and what customers say afterwards.',
    does: [
      ['Offer and price', 'What each one sells, what they charge where it is public, and what they leave unclear.'],
      ['Pages and search', 'The topics they cover, the ones they win on, and the ones nobody covers well.'],
      ['Ads in public view', 'What they are advertising now, taken from the ad libraries that platforms publish.'],
      ['Reviews', 'What their customers praise and complain about, in the words they use.'],
    ],
    good: 'Anyone about to change a price, launch something new or rewrite their website.',
    needs: ['The rivals you hear about most', 'The question you want answered', 'What you already know, so we do not repeat it'],
    gets: ['A side-by-side comparison', 'A short list of openings', 'What we would do about each one'],
    faq: [
      ['Is this allowed?', 'Yes. We use only what is public: websites, ads, listings and reviews. We do not pretend to be a customer or ask for private information.'],
      ['Can you tell us how much they spend on ads?', 'Not exactly. Only they know that. Tools give estimates, and where we use one we will say that it is an estimate.'],
      ['How many rivals should we look at?', 'A handful is enough to see the pattern. More than that is slower to read and rarely changes the answer.'],
    ],
    pairs: ['brand-research', 'ad-creatives', 'seo'],
  },
  'brand-research': {
    title: 'Brand research: what people really think',
    description: 'Hear what people already think of you, in their own words, before you change your name, look or message. A clear summary, not a pile of charts.',
    intro: 'What you mean to say and what people hear are often different. We ask buyers, read what they write and bring back their words, not our opinion.',
    does: [
      ['Conversations', 'One-to-one talks with people who bought from you, and with some who did not.'],
      ['What is already written', 'Reviews, comments and messages, sorted by what comes up again and again.'],
      ['First impressions', 'What someone understands from your page or shopfront in the first few seconds.'],
      ['What to keep', 'The parts people like and would miss, so a redesign does not throw them away.'],
    ],
    good: 'Businesses planning a new name, look or message, or wondering why the current one is not landing.',
    needs: ['Customers who agree to be contacted', 'Your reviews and common questions', 'An open mind about the answer'],
    gets: ['What people said, in their own words', 'The three or four themes that matter', 'What we suggest you change, and what to leave alone'],
    faq: [
      ['How many people do you talk to?', 'It depends on how different your customers are from each other. We agree the number with you first, and say how sure the result lets us be.'],
      ['Will people be honest with you?', 'More than they are with you. They are told that names stay out of the report unless they agree.'],
      ['What if we do not like the answer?', 'It is still cheaper to hear it now than after the new sign is up. We share the hard parts kindly, but we do share them.'],
    ],
    pairs: ['brand-identity', 'competitor-research', 'ad-creatives'],
  },
  'brand-identity': {
    title: 'Brand identity: logo, colours and type',
    description: 'A logo, colours, type and the short set of rules that keeps them together, tested on the real things you use: a sign, a phone and a plain bill.',
    intro: 'A brand is what people recognise before they read your name. We draw the parts, test them in real places and write down how to use them.',
    does: [
      ['Logo', 'A few real directions, shown on the things you will actually print, not only on a white page.'],
      ['Colour and type', 'A small set that works on a sign, a phone and a black-and-white bill.'],
      ['Everyday pieces', 'Cards, social pictures, packaging or a shop sign: whichever you use most.'],
      ['A short guide', 'What to do, what not to do and where the files are, in a few pages people will read.'],
    ],
    good: 'New businesses, and older ones whose materials have stopped looking like each other.',
    needs: ['A talk about who you are for', 'Everything you use today, even the bits you dislike', 'One person who can say yes'],
    gets: ['Logo files for print and screen', 'Colours, type and layout rules', 'Ready-to-use templates'],
    faq: [
      ['How many options will we see?', 'A small number of directions that are truly different, each with a reason. Then we refine the one you choose together with you.'],
      ['Who owns the logo?', 'You do, once the work is paid for. You get the original files, not only pictures of them.'],
      ['Can you keep our current logo?', 'Yes. Sometimes it needs a tidy, not a replacement. If that is the case, we will say so.'],
    ],
    pairs: ['brand-research', 'websites', 'ad-creatives'],
  },
  'ad-creatives': {
    title: 'Ad creatives: compare before you spend',
    description: 'Several ideas for one message, drawn and written so you can compare them on paper before any money goes into showing them. Made by Tafika.',
    intro: 'The picture and the words decide whether anyone stops. We make several routes for one message, so you choose between real ideas and not shades of one.',
    does: [
      ['One clear message', 'We agree the single thing the ad must say before anyone opens a design tool.'],
      ['Different routes', 'Several ideas side by side, each with a reason and a rough picture.'],
      ['Every size', 'Upright, square and wide, each laid out properly and not just cropped.'],
      ['Fresh versions', 'New openings and pictures when people have seen the old ones too often.'],
    ],
    good: 'Teams who run ads already and need better ones, or more of them.',
    needs: ['The offer, and any words you must or must not use', 'Product photos, or time to take them', 'What worked and failed before'],
    gets: ['Finished ads in the sizes you need', 'The words and pictures as separate files', 'Notes on which idea each ad is testing'],
    faq: [
      ['Do you write the words too?', 'Yes. Words and pictures are made together, because each changes what the other has to do.'],
      ['Which ad will work best?', 'We will have an opinion, but people decide. That is why we make different ideas and compare them with a small budget first.'],
      ['Can you use customer photos?', 'Only with the customer’s permission. We will help you ask.'],
    ],
    pairs: ['paid-ads', 'video', 'brand-identity'],
  },
  'video': {
    title: 'Video: short films for where people watch',
    description: 'Short films planned around the first few seconds and the place people will see them, from script and storyboard to a cut for each channel.',
    intro: 'Most videos lose people before the point. We start from the first few seconds and the place it will be watched, then plan the filming around that.',
    does: [
      ['Script and storyboard', 'You see the video on paper, scene by scene, before we film anything.'],
      ['Filming', 'At your place, in a studio or with simple set-ups your team can repeat.'],
      ['Editing', 'Cut to the length the story needs, with captions for people watching without sound.'],
      ['A cut for each channel', 'Upright for phones, wide for your website, shorter for ads.'],
    ],
    good: 'Products that are easier to show than explain, and people who come across better in person.',
    needs: ['Someone who knows the product well', 'A place to film', 'A yes on the script before filming day'],
    gets: ['Finished videos with captions', 'A version for each channel', 'The footage, to use again later'],
    faq: [
      ['Do we have to be on camera?', 'No. Hands, products, customers who agree, or drawings can all carry a video. We pick what suits you.'],
      ['How long should it be?', 'As short as the point allows. For ads that is often seconds; for a how-to it can be a few minutes.'],
      ['Can you edit what we already have?', 'Often, yes. Send it over and we will tell you honestly whether it is worth using.'],
    ],
    pairs: ['ad-creatives', 'social-media', 'creator-campaigns'],
  },
  'creator-campaigns': {
    title: 'Creator campaigns, briefed and labelled',
    description: 'We help you find people your buyers already trust, agree a fair brief with them, and make sure that paid posts are labelled as paid posts.',
    intro: 'A recommendation works when the person means it and their followers could really buy. We find those people, agree the terms and keep it honest.',
    does: [
      ['Shortlist', 'Creators whose followers live where you sell and care about what you make.'],
      ['Audience check', 'We look for signs of bought followers and empty comments before you pay anyone.'],
      ['Brief and terms', 'What to show, what not to claim, when to post and how you may reuse it, in writing.'],
      ['Clear labels', 'Paid posts are marked as paid. It is fair to viewers, and the rules in many places require it.'],
    ],
    good: 'Products people like to see used by someone real before they buy.',
    needs: ['Samples to send', 'A budget for creators’ fees', 'Claims you can prove'],
    gets: ['A checked shortlist with reasons', 'Signed terms for each creator', 'The posts, and a note on what came of them'],
    faq: [
      ['Is the creator’s fee part of your price?', 'No. We show it separately, so you can see what goes to the creator and what goes to us.'],
      ['Are bigger creators better?', 'Not always. A small audience in your own city can be worth more than a large one far away.'],
      ['What if the post is not what we agreed?', 'The written terms say what happens. We check drafts first where the creator agrees to it.'],
    ],
    pairs: ['video', 'social-media', 'e-commerce'],
  },
  'paid-ads': {
    title: 'Paid ads: search, social and video',
    description: 'Search, social and video ads looked after by a person, in an account that stays in your name, with spending moved towards what is working.',
    intro: 'Ads are easy to start and easy to waste. We set them up in your own account, watch what they bring and move the money when something is not working.',
    does: [
      ['A clean set-up', 'The account in your name, the right goals, and tracking that respects what visitors agreed to.'],
      ['Search ads', 'Shown to people already looking, with a list of searches you do not want to pay for.'],
      ['Social and video ads', 'Shown to people who do not know you yet, with pictures made for the place.'],
      ['Regular reviews', 'A person looks, changes and writes down why. You can read the reasons any time.'],
    ],
    good: 'Businesses with a clear offer and a page or phone number ready for the people who respond.',
    needs: ['A monthly ad budget you are comfortable with', 'A page that matches the ad', 'Word on which enquiries turned into sales'],
    gets: ['Ads running in your own account', 'A record of every change and its reason', 'What it cost to get each enquiry or order'],
    faq: [
      ['Does your price include the ad budget?', 'No. You pay the platform directly from your own account, so you always see what was spent.'],
      ['How much should we spend?', 'Enough to learn something, and no more than you can afford to lose while learning. We will suggest a starting point for your case.'],
      ['Can we stop at any time?', 'The ads can be paused whenever you like, because the account is yours. Our own terms are in your written plan.'],
    ],
    pairs: ['ad-creatives', 'websites', 'reporting'],
  },
  'social-media': {
    title: 'Social media: a plan, posts and replies',
    description: 'A plan, the posts and the replies, on the channels that suit you. For places and products with something to show and no time to show it.',
    intro: 'Posting every day is a job, and the ideas run out by the second week. We plan ahead, make the posts and answer people, so your page looks alive without eating your day.',
    does: [
      ['A calendar', 'What goes out, where and when. You approve it before anything is posted.'],
      ['Posts', 'Written and designed for each channel, with photos and short videos.'],
      ['Replies', 'Comments and messages answered in your voice, and passed to you when they need you.'],
      ['Fewer channels', 'We would rather do two well than six badly, and we will tell you which two.'],
    ],
    good: 'Places and products with something new to show, and owners with no time to show it.',
    needs: ['Photos from daily life at your business', 'One person to approve posts', 'Answers to the questions people ask most'],
    gets: ['An approved plan ahead of time', 'Posts made and published', 'A short note on what people responded to'],
    faq: [
      ['How often will you post?', 'As often as there is something worth saying. We agree the number with you in the plan.'],
      ['Do you buy followers?', 'No. They do not visit, and they do not buy. They only make the real numbers harder to read.'],
      ['What if someone complains in public?', 'We answer politely, tell you quickly and take the detail to a private message. We do not delete fair criticism.'],
    ],
    pairs: ['video', 'ad-creatives', 'creator-campaigns'],
  },
  'websites': {
    title: 'Websites and landing pages that load fast',
    description: 'Fast pages with one clear next step, written with you and easy to edit later. For sites that are slow, out of date or not bringing in calls.',
    intro: 'A good page answers one question and offers one next step. We write it first, design it second, and build it so that it loads fast and you can change it yourself.',
    does: [
      ['Words first', 'What the page must say, in the order a visitor needs it, before any design.'],
      ['Design', 'Your brand, on a phone first, because that is where most people will see it.'],
      ['Build', 'Light, fast pages that work with a keyboard, a screen reader and a weak signal.'],
      ['Handover', 'We show you how to edit it, and the domain and accounts stay in your name.'],
    ],
    good: 'Businesses whose site is slow, out of date, or not bringing in calls.',
    needs: ['Your domain and current site, if there is one', 'Photos, or time to take some', 'One person who gathers everyone’s comments'],
    gets: ['A tested website or landing page', 'A short guide to editing it', 'Every login, in your name'],
    faq: [
      ['Can we update it ourselves?', 'Yes. We ask what you expect to change and build it so that those parts are easy to edit.'],
      ['Do you take care of hosting?', 'We can set it up, but the account and the bill are yours. That way nothing depends on us.'],
      ['Will we lose our place in search?', 'Moving a site carries some risk. We keep old addresses pointing to the new ones and check them after launch.'],
    ],
    pairs: ['seo', 'brand-identity', 'paid-ads'],
  },
  'e-commerce': {
    title: 'E-commerce: product pages that help people buy',
    description: 'Product pages, listings and offers that settle a buyer’s doubts before the basket. For shops with plenty of visitors but too few orders.',
    intro: 'People leave a product page because of a small doubt: the size, the delivery, the return. We find those doubts and answer them before the basket.',
    does: [
      ['Product pages', 'Better photos, clear details, honest sizes and the delivery cost in plain sight.'],
      ['Marketplace listings', 'Titles, pictures and details that follow each marketplace’s rules.'],
      ['Basket and checkout', 'Fewer steps, no surprises, and a check on every kind of phone we can test.'],
      ['Offers', 'Bundles and seasonal offers worked out with your margin in mind.'],
    ],
    good: 'Shops with visitors but too few orders, and sellers moving from a marketplace to a site of their own.',
    needs: ['Access to your shop and marketplace accounts', 'Your product list with costs and stock', 'The questions customers ask before buying'],
    gets: ['Improved product pages and listings', 'A list of checkout fixes', 'What changed in orders, with the reasons we can see'],
    faq: [
      ['Which shop system do you work with?', 'Tell us what you use and we will say honestly whether we are the right people for it.'],
      ['Can you write all our product pages?', 'We usually begin with the products that sell most, learn what works, and then do the rest.'],
      ['Do you handle orders and delivery?', 'No. We help people decide to buy. Packing and shipping stay with you or your partner.'],
    ],
    pairs: ['paid-ads', 'email', 'seo'],
  },
  'email': {
    title: 'Email marketing people asked for',
    description: 'Messages that people asked for, sent when they are useful: a welcome, a reminder, a reason to come back. For businesses people buy from twice.',
    intro: 'The people who gave you their address already like you a little. We write to them when there is a reason, and leave them alone when there is not.',
    does: [
      ['Welcome', 'A first message that says who you are and what they can expect from you.'],
      ['Useful reminders', 'A basket left behind, a refill due, a booking tomorrow.'],
      ['News worth opening', 'Offers and stories, written like a person and short enough to finish.'],
      ['A clean list', 'Only people who signed up, with a clear way to leave in every message.'],
    ],
    good: 'Businesses that people buy from more than once.',
    needs: ['Your list, and how people joined it', 'An email tool, or we help you choose one', 'A calendar of offers and dates'],
    gets: ['Messages written, designed and tested', 'Automatic emails set up in your account', 'What was opened, clicked and bought'],
    faq: [
      ['Can we send to a list we bought?', 'No. Those people did not ask to hear from you, it breaks the rules in many countries, and it harms your chances of reaching the ones who did.'],
      ['How often should we write?', 'Often enough to be remembered and rarely enough to be welcome. We start slowly and watch how many people leave.'],
      ['Do you also do WhatsApp messages?', 'The same thinking applies there: only people who agreed, and only when it is useful. Ask us and we will tell you what we can do.'],
    ],
    pairs: ['e-commerce', 'websites', 'reporting'],
  },
  'reporting': {
    title: 'Marketing reports in plain words',
    description: 'What we did, what changed and what we suggest next, in words you can pass on. For owners who get plenty of numbers and too few answers.',
    intro: 'Most reports are long because nobody decided what matters. We agree a few questions with you, answer them every month and say what we would do next.',
    does: [
      ['The right questions', 'What you want to know, and which number answers it. The rest is left out.'],
      ['Tidy tracking', 'We check that enquiries and orders are counted once, and only with visitors’ consent.'],
      ['Plain words', 'The first page says what happened and why we think so. Charts come after.'],
      ['Next steps', 'Each report ends with a suggestion, and you decide.'],
    ],
    good: 'Owners who get plenty of numbers and few answers.',
    needs: ['Access to your analytics and ad accounts', 'Your sales or enquiry numbers', 'A short talk about your goals'],
    gets: ['One short report each month', 'Tracking that you can trust, with its limits explained', 'A list of what to try next'],
    faq: [
      ['Can you report on work someone else does?', 'Yes. A second pair of eyes can help. We stick to what the numbers show.'],
      ['Why do two tools show different numbers?', 'They count in different ways, and some visitors cannot be counted at all. We pick one source for each question and tell you which.'],
      ['Will you tell us when something failed?', 'Yes. It goes on the first page, with what we learned and what we suggest instead.'],
    ],
    pairs: ['paid-ads', 'seo', 'email'],
  },
};

export const allServices = groups.flatMap((g) => g.services.map((s) => ({ ...s, group: g })));
export const findService = (slug: string) => {
  const s = allServices.find((x) => x.slug === slug);
  if (!s) throw new Error(`No service called "${slug}" in src/data/services.ts`);
  return s;
};
