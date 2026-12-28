/**
 * Everything only the owner knows. `null` shows a visible [PLACEHOLDER] on the site.
 * Fill a value here and it appears everywhere it is used. See TODO.md.
 */
type Maybe = string | null;

export const site = {
  name: 'Tafika',
  /** What Tafika does, in one line. */
  oneLine: null as Maybe,
  email: null as Maybe,
  phone: null as Maybe,
  whatsapp: null as Maybe,
  /** Real addresses only. */
  offices: [] as { country: string; city: string; note?: string; lines: string[] }[],
  socials: [] as { label: string; href: string }[],
  domain: null as Maybe,
  /** 'reach' | 'petal' | 'bridge': see /logo-options */
  logo: 'reach' as 'reach' | 'petal' | 'bridge',
};
