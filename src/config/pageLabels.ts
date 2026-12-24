import type { Locale } from './site';

export const pageLabels = {
  home: { sr: 'Početna', en: 'Home' },
  about: { sr: 'O nama', en: 'About us' },
  guide: { sr: 'Vodič', en: 'Guide' },
  calculator: { sr: 'Kalkulator', en: 'Calculator' },
  inspection: { sr: 'Tehnički pregledi', en: 'Vehicle inspections' },
  ransomware: { sr: 'Zaštita od ransomware-a', en: 'Ransomware protection' },
  katastrofa: { sr: 'Oporavak posle katastrofe', en: 'Disaster recovery' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof pageLabels;
export type SubpageKey = Exclude<PageKey, 'home'>;
