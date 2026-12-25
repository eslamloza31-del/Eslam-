import { useRef } from 'react';
import { useRevealOnScroll } from '../hooks/useMotionPreferences';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';

export function ExperienceSection() {
  const { t, lang } = useLanguage();
  const { portfolio } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useRevealOnScroll(sectionRef, 0.1);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative w-full border-t border-[#F2EFE9]/10 bg-[#0D0D0C]/80 px-5 pt-28 pb-24 sm:px-8 md:px-12 md:pt-36 md:pb-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div
          className={`reveal pb-12 md:pb-14 ${isVisible ? 'is-visible' : ''}`}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            {t.experience.eyebrow}
          </p>
          <h2
            id="experience-heading"
            className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
            style={{
              fontSize: 'clamp(2.9rem, 7.8vw, 6.4rem)',
              lineHeight: 0.92,
            }}
          >
            {t.experience.title}
          </h2>
        </div>

        <div className="divide-y divide-[#F2EFE9]/12 border-t border-b border-[#F2EFE9]/12">
          {portfolio.experience.map((item, idx) => {
            const organization = item.organization[lang] || item.organization.en;
            const location = item.location?.[lang] || item.location?.en;
            const period = item.period[lang] || item.period.en;
            const role = item.role?.[lang] || item.role?.en;
            const summary = item.summary?.[lang] || item.summary?.en;

            return (
              <article
                key={`${item.code}-${idx}`}
                className={`reveal grid grid-cols-1 gap-4 py-8 transition-colors md:grid-cols-12 md:gap-8 md:py-10 ${
                  isVisible ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div className="flex items-baseline gap-4 md:col-span-4 md:flex-col md:gap-2">
                  <span
                    dir="ltr"
                    className="font-mono text-xs tracking-[0.22em] text-[#B8A88A]"
                  >
                    {item.code}
                  </span>
                  <p
                    className={`text-xs uppercase tracking-[0.2em] text-[#F2EFE9]/68 ${
                      /^[0-9–A-Za-z ]+$/.test(period) ? 'font-mono' : 'font-sans'
                    }`}
                  >
                    {period}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-display text-3xl sm:text-4xl uppercase leading-[1] tracking-[0.005em] text-[#ECE6D8]">
                    <span
                      data-latin-display={
                        /^[A-Za-z0-9 ]+$/.test(organization) ? 'true' : undefined
                      }
                    >
                      {organization}
                    </span>
                    {location && (
                      <span className="mt-1.5 block font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#B8A88A] sm:mt-2 sm:inline sm:before:mx-3 sm:before:text-[#F2EFE9]/28 sm:before:content-['•']">
                        {location}
                      </span>
                    )}
                  </h3>

                  {role && (
                    <p className="mt-3 text-sm sm:text-[15px] font-medium tracking-wide text-[#F2EFE9]/90">
                      {role}
                    </p>
                  )}

                  {summary && (
                    <p className="mt-3 max-w-[66ch] text-sm sm:text-[15px] font-light leading-[1.7] text-[#F2EFE9]/72">
                      {summary}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
