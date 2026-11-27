// ── i18n helpers ─────────────────────────────────────────────────────────
// Spanish is the default language (served at "/"); English lives under "/en".
export type Lang = 'es' | 'en';

export const prefix = (lang: Lang) => (lang === 'en' ? '/en' : '');
export const cvPath = (lang: Lang) => `${prefix(lang)}/cv`;
export const homePath = (lang: Lang) => `${prefix(lang)}/`;
export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

// Content entries keep Spanish as the base fields and may carry an optional
// `en` block with the English overrides. Missing keys fall back to Spanish.
export function localize<T extends { en?: object }>(data: T, lang: Lang): Omit<T, 'en'> {
  const { en, ...base } = data;
  return (lang === 'en' && en ? { ...base, ...en } : base) as Omit<T, 'en'>;
}
