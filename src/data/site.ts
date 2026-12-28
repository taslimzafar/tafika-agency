/**
 * Everything only the owner knows. `null` shows a visible [PLACEHOLDER] on the site.
 * Fill a value here and it appears everywhere it is used. See TODO.md.
 */
type Maybe = string | null;

export const site = {
  name: 'Tafika',
  /** What Tafika does, in one line. */
  oneLine: 'Tafika is one agency for search, creative and ads.' as Maybe,
  email: 'tafikatech@gmail.com' as Maybe,
  phone: '+91 87870 29209' as Maybe,
  whatsapp: '+91 87870 29209' as Maybe,
  /** Real addresses only. `lines` is the street address; leave it empty to show just the city. */
  offices: [{ country: 'India', city: 'Greater Noida', lines: [] }] as { country: string; city: string; note?: string; lines: string[] }[],
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/tafikatech/' },
    { label: 'X', href: 'https://x.com/tafika_tech' },
  ] as { label: string; href: string }[],
  /** Only the name, such as 'example.com'. Setting it turns on the sitemap, page addresses and the link preview picture. */
  domain: null as Maybe,
  /**
   * Where forms are sent: a URL that accepts a POST and answers with a 2xx status when it has the message.
   * While this is null, forms open the visitor's email app addressed to `email`.
   * While both are null, forms say plainly that they are not connected. They never claim to have sent anything.
   */
  formEndpoint: null as Maybe,
  /** 'reach' | 'petal' | 'bridge': see /logo-options */
  logo: 'reach' as 'reach' | 'petal' | 'bridge',
};
