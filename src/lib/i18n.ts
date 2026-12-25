export type Language = 'en' | 'ar';

export const LANGUAGE_STORAGE_KEY = 'eslam_portfolio_lang';

export function getTextDirection(lang: Language): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function resolveStoredLanguage(raw: string | null | undefined): Language {
  return raw === 'ar' ? 'ar' : 'en';
}

export function readSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    return resolveStoredLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: Language): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors (e.g. private browsing restrictions)
  }
}

export function applyDocumentLanguage(lang: Language, title: string): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  document.documentElement.dir = getTextDirection(lang);
  document.title = title;
}
