import { useRef } from 'react';
import { useRevealOnScroll } from '../hooks/useMotionPreferences';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';

export function EducationSection() {
  const { t, lang } = useLanguage();
  const { portfolio } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useRevealOnScroll(sectionRef, 0.1);

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="relative w-full border-t border-[#F2EFE9]/10 bg-[#0D0D0C]/80 px-5 pt-28 pb-24 sm:px-8 md:px-12 md:pt-36 md:pb-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div
          className={`reveal pb-12 md:pb-14 ${isVisible ? 'is-visible' : ''}`}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            {t.education.eyebrow}
          </p>
          <h2
            id="education-heading"
            className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
            style={{
              fontSize: 'clamp(2.7rem, 7.4vw, 6.2rem)',
              lineHeight: 0.96,
            }}
          >
            {t.education.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {portfolio.education.map((item, idx) => {
            const title = item.title[lang] || item.title.en;
            const institution = item.institution?.[lang] || item.institution?.en;

            return (
              <article
                key={`${item.code}-${idx}`}
                className={`reveal flex h-full flex-col justify-between border border-[#F2EFE9]/12 bg-[#0A0A09]/92 p-7 sm:p-9 transition-colors duration-200 hover:border-[#B8A88A]/55 ${
                  isVisible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${(idx % 2) * 70}ms` }}
              >
                <div>
                  <span
                    dir="ltr"
                    className="font-mono text-xs tracking-[0.22em] text-[#B8A88A]"
                  >
                    {item.code}
                  </span>
                  <h3 className="font-display mt-5 text-2xl sm:text-[1.95rem] uppercase leading-[1.08] tracking-[0.005em] text-[#ECE6D8]">
                    {title}
                  </h3>
                </div>

                {institution && (
                  <p className="mt-6 border-t border-[#F2EFE9]/10 pt-4 text-xs sm:text-sm font-light uppercase tracking-[0.18em] text-[#F2EFE9]/72">
                    {institution}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
