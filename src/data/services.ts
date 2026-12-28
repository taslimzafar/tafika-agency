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
