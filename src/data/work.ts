/**
 * Work that may be shown. Real clients only, with their written permission, and results that can be proved.
 * While this is empty, /work says so plainly.
 */
export interface Case { client: string; service: string; title: string; text: string; result?: string; source?: string }
export const cases: Case[] = [];

/** How a job runs. DRAFT until the owner confirms it. */
export const steps = [
  { name: 'Listen', tag: 'We talk', text: 'One call about what you sell, who buys it and what you have already tried.',
    you: 'Tell us what is not working', keep: 'A short note of what we understood' },
  { name: 'Look', tag: 'We check', text: 'We look at your search results, website, ads and rivals the way a buyer would.',
    you: 'Give us access where it is needed', keep: 'A list of what we found, most useful first' },
  { name: 'Plan', tag: 'You decide', text: 'You get the work, the order, the price and what we need from you, in writing.',
    you: 'Change it, accept it or say no', keep: 'The plan, whatever you decide' },
  { name: 'Make', tag: 'You approve', text: 'Drafts come early, while changes are still easy. Nothing goes out until you have seen it.',
    you: 'Tell us what is right and wrong', keep: 'Final files, in your name' },
  { name: 'Run', tag: 'We look after it', text: 'We launch, watch what happens and move effort towards what works.',
    you: 'Tell us which enquiries became sales', keep: 'Your accounts, with every change noted' },
  { name: 'Report', tag: 'We explain', text: 'What we did, what changed and what we would do next, including what went badly.',
    you: 'Choose the next step', keep: 'A report in plain words' },
];
