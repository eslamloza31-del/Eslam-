import { useState } from 'react';
import { Maximize2, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';
import type { LightboxImageItem } from './MediaLightbox';

interface FlyerDesignShowcaseSectionProps {
  onOpenImage: (items: readonly LightboxImageItem[], index: number) => void;
}

const LATIN_DISPLAY_REGEX = /^[A-Za-z0-9 &/’':|-]+$/;

export function FlyerDesignShowcaseSection({
  onOpenImage,
}: FlyerDesignShowcaseSectionProps) {
  const { t, lang } = useLanguage();
  const { portfolio } = usePortfolio();
  const copy = t.work.flyerDesignShowcase;
  const collection = portfolio.flyerDesign;
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  if (!collection || collection.flyers.length === 0) return null;

  const eyebrow = collection.eyebrow[lang] || copy.eyebrow;
  const sectionTitle = collection.sectionTitle[lang] || copy.sectionTitle;

  const categoryMap = new Map(collection.categories.map((cat) => [cat.id, cat]));

  const visibleFlyers =
    selectedCategory === 'ALL'
      ? collection.flyers
      : collection.flyers.filter((flyer) => flyer.categoryId === selectedCategory);

  const lightboxItems: readonly LightboxImageItem[] = visibleFlyers.map((flyer) => {
    const flyerTitle = flyer.title[lang] || flyer.title.en;
    const cat = categoryMap.get(flyer.categoryId);
    const catTitle = cat ? cat.title[lang] || cat.title.en : '';
    return {
      id: flyer.id,
      src: flyer.src,
      alt: flyer.alt[lang] || flyer.alt.en,
      label: catTitle
        ? `${flyer.code} — ${flyerTitle} · ${catTitle}`
        : `${flyer.code} — ${flyerTitle}`,
    };
  });

  const lightboxIndexById = new Map(visibleFlyers.map((flyer, idx) => [flyer.id, idx]));

  const countLabel =
    collection.flyers.length === 9
      ? copy.flyersCount
      : `${collection.flyers.length} ${copy.flyersPluralLabel}`;

  const visibleCategories =
    selectedCategory === 'ALL'
      ? collection.categories.filter((cat) =>
          collection.flyers.some((flyer) => flyer.categoryId === cat.id),
        )
      : collection.categories.filter((cat) => cat.id === selectedCategory);

  return (
    <div
      id="flyer-design-showcase"
      aria-labelledby="flyer-design-showcase-heading"
      className="mt-20 scroll-mt-24 border-t border-[#F2EFE9]/12 pt-16 sm:mt-24 sm:pt-20"
    >
      {/* Editorial Header */}
      <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            <span dir="ltr" className="font-mono">10</span> &mdash; {eyebrow}
          </p>
          <h3
            id="flyer-design-showcase-heading"
            data-latin-display={
              LATIN_DISPLAY_REGEX.test(sectionTitle) ? 'true' : undefined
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
          <Sparkles size={13} className="text-[#B8A88A]" aria-hidden="true" />
          <span>{countLabel}</span>
        </div>
      </div>

      {/* Category Underline Filter Tabs (Zero-Pill Editorial Discipline) */}
      <div
        role="tablist"
        aria-label={sectionTitle}
        className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#F2EFE9]/10 pb-4"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'ALL'}
          onClick={() => setSelectedCategory('ALL')}
          className={`pb-1 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
            selectedCategory === 'ALL'
              ? 'border-b border-[#B8A88A] text-[#F2EFE9]'
              : 'border-b border-transparent text-[#F2EFE9]/50 hover:text-[#B8A88A]'
          }`}
        >
          {copy.allCategoriesLabel}{' '}
          <span dir="ltr" className="font-mono text-[10px] text-[#B8A88A]/85">
            ({collection.flyers.length})
          </span>
        </button>

        {collection.categories.map((cat) => {
          const catCount = collection.flyers.filter(
            (flyer) => flyer.categoryId === cat.id,
          ).length;
          if (catCount === 0) return null;
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat.id)}
              className={`pb-1 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                isActive
                  ? 'border-b border-[#B8A88A] text-[#F2EFE9]'
                  : 'border-b border-transparent text-[#F2EFE9]/50 hover:text-[#B8A88A]'
              }`}
            >
              <span dir="ltr" className="font-mono text-[10px] text-[#B8A88A]/80">
                {cat.code}
              </span>{' '}
              {cat.title[lang] || cat.title.en}{' '}
              <span dir="ltr" className="font-mono text-[10px] text-[#B8A88A]/85">
                ({catCount})
              </span>
            </button>
          );
        })}
      </div>

      {/* Grouped Editorial Flyer Chapters */}
      <div className="flex flex-col gap-16 sm:gap-20">
        {visibleCategories.map((cat, catIdx) => {
          const catFlyers = collection.flyers.filter(
            (flyer) => flyer.categoryId === cat.id,
          );
          if (catFlyers.length === 0) return null;
          const catTitle = cat.title[lang] || cat.title.en;

          return (
            <div
              key={cat.id}
              className={
                catIdx > 0 ? 'border-t border-[#F2EFE9]/10 pt-14 sm:pt-16' : ''
              }
            >
              {/* Chapter Header */}
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F2EFE9]/10 pb-4">
                <div className="flex items-baseline gap-3.5">
                  <span
                    dir="ltr"
                    className="font-mono text-xs tracking-[0.24em] text-[#B8A88A]"
                  >
                    {cat.code}
                  </span>
                  <h4
                    data-latin-display={
                      LATIN_DISPLAY_REGEX.test(catTitle) ? 'true' : undefined
                    }
                    className="font-display text-2xl sm:text-3xl uppercase tracking-[0.005em] text-[#ECE6D8]"
                  >
                    {catTitle}
                  </h4>
                </div>
                <span
                  dir="ltr"
                  className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2EFE9]/48"
                >
                  {String(catFlyers.length).padStart(2, '0')}
                </span>
              </div>

              {/* Flyer Grid (3-column balanced desktop layout) */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
                {catFlyers.map((flyer) => {
                  const lightboxIndex = lightboxIndexById.get(flyer.id) ?? 0;
                  const flyerTitle = flyer.title[lang] || flyer.title.en;
                  const flyerDesc = flyer.description[lang] || flyer.description.en;
                  const flyerAlt = flyer.alt[lang] || flyer.alt.en;

                  return (
                    <figure key={flyer.id} className="group flex flex-col">
                      <button
                        type="button"
                        onClick={() => onOpenImage(lightboxItems, lightboxIndex)}
                        aria-label={`${copy.enlargeLabel} — ${flyerTitle}`}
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
                            src={flyer.src}
                            alt={flyerAlt}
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
                              {flyer.code}
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenImage(lightboxItems, lightboxIndex)}
                              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/52 transition-colors hover:text-[#B8A88A] cursor-pointer"
                            >
                              <Maximize2 size={11} aria-hidden="true" />
                              {copy.enlargeLabel}
                            </button>
                          </div>

                          <h5
                            data-latin-display={
                              LATIN_DISPLAY_REGEX.test(flyerTitle) ? 'true' : undefined
                            }
                            className="font-display mt-2 text-start text-xl sm:text-2xl uppercase leading-[1.02] tracking-[0.005em] text-[#ECE6D8]"
                          >
                            {flyerTitle}
                          </h5>

                          {flyerDesc && (
                            <p className="mt-1.5 text-start text-sm font-light leading-[1.6] text-[#F2EFE9]/68">
                              {flyerDesc}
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
        })}
      </div>
    </div>
  );
}
