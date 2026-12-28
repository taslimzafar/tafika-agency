/** Each card opens its own section on /solutions. DRAFT list and wording: owner to confirm. */
export interface Solution {
  id: string; name: string; line: string; art: string;
  /** What usually gets in the way, then how we would help. */
  head: string; text: string;
  /** Where we would start, in order. Slugs from services.ts. */
  start: [string, string, string];
}

export const roles: Solution[] = [
  { id: 'founders', name: 'Founders', line: 'One team to brief, not five.', art: 'scene-5',
    head: 'You have the idea and no spare hours.',
    text: 'You should not have to explain the business five times to five suppliers. Tell us once. We agree what comes first, and leave the rest until it is worth doing.',
    start: ['brand-identity', 'websites', 'paid-ads'] },
  { id: 'marketing-leads', name: 'Marketing leads', line: 'Extra hands for a full plan.', art: 'scene-6',
    head: 'The plan is good. There are not enough people.',
    text: 'We take the pieces your team cannot get to, work in your files and follow your rules. You keep the plan, and get a report you can pass upwards without rewriting it.',
    start: ['ad-creatives', 'seo', 'reporting'] },
  { id: 'shop-owners', name: 'Shop owners', line: 'More visits, online and at the door.', art: 'scene-1',
    head: 'People nearby are looking. Help them find you.',
    text: 'A correct map listing, a page that says what you sell and when you are open, and a few posts that look like your shop. Small things first, because they are quick to put right.',
    start: ['seo', 'social-media', 'websites'] },
  { id: 'content-teams', name: 'Content teams', line: 'Pages that answer real questions.', art: 'scene-2',
    head: 'Plenty is written. Not enough is found.',
    text: 'We show you what people ask, which of your pages could answer it, and what is missing. Your writers write; we help with the list, the order and the checks.',
    start: ['ai-search-visibility', 'seo', 'competitor-research'] },
];
export const industries: Solution[] = [
  { id: 'retail', name: 'Retail', line: 'Product pages, feeds and offers.', art: 'retail',
    head: 'Help people decide before they reach the basket.',
    text: 'Clear photos, sizes that can be trusted and the delivery cost up front. Then ads that lead to the right product, and an email when there is a reason to come back.',
    start: ['e-commerce', 'paid-ads', 'email'] },
  { id: 'food', name: 'Food & hospitality', line: 'Be the place people pick tonight.', art: 'food',
    head: 'The choice is made on a phone, while hungry.',
    text: 'Your menu, hours and photos have to be right wherever people look. After that, short videos and posts that show the place as it really is.',
    start: ['social-media', 'seo', 'video'] },
  { id: 'education', name: 'Education', line: 'Reach families before admissions.', art: 'education',
    head: 'Families start asking long before they apply.',
    text: 'We put fees, dates, courses and daily life where they can be found early, and plan ads around the admissions calendar. No promises about results that you cannot keep.',
    start: ['websites', 'seo', 'paid-ads'] },
  { id: 'health', name: 'Health & clinics', line: 'Clear pages, careful claims.', art: 'health',
    head: 'People are worried. Be clear and be careful.',
    text: 'Plain pages about what you treat, who will see them and how to book. Your clinicians approve every medical sentence, and we do not advertise cures.',
    start: ['websites', 'seo', 'reporting'] },
];
export const solutionHref = (s: Solution) => `/solutions#${s.id}`;
