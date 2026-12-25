import { Layers, Maximize2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';
import type { LightboxImageItem } from './MediaLightbox';

interface LogoDesignShowcaseSectionProps {
  onOpenImage: (items: readonly LightboxImageItem[], index: number) => void;
}

export function LogoDesignShowcaseSection({
  onOpenImage,
}: LogoDesignShowcaseSectionProps) {
  const { t, lang } = useLanguage();
  const { portfolio } = usePortfolio();
  const copy = t.work.logoDesignShowcase;
  const collection = portfolio.logoDesign;

  if (!collection || collection.logos.length === 0) return null;

  const eyebrow = collection.eyebrow[lang] || copy.eyebrow;
  const sectionTitle = collection.sectionTitle[lang] || copy.sectionTitle;

  const lightboxItems: readonly LightboxImageItem[] = collection.logos.map((logo) => {
    const logoTitle = logo.title[lang] || logo.title.en;
    return {
      id: logo.id,
      src: logo.src,
      alt: logo.alt[lang] || logo.alt.en,
      label: `${logo.code} — ${logoTitle}`,
    };
  });

  const countLabel =
    collection.logos.length === 6
      ? copy.logosCount
      : `${collection.logos.length} ${copy.logosPluralLabel}`;

  return (
    <div
      id="logo-design-showcase"
      aria-labelledby="logo-design-showcase-heading"
      className="mt-20 border-t border-[#F2EFE9]/12 pt-16 sm:mt-24 sm:pt-20"
    >
      {/* Editorial Header */}
      <div className="flex flex-col gap-6 border-b border-[#F2EFE9]/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            <span dir="ltr" className="font-mono">08</span> &mdash; {eyebrow}
          </p>
          <h3
            id="logo-design-showcase-heading"
            data-latin-display={
              /^[A-Za-z0-9 &/-]+$/.test(sectionTitle) ? 'true' : undefined
            }
            className="font-display mt-3 uppercase text-[#ECE6D8] tracking-[-0.01em]"
            style={{
              fontSize: 'clamp(2.2rem, 5.4vw, 4.4rem)',
              lineHeight: 0.94,
            }}
          >
            {sectionTitle}
          </h3>
        </div>

        <div className="inline-flex items-center gap-2 border-s border-[#B8A88A]/45 ps-4 text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9]/68 lg:border-s-0 lg:ps-0 lg:border-e lg:pe-4">
          <Layers size={13} className="text-[#B8A88A]" aria-hidden="true" />
          <span>{countLabel}</span>
        </div>
      </div>

      {/* 3x2 Editorial Logo Grid */}
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
        {collection.logos.map((logo, idx) => {
          const logoTitle = logo.title[lang] || logo.title.en;
          const logoDesc = logo.description[lang] || logo.description.en;
          const logoAlt = logo.alt[lang] || logo.alt.en;

          return (
            <figure key={logo.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onOpenImage(lightboxItems, idx)}
                aria-label={`${copy.enlargeLabel} — ${logoTitle}`}
                className="relative block w-full overflow-hidden border border-[#F2EFE9]/14 bg-[#0D0D0C] text-start transition-colors duration-200 hover:border-[#B8A88A]/70 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-2.5 z-10 h-3 w-3 border-l border-t border-[#B8A88A]/45 transition-colors group-hover:border-[#B8A88A]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-2.5 z-10 h-3 w-3 border-r border-t border-[#B8A88A]/45 transition-colors group-hover:border-[#B8A88A]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-3 w-3 border-b border-l border-[#B8A88A]/45 transition-colors group-hover:border-[#B8A88A]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 h-3 w-3 border-b border-r border-[#B8A88A]/45 transition-colors group-hover:border-[#B8A88A]"
                />

                <div className="aspect-[3/4] w-full overflow-hidden p-2">
                  <img
                    src={logo.src}
                    alt={logoAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </div>
              </button>

              <figcaption className="mt-4 flex flex-1 flex-col justify-between gap-2.5 border-b border-[#F2EFE9]/10 pb-4">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      dir="ltr"
                      className="font-mono text-[11px] tracking-[0.22em] text-[#B8A88A]"
                    >
                      {logo.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenImage(lightboxItems, idx)}
                      className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/52 transition-colors hover:text-[#B8A88A] cursor-pointer"
                    >
                      <Maximize2 size={11} aria-hidden="true" />
                      {copy.enlargeLabel}
                    </button>
                  </div>

                  <h4
                    data-latin-display={
                      /^[A-Za-z0-9 &/|-]+$/.test(logoTitle) ? 'true' : undefined
                    }
                    className="font-display mt-2 text-start text-xl sm:text-2xl uppercase leading-[1.02] tracking-[0.005em] text-[#ECE6D8]"
                  >
                    {logoTitle}
                  </h4>

                  {logoDesc && (
                    <p className="mt-1.5 text-start text-sm font-light leading-[1.6] text-[#F2EFE9]/68">
                      {logoDesc}
                    </p>
                  )}
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
