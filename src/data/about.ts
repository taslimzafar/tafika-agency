/** About page. `null` shows a [PLACEHOLDER]. The team section is hidden while `people` is empty. The texts are DRAFTS: only the owner knows the real story. */
export const about = {
  started: '2026' as string | null,
  city: 'Greater Noida' as string | null,
  team: '4 people' as string | null,
  /** Real people only, with their agreement. */
  people: [
    { name: 'Faiz Alam', role: 'Co-founder' },
    { name: 'Taslim Zafar', role: 'Co-founder' },
    { name: 'Mohd Fahad', role: 'Co-founder' },
    { name: 'Kaif Azmi', role: 'Co-founder' },
  ] as { name: string; role: string }[],
  story: [
    'One supplier does the logo, another the website, a third the ads. Each does their part well, and nobody is asked whether the parts fit. The owner ends up carrying messages between them.',
    'Tafika is set up the other way round. The people who find out what your buyers are looking for sit with the people who make the ads, and with the people who run them. What one learns, the others use the same week.',
    'You do not have to buy all of it. Many jobs need one service and a clear end, and we are happy with those. But when the work does grow, it grows from the same plan.',
  ],
  beliefs: [
    { title: 'Look before you make', text: 'We check what is really happening first. Sometimes the answer is that you do not need the thing you came for.' },
    { title: 'Say it plainly', text: 'If a sentence only makes sense to other agencies, we have not finished writing it.' },
    { title: 'It belongs to you', text: 'Accounts, files, website and data are in your name from the first day, not on the last.' },
    { title: 'Bad news early', text: 'When something is not working you hear it from us, with what we would do instead.' },
  ],
};
