/**
 * Work that may be shown. Real clients only, with their written permission, and results that can be proved.
 * While this is empty, /work says so plainly.
 */
export interface Case { client: string; service: string; title: string; text: string; result?: string; source?: string }
export const cases: Case[] = [];

/** How a job runs. DRAFT until the owner confirms it. `scene` is the picture on /work, from src/components/Sample.astro. */
export const steps = [
  { name: 'Listen', scene: 'listen', tag: 'We talk', text: 'One call about what you sell, who buys it and what you have already tried.',
    you: 'Tell us what is not working', keep: 'A short note of what we understood' },
  { name: 'Look', scene: 'seo', tag: 'We check', text: 'We look at your search results, website, ads and rivals the way a buyer would.',
    you: 'Give us access where it is needed', keep: 'A list of what we found, most useful first' },
  { name: 'Plan', scene: 'plan', tag: 'You decide', text: 'You get the work, the order, the price and what we need from you, in writing.',
    you: 'Change it, accept it or say no', keep: 'The plan, whatever you decide' },
  { name: 'Make', scene: 'draft', tag: 'You approve', text: 'Drafts come early, while changes are still easy. Nothing goes out until you have seen it.',
    you: 'Tell us what is right and wrong', keep: 'Final files, in your name' },
  { name: 'Run', scene: 'paid-ads', tag: 'We look after it', text: 'We launch, watch what happens and move effort towards what works.',
    you: 'Tell us which enquiries became sales', keep: 'Your accounts, with every change noted' },
  { name: 'Report', scene: 'reporting', tag: 'We explain', text: 'What we did, what changed and what we would do next, including what went badly.',
    you: 'Choose the next step', keep: 'A report in plain words' },
];

/** Made-up examples for the switch on the home page: one line for each step above, in the same order. Always shown with the word "Example". */
export const examples: { id: string; name: string; who: string; lines: string[] }[] = [
  { id: 'shop', name: 'Shop', who: 'A shoe repair shop', lines: [
    'The owner says the phone goes quiet after six, just when people finish work.',
    'The map still shows last year’s hours, and no page names a price.',
    'Correct the map first, then write a price page, then try one small search ad.',
    'Two versions of the price page, read and marked up by the owner.',
    'The ad runs in the evening, when people search on the way home.',
    'The price page was read a lot. The ad was not worth its cost, so it stops.' ] },
  { id: 'clinic', name: 'Clinic', who: 'A dental clinic', lines: [
    'Patients ask the same three questions on the phone all day.',
    'The website answers none of them, and the booking link is broken.',
    'Repair the booking link, then write one page for each question.',
    'The dentists read and correct every medical sentence.',
    'The pages go live one at a time, so it is clear which one helps.',
    'Fewer calls about parking. Booking on a phone still takes too many steps.' ] },
  { id: 'restaurant', name: 'Restaurant', who: 'A family restaurant', lines: [
    'Full on Saturday, half empty on Tuesday.',
    'The menu online is a photo that nobody can read on a phone.',
    'A menu people can read, new photos, then posts about the weekday dishes.',
    'One morning of filming in the kitchen. The cook picks the shots.',
    'Posts go out before lunch, and somebody answers the messages.',
    'The menu page was read most. The long video was skipped, so the next one is short.' ] },
  { id: 'services', name: 'Services', who: 'A plumbing firm', lines: [
    'Most calls come from streets that are too far away to serve.',
    'The ads run across the whole city, day and night.',
    'Fewer streets, fewer hours, and a page for each kind of job.',
    'Three short ads, each for one job. The owner drops the third.',
    'The ads run only where the vans go.',
    'Fewer calls, but more of them from the right streets. One ad still needs work.' ] },
];
