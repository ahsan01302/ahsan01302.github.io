import { ar } from './ar';
import { en } from './en';
import type { Content, Lang } from './types';

export type { Content, Lang } from './types';

export const languages: Record<Lang, { label: string; dir: 'ltr' | 'rtl'; ogLocale: string }> = {
  en: { label: 'English', dir: 'ltr', ogLocale: 'en_US' },
  ar: { label: 'العربية', dir: 'rtl', ogLocale: 'ar_AR' },
};

const content: Record<Lang, Content> = { en, ar };

export function t(lang: Lang): Content {
  return content[lang];
}

/** `[...lang]` route param: undefined for English (site root), 'ar' for Arabic. */
export function langPaths() {
  return [{ params: { lang: undefined } }, { params: { lang: 'ar' } }];
}

export function langFromParam(param: string | undefined): Lang {
  return param === 'ar' ? 'ar' : 'en';
}

/** Localised URL for a language-free path such as '/' or '/projects/'. */
export function localePath(lang: Lang, path: string): string {
  return lang === 'en' ? path : `/${lang}${path}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'ar' : 'en';
}
