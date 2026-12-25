import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  applyDocumentLanguage,
  getTextDirection,
  readSavedLanguage,
  saveLanguage,
  type Language,
} from '../lib/i18n';
import { TRANSLATIONS, type SiteTranslations } from '../lib/translations';

interface LanguageContextValue {
  lang: Language;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  t: SiteTranslations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => readSavedLanguage());

  const t = TRANSLATIONS[lang];
  const dir = getTextDirection(lang);
  const isRtl = lang === 'ar';

  useEffect(() => {
    applyDocumentLanguage(lang, t.documentTitle);
    saveLanguage(lang);
  }, [lang, t.documentTitle]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ lang, dir, isRtl, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
