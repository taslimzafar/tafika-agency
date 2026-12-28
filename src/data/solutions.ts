/** Each card opens its own section on /solutions. DRAFT list: owner to confirm. */
export interface Solution { id: string; name: string; line: string; art: string }

export const roles: Solution[] = [
  { id: 'founders', name: 'Founders', line: 'One team to brief, not five.', art: 'scene-5' },
  { id: 'marketing-leads', name: 'Marketing leads', line: 'Extra hands for a full plan.', art: 'scene-6' },
  { id: 'shop-owners', name: 'Shop owners', line: 'More visits, online and at the door.', art: 'scene-1' },
  { id: 'content-teams', name: 'Content teams', line: 'Pages that answer real questions.', art: 'scene-2' },
];
export const industries: Solution[] = [
  { id: 'retail', name: 'Retail', line: 'Product pages, feeds and offers.', art: 'retail' },
  { id: 'food', name: 'Food & hospitality', line: 'Be the place people pick tonight.', art: 'food' },
  { id: 'education', name: 'Education', line: 'Reach families before admissions.', art: 'education' },
  { id: 'health', name: 'Health & clinics', line: 'Clear pages, careful claims.', art: 'health' },
];
export const solutionHref = (s: Solution) => `/solutions#${s.id}`;
