import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.switchToAria}
      data-testid="language-switcher"
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#B8A88A]/45 bg-[#0A0A0A]/75 px-3 py-1.5 text-[11px] font-medium text-[#ECE6D8] transition-colors duration-200 hover:border-[#B8A88A] hover:bg-[#B8A88A]/14 cursor-pointer ${className}`}
    >
      <Globe size={12} className="shrink-0 text-[#B8A88A]" aria-hidden="true" />
      <span dir={lang === 'en' ? 'rtl' : 'ltr'}>{t.switchToLabel}</span>
    </button>
  );
}
