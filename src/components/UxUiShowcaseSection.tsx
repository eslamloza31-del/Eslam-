import { useState, type KeyboardEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Smartphone,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';
import { UX_UI_CASE_STUDY, UX_UI_CATEGORIES, UX_UI_PROJECTS } from '../lib/landingData';
import type { LightboxImageItem } from './MediaLightbox';

interface UxUiShowcaseSectionProps {
  onOpenImage: (items: readonly LightboxImageItem[], index: number) => void;
}

export function UxUiShowcaseSection({ onOpenImage }: UxUiShowcaseSectionProps) {
  const { t, lang, isRtl } = useLanguage();
  const { portfolio } = usePortfolio();
  const copy = t.work.uxShowcase;
  const record = portfolio.uxCaseStudy;

  const slides =
    record?.slides && record.slides.length > 0
      ? record.slides.map((slide) => ({
          id: slide.id,
          code: slide.code,
          src: slide.src,
          title: slide.title[lang] || slide.title.en,
        }))
      : UX_UI_CASE_STUDY.slides.map((slide) => ({
          id: slide.id,
          code: slide.code,
          src: slide.src,
          title: lang === 'ar' ? slide.arTitle : slide.enTitle,
        }));

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  if (slides.length === 0) return null;

  const uiCategories =
    record?.categories && record.categories.length > 0
      ? record.categories
      : UX_UI_CATEGORIES.map((cat) => ({
          id: cat.id,
          code: cat.code,
          title: { en: cat.title.en, ar: cat.title.ar },
        }));

  const uiProjects =
    record?.projects && record.projects.length > 0
      ? record.projects
      : UX_UI_PROJECTS.map((proj) => ({
          id: proj.id,
          code: proj.code,
          categoryId: proj.categoryId,
          src: proj.src,
          aspect: proj.aspect,
          title: { en: proj.title.en, ar: proj.title.ar },
          description: { en: proj.description.en, ar: proj.description.ar },
          alt: { en: proj.alt.en, ar: proj.alt.ar },
        }));

  const uiCategoryMap = new Map(uiCategories.map((cat) => [cat.id, cat]));
  const visibleUiProjects =
    selectedCategory === 'ALL'
      ? uiProjects
      : uiProjects.filter((proj) => proj.categoryId === selectedCategory);

  const uiLightboxItems: readonly LightboxImageItem[] = visibleUiProjects.map((proj) => {
    const pTitle = proj.title[lang] || proj.title.en;
    const cat = uiCategoryMap.get(proj.categoryId);
    const catTitle = cat ? cat.title[lang] || cat.title.en : '';
    return {
      id: proj.id,
      src: proj.src,
      alt: proj.alt[lang] || proj.alt.en,
      label: catTitle ? `${proj.code} — ${pTitle} · ${catTitle}` : `${proj.code} — ${pTitle}`,
    };
  });
  const uiLightboxIndexById = new Map(visibleUiProjects.map((proj, idx) => [proj.id, idx]));

  const visibleUiCategories =
    selectedCategory === 'ALL'
      ? uiCategories.filter((cat) => uiProjects.some((proj) => proj.categoryId === cat.id))
      : uiCategories.filter((cat) => cat.id === selectedCategory);

  const projectsCountLabel =
    uiProjects.length === 9
      ? copy.projectsCount
      : `${uiProjects.length} ${copy.projectsPluralLabel}`;

  const latinDisplayRegex = /^[A-Za-z0-9\u00C0-\u024F &/’'.:°|-]+$/;

  const safeIndex = Math.min(Math.max(activeIndex, 0), slides.length - 1);
  const activeSlide = slides[safeIndex];
  const eyebrow = record?.eyebrow[lang] || copy.eyebrow;
  const sectionTitle = record?.sectionTitle[lang] || copy.sectionTitle;
  const subtitle = record?.subtitle[lang] || copy.subtitle;
  const description = record?.description[lang] || copy.description;
  const pdfUrl = record?.pdfUrl || UX_UI_CASE_STUDY.pdfUrl;

  const lightboxItems: readonly LightboxImageItem[] = slides.map((slide) => ({
    id: slide.id,
    src: slide.src,
    alt: `${sectionTitle} — ${slide.title}`,
    label: `${copy.slideLabel} ${slide.code} — ${slide.title}`,
  }));

  const stepSlide = (delta: 1 | -1) => {
    setActiveIndex((prev) => (prev + delta + slides.length) % slides.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepSlide(isRtl ? -1 : 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepSlide(isRtl ? 1 : -1);
    }
  };

  return (
    <div
      id="ux-ui-showcase"
      aria-labelledby="ux-ui-showcase-heading"
      className="mt-20 border-t border-[#F2EFE9]/12 pt-16 sm:mt-24 sm:pt-20 scroll-mt-24"
    >
      {/* Editorial Header */}
      <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            <span dir="ltr" className="font-mono">07</span> &mdash; {eyebrow}
          </p>
          <h3
            id="ux-ui-showcase-heading"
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
          {subtitle && (
            <p className="mt-2.5 text-[11px] uppercase tracking-[0.22em] text-[#B8A88A]/85">
              {subtitle}
            </p>
          )}
        </div>

        <div className="border-s border-[#B8A88A]/45 ps-5 lg:max-w-[46ch] lg:border-s-0 lg:ps-0 lg:border-e lg:pe-5 lg:text-end">
          {description && (
            <p className="text-sm font-light leading-[1.7] text-[#F2EFE9]/68">
              {description}
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-4 lg:justify-end">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#F2EFE9]/55">
              <FileText size={12} className="text-[#B8A88A]" aria-hidden="true" />
              {slides.length} {copy.slideLabel === 'Slide' ? 'Slides' : 'شرائح'}
            </span>
            {pdfUrl && (
              <>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#B8A88A]/55 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#ECE6D8] transition-colors hover:border-[#B8A88A] hover:bg-[#B8A88A]/14"
                >
                  <ExternalLink size={11} aria-hidden="true" />
                  {copy.openPdfLabel}
                </a>
                <a
                  href={pdfUrl}
                  download="IVY-Hotel-OS-Case-Study.pdf"
                  className="inline-flex items-center gap-1.5 border border-[#F2EFE9]/16 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2EFE9]/75 transition-colors hover:border-[#B8A88A]/55 hover:text-[#ECE6D8]"
                >
                  <Download size={11} aria-hidden="true" />
                  {copy.downloadPdfLabel}
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Case Study Deck Viewer */}
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B8A88A]/60"
      >
        <figure className="w-full">
          <div className="relative w-full overflow-hidden border border-[#F2EFE9]/14 bg-[#070707]">
            <button
              type="button"
              onClick={() => onOpenImage(lightboxItems, safeIndex)}
              aria-label={`${copy.enlargeLabel} — ${activeSlide.title}`}
              className="block w-full bg-[#0A0A09] cursor-pointer"
            >
              <div className="flex aspect-[16/10] w-full items-center justify-center p-2 sm:p-4">
                <img
                  src={activeSlide.src}
                  alt={`${sectionTitle} — ${activeSlide.title}`}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            </button>

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label={copy.prevSlideAria}
                  className="hidden sm:inline-flex absolute start-4 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center border border-[#F2EFE9]/20 bg-[#0A0A09]/82 text-[#ECE6D8] backdrop-blur-sm transition-colors hover:border-[#B8A88A] hover:text-[#B8A88A] cursor-pointer"
                >
                  {isRtl ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label={copy.nextSlideAria}
                  className="hidden sm:inline-flex absolute end-4 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center border border-[#F2EFE9]/20 bg-[#0A0A09]/82 text-[#ECE6D8] backdrop-blur-sm transition-colors hover:border-[#B8A88A] hover:text-[#B8A88A] cursor-pointer"
                >
                  {isRtl ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                </button>
              </>
            )}
          </div>

          <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-3">
            <div className="flex flex-wrap items-center gap-3">
              <span
                dir="ltr"
                className="inline-block font-mono text-[11px] tracking-[0.2em] text-[#B8A88A] [unicode-bidi:isolate]"
              >
                {`${String(safeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`}
              </span>
              <span className="text-sm font-medium text-[#F2EFE9]/88" dir="auto">
                {activeSlide.title}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {slides.length > 1 && (
                <div className="flex items-center gap-1.5 sm:hidden">
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    aria-label={copy.prevSlideAria}
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#F2EFE9]/18 bg-[#0A0A09] text-[#ECE6D8] hover:border-[#B8A88A] hover:text-[#B8A88A] cursor-pointer"
                  >
                    {isRtl ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    aria-label={copy.nextSlideAria}
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#F2EFE9]/18 bg-[#0A0A09] text-[#ECE6D8] hover:border-[#B8A88A] hover:text-[#B8A88A] cursor-pointer"
                  >
                    {isRtl ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => onOpenImage(lightboxItems, safeIndex)}
                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/58 transition-colors hover:text-[#B8A88A] cursor-pointer"
              >
                <Maximize2 size={11} aria-hidden="true" />
                {copy.enlargeLabel}
              </button>
            </div>
          </figcaption>
        </figure>

        {/* Slide Filmstrip Selector */}
        <div
          role="tablist"
          aria-label={sectionTitle}
          className="mt-4 flex gap-2.5 overflow-x-auto pb-2"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${slide.code} — ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex w-[112px] shrink-0 flex-col overflow-hidden border bg-[#0A0A09] text-start transition-colors cursor-pointer sm:w-[132px] ${
                  isActive
                    ? 'border-[#B8A88A]'
                    : 'border-[#F2EFE9]/14 opacity-60 hover:border-[#B8A88A]/60 hover:opacity-95'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#111110]">
                  <img
                    src={slide.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span
                  dir="ltr"
                  className={`px-2 py-1 font-mono text-[10px] tracking-[0.16em] ${
                    isActive ? 'text-[#B8A88A]' : 'text-[#F2EFE9]/50 group-hover:text-[#F2EFE9]/80'
                  }`}
                >
                  {slide.code}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Apps & Web Design Showcase Gallery */}
      {uiProjects.length > 0 && (
        <div
          id="ux-ui-projects"
          aria-labelledby="ux-ui-projects-heading"
          className="mt-16 scroll-mt-24 border-t border-[#F2EFE9]/10 pt-14 sm:mt-20 sm:pt-16"
        >
          <div className="flex flex-col gap-5 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
                <span dir="ltr" className="font-mono">07</span> &mdash; {copy.eyebrow}
              </p>
              <h4
                id="ux-ui-projects-heading"
                data-latin-display={
                  latinDisplayRegex.test(copy.projectsHeading) ? 'true' : undefined
                }
                className="font-display mt-3 uppercase text-[#ECE6D8] tracking-[-0.01em]"
                style={{
                  fontSize: 'clamp(1.85rem, 4.2vw, 3.2rem)',
                  lineHeight: 0.96,
                }}
              >
                {copy.projectsHeading}
              </h4>
            </div>

            <div className="inline-flex items-center gap-2 border-s border-[#B8A88A]/45 ps-4 text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9]/68 lg:border-s-0 lg:ps-0 lg:border-e lg:pe-4">
              <Smartphone size={13} className="text-[#B8A88A]" aria-hidden="true" />
              <span>{projectsCountLabel}</span>
            </div>
          </div>

          {/* Category Underline Filter Tabs */}
          <div
            role="tablist"
            aria-label={copy.projectsHeading}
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
                ({uiProjects.length})
              </span>
            </button>

            {uiCategories.map((cat) => {
              const catCount = uiProjects.filter((proj) => proj.categoryId === cat.id).length;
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

          {/* Categorized Chapters */}
          <div className="flex flex-col gap-16 sm:gap-20">
            {visibleUiCategories.map((cat, catIdx) => {
              const catProjects = uiProjects.filter((proj) => proj.categoryId === cat.id);
              if (catProjects.length === 0) return null;
              const catTitle = cat.title[lang] || cat.title.en;
              const hasFeaturedFirst = catProjects.length === 7;
              const featuredItem = hasFeaturedFirst ? catProjects[0] : null;
              const gridItems = hasFeaturedFirst ? catProjects.slice(1) : catProjects;
              const gridClass =
                gridItems.length === 2
                  ? 'grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10'
                  : 'grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9';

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
                      <h5
                        data-latin-display={
                          latinDisplayRegex.test(catTitle) ? 'true' : undefined
                        }
                        className="font-display text-2xl sm:text-3xl uppercase tracking-[0.005em] text-[#ECE6D8]"
                      >
                        {catTitle}
                      </h5>
                    </div>
                    <span
                      dir="ltr"
                      className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2EFE9]/48"
                    >
                      {String(catProjects.length).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Featured Spotlight for Mobile Apps 01 (keeps remaining 6 in a balanced 3x2 grid) */}
                  {featuredItem && (() => {
                    const lightboxIndex = uiLightboxIndexById.get(featuredItem.id) ?? 0;
                    const fTitle = featuredItem.title[lang] || featuredItem.title.en;
                    const fDesc = featuredItem.description[lang] || featuredItem.description.en;
                    const fAlt = featuredItem.alt[lang] || featuredItem.alt.en;
                    return (
                      <figure className="group mb-12 grid grid-cols-1 items-center gap-8 border-b border-[#F2EFE9]/10 pb-12 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-5">
                          <button
                            type="button"
                            onClick={() => onOpenImage(uiLightboxItems, lightboxIndex)}
                            aria-label={`${copy.enlargeLabel} — ${fTitle}`}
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
                            <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden p-2.5 sm:p-3">
                              <img
                                src={featuredItem.src}
                                alt={fAlt}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                              />
                            </div>
                          </button>
                        </div>

                        <figcaption className="flex flex-col items-start gap-4 lg:col-span-7">
                          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#B8A88A]">
                            <span dir="ltr" className="font-mono">
                              {featuredItem.code}
                            </span>
                            <span aria-hidden="true">&mdash;</span>
                            <span>{copy.featuredLabel}</span>
                          </div>

                          <h6
                            data-latin-display={
                              latinDisplayRegex.test(fTitle) ? 'true' : undefined
                            }
                            className="font-display text-start text-3xl sm:text-4xl lg:text-5xl uppercase leading-[0.98] tracking-[0.005em] text-[#ECE6D8]"
                          >
                            {fTitle}
                          </h6>

                          {fDesc && (
                            <p className="max-w-[46ch] text-start text-base font-light leading-[1.7] text-[#F2EFE9]/74">
                              {fDesc}
                            </p>
                          )}

                          <button
                            type="button"
                            onClick={() => onOpenImage(uiLightboxItems, lightboxIndex)}
                            className="mt-2 inline-flex items-center gap-2 border border-[#B8A88A]/55 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ECE6D8] transition-colors hover:border-[#B8A88A] hover:bg-[#B8A88A]/14 cursor-pointer"
                          >
                            <Maximize2 size={12} aria-hidden="true" />
                            {copy.enlargeLabel}
                          </button>
                        </figcaption>
                      </figure>
                    );
                  })()}

                  {/* Balanced Interface Grid */}
                  <div className={gridClass}>
                    {gridItems.map((proj) => {
                      const lightboxIndex = uiLightboxIndexById.get(proj.id) ?? 0;
                      const pTitle = proj.title[lang] || proj.title.en;
                      const pDesc = proj.description[lang] || proj.description.en;
                      const pAlt = proj.alt[lang] || proj.alt.en;

                      return (
                        <figure key={proj.id} className="group flex flex-col">
                          <button
                            type="button"
                            onClick={() => onOpenImage(uiLightboxItems, lightboxIndex)}
                            aria-label={`${copy.enlargeLabel} — ${pTitle}`}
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

                            <div className="aspect-[3/4] w-full overflow-hidden p-2.5">
                              <img
                                src={proj.src}
                                alt={pAlt}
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
                                  {proj.code}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onOpenImage(uiLightboxItems, lightboxIndex)}
                                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/52 transition-colors hover:text-[#B8A88A] cursor-pointer"
                                >
                                  <Maximize2 size={11} aria-hidden="true" />
                                  {copy.enlargeLabel}
                                </button>
                              </div>

                              <h6
                                data-latin-display={
                                  latinDisplayRegex.test(pTitle) ? 'true' : undefined
                                }
                                className="font-display mt-2 text-start text-xl sm:text-2xl uppercase leading-[1.04] tracking-[0.005em] text-[#ECE6D8]"
                              >
                                {pTitle}
                              </h6>

                              {pDesc && (
                                <p className="mt-1.5 text-start text-sm font-light leading-[1.6] text-[#F2EFE9]/68">
                                  {pDesc}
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
      )}
    </div>
  );
}
