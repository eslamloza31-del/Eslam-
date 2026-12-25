import { useRef } from 'react';
import { useRevealOnScroll } from '../hooks/useMotionPreferences';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';

export function SkillsSection() {
  const { t } = useLanguage();
  const { portfolio } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useRevealOnScroll(sectionRef, 0.1);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="relative w-full border-t border-[#F2EFE9]/10 px-5 pt-28 pb-24 sm:px-8 md:px-12 md:pt-36 md:pb-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div
          className={`reveal pb-12 md:pb-14 ${isVisible ? 'is-visible' : ''}`}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            {t.skills.eyebrow}
          </p>
          <h2
            id="skills-heading"
            className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
            style={{
              fontSize: 'clamp(2.9rem, 7.8vw, 6.4rem)',
              lineHeight: 0.92,
            }}
          >
            {t.skills.title}
          </h2>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {portfolio.skills.map((skill, idx) => (
            <li
              key={`${skill}-${idx}`}
              className={`reveal border border-[#F2EFE9]/12 bg-[#0F0F0E]/82 px-5 py-6 sm:px-7 sm:py-7 transition-colors duration-200 hover:border-[#B8A88A]/55 hover:bg-[#141412] ${
                isVisible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${(idx % 4) * 45}ms` }}
            >
              <span
                dir="ltr"
                className="font-mono block text-[11px] tracking-[0.22em] text-[#B8A88A]"
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span
                dir="ltr"
                data-latin-display="true"
                className="font-display mt-4 block text-2xl sm:text-[1.75rem] uppercase leading-[1] tracking-[0.01em] text-[#ECE6D8]"
              >
                {skill}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
