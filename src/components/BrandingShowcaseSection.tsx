import { Maximize2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';
import type { LightboxImageItem } from './MediaLightbox';

interface BrandingShowcaseSectionProps {
  onOpenImage: (items: readonly LightboxImageItem[], index: number) => void;
}

export function BrandingShowcaseSection({ onOpenImage }: BrandingShowcaseSectionProps) {
  const { t, lang } = useLanguage();
  const { portfolio } = usePortfolio();
  const copy = t.work.brandingShowcase;
  const branding = portfolio.branding;

  const eyebrow = branding.eyebrow[lang] || copy.eyebrow;
  const sectionTitle = branding.sectionTitle[lang] || copy.sectionTitle;
  const projectTitle = branding.projectTitle[lang];
  const projectDescription = branding.projectDescription[lang];

  const lightboxItems: readonly LightboxImageItem[] = branding.images.map((img) => {
    const imgTitle = img.title?.[lang] || img.title?.en;
    return {
      id: img.id,
      src: img.src,
      alt: img.alt[lang] || img.alt.en,
      label: imgTitle
        ? `${copy.plateLabel} ${img.code} — ${imgTitle}`
        : `${copy.plateLabel} ${img.code}`,
    };
  });

  const [primaryImage, secondaryImage, ...additionalImages] = branding.images;
  if (!primaryImage) return null;

  return (
    <div
      id="branding-visual-identity"
      aria-labelledby="branding-showcase-heading"
      className="mt-20 border-t border-[#F2EFE9]/12 pt-16 sm:mt-24 sm:pt-20"
    >
      {/* Editorial Header */}
      <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            <span dir="ltr" className="font-mono">04</span> &mdash; {eyebrow}
          </p>
          <h3
            id="branding-showcase-heading"
            data-latin-display={
              /^[A-Za-z0-9 &]+$/.test(sectionTitle) ? 'true' : undefined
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

        {/* Backend-Persisted Project Title & Optional Short Description */}
        {(projectTitle || projectDescription) && (
          <div className="border-s border-[#B8A88A]/45 ps-5 lg:max-w-[44ch] lg:text-end lg:border-s-0 lg:ps-0 lg:border-e lg:pe-5">
            {projectTitle && (
              <p className="text-lg sm:text-xl font-medium tracking-[0.01em] text-[#F2EFE9]">
                {projectTitle}
              </p>
            )}
            {projectDescription && (
              <p className="mt-2 text-sm font-light leading-[1.7] text-[#F2EFE9]/64">
                {projectDescription}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Static Editorial Plates (exact 16:9 ratio matching 1344x756 originals) */}
      <div className="flex flex-col gap-12 sm:gap-16">
        {/* Plate 01 */}
        <div>
          <figure className="group">
            <button
              type="button"
              onClick={() => onOpenImage(lightboxItems, 0)}
              aria-label={`${copy.enlargeLabel} — ${primaryImage.alt[lang] || primaryImage.alt.en}`}
              className="relative block w-full overflow-hidden border border-[#F2EFE9]/14 bg-[#0D0D0C] text-start transition-colors duration-200 hover:border-[#B8A88A]/65 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 z-10 h-3.5 w-3.5 border-l border-t border-[#B8A88A]/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 z-10 h-3.5 w-3.5 border-r border-t border-[#B8A88A]/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 z-10 h-3.5 w-3.5 border-b border-l border-[#B8A88A]/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 z-10 h-3.5 w-3.5 border-b border-r border-[#B8A88A]/55"
              />

              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={primaryImage.src}
                  alt={primaryImage.alt[lang] || primaryImage.alt.en}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            </button>

            <figcaption className="mt-3.5 flex items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#B8A88A]">
                <span dir="ltr" className="font-mono">{primaryImage.code}</span> &mdash; {copy.plateLabel}
              </span>
              <button
                type="button"
                onClick={() => onOpenImage(lightboxItems, 0)}
                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/55 transition-colors hover:text-[#B8A88A] cursor-pointer"
              >
                <Maximize2 size={11} />
                {copy.enlargeLabel}
              </button>
            </figcaption>
          </figure>
        </div>

        {/* Plate 02 */}
        {secondaryImage && (
          <div className="lg:ms-auto lg:w-[88%]">
            <figure className="group">
              <button
                type="button"
                onClick={() => onOpenImage(lightboxItems, 1)}
                aria-label={`${copy.enlargeLabel} — ${secondaryImage.alt[lang] || secondaryImage.alt.en}`}
                className="relative block w-full overflow-hidden border border-[#F2EFE9]/14 bg-[#0D0D0C] text-start transition-colors duration-200 hover:border-[#B8A88A]/65 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 z-10 h-3.5 w-3.5 border-l border-t border-[#B8A88A]/55"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 z-10 h-3.5 w-3.5 border-r border-t border-[#B8A88A]/55"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 z-10 h-3.5 w-3.5 border-b border-l border-[#B8A88A]/55"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 z-10 h-3.5 w-3.5 border-b border-r border-[#B8A88A]/55"
                />

                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={secondaryImage.src}
                    alt={secondaryImage.alt[lang] || secondaryImage.alt.en}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              </button>

              <figcaption className="mt-3.5 flex items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-3">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#B8A88A]">
                  <span dir="ltr" className="font-mono">{secondaryImage.code}</span> &mdash; {copy.plateLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenImage(lightboxItems, 1)}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/55 transition-colors hover:text-[#B8A88A] cursor-pointer"
                >
                  <Maximize2 size={11} />
                  {copy.enlargeLabel}
                </button>
              </figcaption>
            </figure>
          </div>
        )}

        {/* Additional Brand Identity Boards (e.g. Bitez, Raw Truth) */}
        {additionalImages.map((img, offset) => {
          const itemIndex = offset + 2;
          const imgTitle = img.title?.[lang] || img.title?.en;
          const imgOverview = img.overview?.[lang] || img.overview?.en;
          const imgChallenge = img.challenge?.[lang] || img.challenge?.en;
          const imgSolution = img.solution?.[lang] || img.solution?.en;
          const imgPalette = img.palette ?? [];
          const imgApplications = img.applications?.[lang] || img.applications?.en;
          const imgScope = img.scope?.[lang] || img.scope?.en;
          const isPortrait = img.aspect === 'portrait';
          const hasCaseNotes = Boolean(
            imgTitle || imgOverview || imgChallenge || imgSolution || imgPalette.length > 0 || imgApplications || imgScope,
          );

          if (isPortrait && hasCaseNotes) {
            const reverseLayout = offset % 2 === 1;
            return (
              <div
                key={img.id}
                className="grid grid-cols-1 items-start gap-8 border-t border-[#F2EFE9]/12 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-12"
              >
                <figure
                  className={`group mx-auto w-full max-w-[540px] lg:col-span-6 lg:max-w-none ${
                    reverseLayout ? 'lg:order-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenImage(lightboxItems, itemIndex)}
                    aria-label={`${copy.enlargeLabel} — ${img.alt[lang] || img.alt.en}`}
                    className="relative block w-full overflow-hidden border border-[#F2EFE9]/14 bg-[#0D0D0C] text-start transition-colors duration-200 hover:border-[#B8A88A]/65 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-3 z-10 h-3.5 w-3.5 border-l border-t border-[#B8A88A]/55"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-3 z-10 h-3.5 w-3.5 border-r border-t border-[#B8A88A]/55"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 left-3 z-10 h-3.5 w-3.5 border-b border-l border-[#B8A88A]/55"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3 z-10 h-3.5 w-3.5 border-b border-r border-[#B8A88A]/55"
                    />
                    <img
                      src={img.src}
                      alt={img.alt[lang] || img.alt.en}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full object-contain"
                    />
                  </button>

                  <figcaption className="mt-3.5 flex items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-3">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#B8A88A]">
                      <span dir="ltr" className="font-mono">{img.code}</span> &mdash; {copy.plateLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenImage(lightboxItems, itemIndex)}
                      className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/55 transition-colors hover:text-[#B8A88A] cursor-pointer"
                    >
                      <Maximize2 size={11} />
                      {copy.enlargeLabel}
                    </button>
                  </figcaption>
                </figure>

                <div
                  className={`lg:col-span-6 lg:sticky lg:top-28 ${
                    reverseLayout ? 'lg:order-1 lg:pe-4' : 'lg:ps-4'
                  }`}
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
                    <span dir="ltr" className="font-mono">{img.code}</span> &mdash; {eyebrow}
                  </p>
                  {imgTitle && (
                    <h4
                      data-latin-display={
                        /^[A-Za-z0-9 |&/-]+$/.test(imgTitle) ? 'true' : undefined
                      }
                      className="font-display mt-3 text-start uppercase text-[#ECE6D8] tracking-[-0.01em]"
                      style={{
                        fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)',
                        lineHeight: 0.96,
                      }}
                    >
                      {imgTitle}
                    </h4>
                  )}

                  {imgOverview && (
                    <div className="mt-7 border-t border-[#F2EFE9]/12 pt-5">
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#B8A88A]">
                        {copy.overviewLabel}
                      </p>
                      <p className="mt-2.5 text-base sm:text-lg font-light leading-[1.7] text-[#F2EFE9]/82">
                        {imgOverview}
                      </p>
                    </div>
                  )}

                  {imgChallenge && (
                    <div className={`${imgOverview ? 'mt-6' : 'mt-8'} border-t border-[#F2EFE9]/12 pt-5`}>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#B8A88A]">
                        {copy.challengeLabel}
                      </p>
                      <p className="mt-2.5 text-base sm:text-lg font-light leading-[1.7] text-[#F2EFE9]/82">
                        {imgChallenge}
                      </p>
                    </div>
                  )}

                  {imgSolution && (
                    <div className="mt-6 border-t border-[#F2EFE9]/12 pt-5">
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#B8A88A]">
                        {copy.solutionLabel}
                      </p>
                      <p className="mt-2.5 text-base sm:text-lg font-light leading-[1.7] text-[#F2EFE9]/82">
                        {imgSolution}
                      </p>
                    </div>
                  )}

                  {imgPalette.length > 0 && (
                    <div className="mt-6 border-t border-[#F2EFE9]/12 pt-5">
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#B8A88A]">
                        {copy.paletteLabel}
                      </p>
                      <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {imgPalette.map((swatch) => (
                          <li
                            key={swatch.hex}
                            className="flex items-center gap-3 border border-[#F2EFE9]/10 bg-[#0D0D0C] px-3 py-2 sm:last:odd:col-span-2"
                          >
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 28 28"
                              className="h-7 w-7 shrink-0 border border-[#F2EFE9]/20"
                            >
                              <rect width="28" height="28" fill={swatch.hex} />
                            </svg>
                            <div className="min-w-0">
                              <p className="text-start text-[11px] tracking-[0.06em] text-[#ECE6D8]">
                                <span dir="ltr" className="font-mono">
                                  {swatch.hex}
                                </span>
                              </p>
                              <p className="truncate text-start text-[11px] font-light text-[#F2EFE9]/60">
                                {swatch.name[lang] || swatch.name.en}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {imgApplications && (
                    <div className="mt-6 border-t border-[#F2EFE9]/12 pt-5">
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#B8A88A]">
                        {copy.applicationsLabel}
                      </p>
                      <p className="mt-2.5 text-sm sm:text-base font-light leading-[1.7] text-[#F2EFE9]/78">
                        {imgApplications}
                      </p>
                    </div>
                  )}

                  {imgScope && (
                    <div className="mt-6 border-t border-[#F2EFE9]/12 pt-5">
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#B8A88A]">
                        {copy.scopeLabel}
                      </p>
                      <p className="mt-2.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.14em] text-[#ECE6D8]/85">
                        {imgScope}
                      </p>
                    </div>
                  )}

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onOpenImage(lightboxItems, itemIndex)}
                      className="inline-flex items-center gap-2 border border-[#B8A88A]/55 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#ECE6D8] transition-colors hover:border-[#B8A88A] hover:bg-[#B8A88A]/14 cursor-pointer"
                    >
                      <Maximize2 size={12} aria-hidden="true" />
                      {copy.enlargeLabel}
                    </button>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <figure key={img.id} className="group">
              <button
                type="button"
                onClick={() => onOpenImage(lightboxItems, itemIndex)}
                aria-label={`${copy.enlargeLabel} — ${img.alt[lang] || img.alt.en}`}
                className="relative block w-full overflow-hidden border border-[#F2EFE9]/14 bg-[#0D0D0C] text-start transition-colors duration-200 hover:border-[#B8A88A]/65 cursor-pointer"
              >
                <div className={isPortrait ? 'mx-auto max-w-[540px]' : 'aspect-[16/9] w-full overflow-hidden'}>
                  <img
                    src={img.src}
                    alt={img.alt[lang] || img.alt.en}
                    loading="lazy"
                    decoding="async"
                    className={isPortrait ? 'block h-auto w-full object-contain' : 'h-full w-full object-contain'}
                  />
                </div>
              </button>
              <figcaption className="mt-3.5 flex items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-3">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#B8A88A]">
                  <span dir="ltr" className="font-mono">{img.code}</span> &mdash; {imgTitle || copy.plateLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenImage(lightboxItems, itemIndex)}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/55 transition-colors hover:text-[#B8A88A] cursor-pointer"
                >
                  <Maximize2 size={11} />
                  {copy.enlargeLabel}
                </button>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
