/** Words for the home page sections. DRAFT until the owner confirms them. */

/** The four loose ends in the opening picture. */
export const loose = [
  { name: 'Old website' },
  { name: 'Random posts' },
  { name: 'Boosted ads' },
  { name: 'Unanswered messages' },
] as const;

/** The sentences after the opening: first what usually happens, then what Tafika does. */
export const statement = {
  was: 'One supplier does the logo, another the website, a third the ads. Nobody checks that the parts fit.',
  now: 'Tafika is one team for all of it, working from one plan that you have read and agreed.',
};

/** Logo strip: real clients only. While this is empty, `channels` is shown as plain text. */
export const clients: { name: string; logo?: string }[] = [];
export const channels = [
  'Google Search', 'Google Maps', 'YouTube', 'Instagram', 'Facebook', 'WhatsApp',
  'LinkedIn', 'Pinterest', 'Amazon', 'Shopify', 'WordPress', 'Email',
];

/** Fair comparison: what each choice is good at, then what it asks of you. No company names. */
export const choices = [
  { name: 'In-house team', best: 'Work that is steady all year', good: 'They know you better than anyone, and are quick to ask.',
    asks: 'You hire, train and manage them. Few small teams cover search, design and ads at once.' },
  { name: 'Freelancers', best: 'One clear task', good: 'Skilled, flexible and good value for a single job.',
    asks: 'With several, you become the project manager and join their parts up.' },
  { name: 'Large agency', best: 'Big launches in many markets', good: 'They can put many people on a problem at short notice.',
    asks: 'Smaller clients may wait longer, and speak less often to the people doing the work.' },
  { name: 'Tafika', us: true, best: 'Search, creative and ads that should fit together', good: 'One team and one plan, so you do not have to join the parts up.',
    asks: 'We are four people. For one small task a freelancer may be enough; for many markets at once, a large agency has more hands.' },
] as { name: string; us?: boolean; best: string; good: string; asks: string }[];
