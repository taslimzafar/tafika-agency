/** Plans, comparison and questions. DRAFT until the owner confirms them. */

export interface Plan {
  id: string; name: string;
  /** e.g. '₹50,000'. While null the card says "Price on request". */
  price: string | null;
  /** e.g. '/month', shown only beside a real price. */
  per?: string;
  text: string; cta: string; points: string[];
  recommended?: boolean;
}

export const plans: Plan[] = [
  { id: 'project', name: 'One project', price: null,
    text: 'For one clear job with an end: a logo, a website, or a check of your search results.',
    cta: 'Price my project',
    points: [
      'One service from our list',
      'A written plan and price before we start',
      'Drafts you approve along the way',
      'All final files handed over to you',
    ] },
  { id: 'monthly', name: 'Every month', price: null, per: '/month', recommended: true,
    text: 'For a business that wants search, creative and ads looked after together, by one team.',
    cta: 'Price a monthly plan',
    points: [
      'Services from See, Make and Run, mixed to suit you',
      'One plan for the month, agreed with you first',
      'Drafts you approve before anything goes out',
      'A report each month, in plain words',
      'Accounts and files stay in your name',
    ] },
  { id: 'brands', name: 'Several brands', price: null,
    text: 'For companies with more than one brand, city or language to keep in step.',
    cta: 'Talk it through',
    points: [
      'Everything in Every month',
      'A separate plan and report for each brand',
      'Shared brand rules, so nothing drifts apart',
      'Scope and price written around you',
    ] },
];

/** One value per plan, in the order above. `true` is a tick, `null` is "not included", '?' is still to be decided by the owner. */
export const compare: { row: string; values: (string | boolean | null)[] }[] = [
  { row: 'Best for', values: ['One job', 'Steady growth', 'Many brands'] },
  { row: 'Services', values: ['One', 'A mix of all three groups', 'Any, per brand'] },
  { row: 'Written plan and price first', values: [true, true, true] },
  { row: 'You approve every draft', values: [true, true, true] },
  { row: 'Accounts and files in your name', values: [true, true, true] },
  { row: 'Work carries on each month', values: [null, true, true] },
  { row: 'Reports', values: ['At the end', 'Every month', 'Every month, per brand'] },
  { row: 'Ad spend', values: ['Paid by you', 'Paid by you', 'Paid by you'] },
  { row: 'Minimum term', values: [null, 'None: 30 days’ notice', 'None: 30 days’ notice'] },
];

export const questions = [
  { q: 'How do we start?', a: 'Send us your name, email and a line about the job. We talk once, look at where you stand today, and then send a plan with a price. You can change it, or say no.' },
  { q: 'Why is there no price on the page?', a: 'Because the same service can be a small job or a large one. Rather than show a number that may not be yours, we ask a few questions and put your price in writing before any work starts.' },
  { q: 'Is the money for ads included?', a: 'No. Our price covers our work. What you spend on ads goes from you to Google, Meta or any other platform, through an account in your name, so you can always see where it went.' },
  { q: 'Who owns the accounts and the files?', a: 'You do. Ad accounts, website, designs and videos stay in your name. If we stop working together, you keep them.' },
  { q: 'How soon will I see results?', a: 'It depends on the work. Ads can bring visits soon after they go live, though it takes a while to learn which ones work. Search is slower and usually takes months. We will tell you what to expect for your case before you commit.' },
  { q: 'Can you promise the top spot on Google?', a: 'No, and nobody honestly can. Google decides that, not agencies. What we can do is fix what holds you back, publish pages worth finding, and show you what changed.' },
  { q: 'Can I begin with one service and add more?', a: 'Yes. Many jobs are better that way. Start with the one that bothers you most, see how we work, and add to it when you are ready.' },
];
