import { useRef } from 'react';
import { useRevealOnScroll } from '../hooks/useMotionPreferences';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';

export function LanguagesSection() {
  const { t, lang } = useLanguage();
  const { portfolio } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useRevealOnScroll(sectionRef, 0.1);

  return (
    <section
      id="languages"
      ref={sectionRef}
      aria-labelledby="languages-heading"
      className="relative w-full border-t border-[#F2EFE9]/10 px-5 pt-28 pb-24 sm:px-8 md:px-12 md:pt-36 md:pb-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div
          className={`reveal pb-12 md:pb-14 ${isVisible ? 'is-visible' : ''}`}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            {t.languages.eyebrow}
          </p>
          <h2
            id="languages-heading"
            className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
            style={{
              fontSize: 'clamp(2.9rem, 7.8vw, 6.4rem)',
              lineHeight: 0.92,
            }}
          >
            {t.languages.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {portfolio.languages.map((item, idx) => {
            const language = item.language[lang] || item.language.en;
            const proficiency = item.proficiency[lang] || item.proficiency.en;

            return (
              <article
                key={`${item.code}-${idx}`}
                className={`reveal flex h-full flex-col justify-between border border-[#F2EFE9]/12 bg-[#0F0F0E]/82 p-7 sm:p-9 transition-colors duration-200 hover:border-[#B8A88A]/55 ${
                  isVisible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${idx * 65}ms` }}
              >
                <div>
                  <span
                    dir="ltr"
                    className="font-mono text-xs tracking-[0.22em] text-[#B8A88A]"
                  >
                    {item.code}
                  </span>
                  <h3 className="font-display mt-5 text-3xl sm:text-[2.3rem] uppercase leading-[1] tracking-[0.005em] text-[#ECE6D8]">
                    {language}
                  </h3>
                </div>

                <p className="mt-6 border-t border-[#B8A88A]/25 pt-4 text-sm font-light leading-[1.65] text-[#F2EFE9]/78">
                  {proficiency}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
