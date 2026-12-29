/** Words for the home page sections. DRAFT until the owner confirms them. */

/** The four loose ends in the opening picture. */
export const loose = [
  { name: 'Old website', art: 'site', tint: 'butter' },
  { name: 'Random posts', art: 'posts', tint: 'lilac' },
  { name: 'Boosted ads', art: 'boost', tint: 'coral' },
  { name: 'Unanswered messages', art: 'inbox', tint: 'sky' },
] as const;

/** Logo strip: real clients only. While this is empty, `channels` is shown as plain text. */
export const clients: { name: string; logo?: string }[] = [];
export const channels = [
  'Google Search', 'Google Maps', 'YouTube', 'Instagram', 'Facebook', 'WhatsApp',
  'LinkedIn', 'Pinterest', 'Amazon', 'Shopify', 'WordPress', 'Email',
];

/** Process and promises, shown until there are real results. */
export const process = [
  { look: 'dark', when: 'First', big: 'Listen', text: 'One call about what you sell, who buys it and what you have already tried.' },
  { look: 'indigo', when: 'Then', big: 'Plan', sub: 'In writing',
    title: 'You see the plan and the price before any work starts.',
    text: 'It says what we will do, in what order, what it costs and what we need from you. Change it, or say no.',
    promise: 'Our promise: nothing begins without your yes' },
  { look: 'white', when: 'You keep', big: 'The keys', text: 'Your ad accounts, files and website stay in your name, not ours.' },
  { look: 'butter', when: 'Next', big: 'Make & run', sub: 'In small steps',
    title: 'You approve the work before anyone else sees it.',
    text: 'We share drafts early, while changes are still easy, and launch when you are happy with them.',
    promise: 'Our promise: no surprise posts or ads' },
  { look: 'coral', when: 'Always', big: 'Report', sub: 'In plain words',
    title: 'If something is not working, you hear it from us first.',
    text: 'Each report says what we did, what changed and what we would do next, including the parts that went badly.',
    promise: 'Our promise: no hiding behind numbers' },
] as const;

/** Fair comparison: what each choice is good at, then what it asks of you. No company names. */
export const options = [
  { tint: 'butter', best: 'Best when the work is steady all year', name: 'An in-house team', gist: 'Knows you better than anyone',
    text: 'They are close to the product and quick to ask. You also hire, train and manage them, and few small teams cover search, design and ads all at once.' },
  { tint: 'lilac', best: 'Best for one clear task', name: 'Freelancers', gist: 'Skilled, flexible, good value',
    text: 'A good one is hard to beat for a single job. With several, you become the project manager: each sees their own part, and you join them up.' },
  { tint: 'coral', best: 'Best for big launches in many markets', name: 'Large agencies', gist: 'Deep teams, wide reach',
    text: 'They can put many people on a problem at short notice. Smaller clients may wait longer for changes and speak to the people doing the work less often.' },
] as const;
