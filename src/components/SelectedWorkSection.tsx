import { useRef, useState } from 'react';
import { ArrowUpRight, Film, Image as ImageIcon, Play } from 'lucide-react';
import {
  filterProjects,
  PROJECT_FILTERS,
  SELECTED_PROJECTS,
  type ProjectCaseStudy,
  type ProjectFilterId,
} from '../lib/landingData';
import { computeCardTilt, normalizePointer, type CardTiltState } from '../lib/motion3d';
import { useCanHover, useReducedMotion, useRevealOnScroll } from '../hooks/useMotionPreferences';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';
import { BrandingShowcaseSection } from './BrandingShowcaseSection';
import { FilmmakingShowcaseSection } from './FilmmakingShowcaseSection';
import { FlyerDesignShowcaseSection } from './FlyerDesignShowcaseSection';
import { GraphicDesignShowcaseSection } from './GraphicDesignShowcaseSection';
import { LogoDesignShowcaseSection } from './LogoDesignShowcaseSection';
import { MenuDesignShowcaseSection } from './MenuDesignShowcaseSection';
import { UxUiShowcaseSection } from './UxUiShowcaseSection';
import type { LightboxImageItem } from './MediaLightbox';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
  onOpenImage: (items: readonly LightboxImageItem[], index: number) => void;
}

const NEUTRAL_TILT: CardTiltState = {
  rotateX: 0,
  rotateY: 0,
  sheenX: 50,
  sheenY: 50,
};

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
  parentVisible: boolean;
  onSelect: (project: ProjectCaseStudy) => void;
  className?: string;
}

function ProjectCard({ project, index, parentVisible, onSelect, className = '' }: ProjectCardProps) {
  const { t, lang, isRtl } = useLanguage();
  const { portfolio } = usePortfolio();
  const cardRef = useRef<HTMLButtonElement>(null);
  const canHover = useCanHover();
  const reducedMotion = useReducedMotion();
  const allowTilt = canHover && !reducedMotion;

  const [tilt, setTilt] = useState<CardTiltState>(NEUTRAL_TILT);

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!allowTilt || project.mediaSlots.some((slot) => slot.src) || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const pointer = normalizePointer(event.clientX, event.clientY, rect);
    setTilt(computeCardTilt(pointer, 4.2, reducedMotion));
  };

  const handleMouseLeave = () => {
    setTilt(NEUTRAL_TILT);
  };

  const hasVideoSlot = project.mediaSlots.some((slot) => slot.kind === 'video');
  const backendRecord = portfolio.projects.find((item) => item.id === project.id);
  const backendVideo = backendRecord?.videos?.[0];
  const previewImage = project.mediaSlots.find((slot) => slot.kind === 'image' && slot.src);
  const previewPosterSrc = backendVideo?.poster ?? project.mediaSlots.find((slot) => slot.poster)?.poster;
  const previewThumbSrc = previewImage?.src ?? previewPosterSrc;
  const isVideoCard = Boolean(backendVideo?.src);
  const translated = t.work.projects[project.id];
  const title = backendRecord?.title[lang] || translated?.title || project.title;
  const category = backendRecord?.category[lang] || translated?.category || project.category;
  const role = backendRecord?.role?.[lang] ?? translated?.role ?? project.role;
  const overview = backendRecord?.overview?.[lang] ?? translated?.overview ?? project.overview;
  const hasVerifiedResult = Boolean(
    backendRecord?.verifiedResult?.[lang] ?? translated?.verifiedResult ?? project.verifiedResult,
  );
  const allowCardTilt = allowTilt && !previewThumbSrc;

  return (
    <div
      className={`hero-stage reveal ${parentVisible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${(index % 3) * 75}ms` }}
    >
      <button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#F2EFE9]/12 bg-[#0F0F0E]/88 p-6 sm:p-8 text-start transition-[transform,border-color,background-color] duration-200 ease-out hover:border-[#B8A88A]/60 hover:bg-[#131311] cursor-pointer"
        style={
          allowCardTilt
            ? {
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle 320px at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(184,168,138,0.12), rgba(0,0,0,0) 70%)`,
          }}
        />

        <div className="relative z-10 w-full">
          <div className="flex items-center justify-between gap-4 pb-5">
            <span
              dir="ltr"
              className="font-mono text-xs tracking-[0.22em] text-[#B8A88A]"
            >
              {project.code}
            </span>
            <span className="truncate text-[10px] uppercase tracking-[0.22em] text-[#F2EFE9]/48">
              {category}
            </span>
          </div>

          <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center gap-2.5 overflow-hidden border border-[#F2EFE9]/12 bg-[#070707] text-center transition-colors duration-300 group-hover:border-[#B8A88A]/45">
            {previewThumbSrc ? (
              <>
                <img
                  src={previewThumbSrc}
                  alt={
                    isVideoCard
                      ? backendVideo?.title[lang] || title
                      : previewImage?.alt ?? title
                  }
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
                {isVideoCard && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#050505]/28 transition-colors duration-200 group-hover:bg-[#050505]/14"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute flex h-11 w-11 items-center justify-center border border-[#B8A88A]/85 bg-[#070707]/80 text-[#ECE6D8] transition-colors group-hover:border-[#F2EFE9] group-hover:bg-[#B8A88A]/25"
                    >
                      <Play size={16} className="translate-x-[1px] fill-current" />
                    </span>
                    {backendVideo?.duration && (
                      <span
                        dir="ltr"
                        className="pointer-events-none absolute bottom-2.5 right-3 bg-[#070707]/80 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#ECE6D8]"
                      >
                        {backendVideo.duration}
                      </span>
                    )}
                  </>
                )}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-[#B8A88A]/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-[#B8A88A]/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#B8A88A]/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[#B8A88A]/65"
                />
              </>
            ) : (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-[#B8A88A]/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-[#B8A88A]/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#B8A88A]/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[#B8A88A]/50"
                />

                {hasVideoSlot ? (
                  <Film size={18} className="text-[#B8A88A]/75" aria-hidden="true" />
                ) : (
                  <ImageIcon size={18} className="text-[#B8A88A]/75" aria-hidden="true" />
                )}
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#F2EFE9]/55">
                  {t.work.comingSoon}
                </span>
              </>
            )}
          </div>

          <h3
            data-latin-display={
              /^[A-Za-z0-9 &]+$/.test(title) ? 'true' : undefined
            }
            className="font-display mt-6 text-3xl sm:text-[2.2rem] uppercase leading-[0.98] tracking-[0.005em] text-[#ECE6D8] transition-colors group-hover:text-[#F2EFE9]"
          >
            {title}
          </h3>

          {role && (
            <p className="mt-3 text-[11px] uppercase tracking-[0.18em] leading-relaxed text-[#B8A88A]/90">
              {role}
            </p>
          )}

          {overview && (
            <p className="mt-4 text-sm font-light leading-[1.68] text-[#F2EFE9]/70">
              {overview}
            </p>
          )}
        </div>

        <div className="relative z-10 mt-7 flex w-full items-center justify-between border-t border-[#F2EFE9]/10 pt-4">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/48">
            {hasVerifiedResult
              ? t.work.verifiedBadge
              : isVideoCard
                ? (backendRecord?.videos?.length ?? 1) === 1
                  ? t.work.filmmakingShowcase.videoCount
                  : (backendRecord?.videos?.length ?? 1) === 2
                    ? t.work.filmmakingShowcase.twoFilmsCount
                    : `${backendRecord?.videos?.length} ${t.work.filmmakingShowcase.filmsPluralLabel}`
                : project.id === 'graphic-design-collection' &&
                    (portfolio.graphicDesign?.posters.length ?? 0) > 0
                  ? (portfolio.graphicDesign?.posters.length ?? 0) === 12
                    ? t.work.graphicDesignShowcase.postersCount
                    : `${portfolio.graphicDesign?.posters.length} ${t.work.graphicDesignShowcase.postersPluralLabel}`
                  : previewImage?.src
                    ? t.work.brandingShowcase.visualsCount
                    : t.work.comingSoon}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B8A88A] transition-colors group-hover:text-[#F2EFE9]">
            {t.work.caseStudyCta}
            <ArrowUpRight
              size={13}
              className={`transition-transform ${
                isRtl
                  ? '-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                  : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
              }`}
            />
          </span>
        </div>
      </button>
    </div>
  );
}

export function SelectedWorkSection({
  onSelectProject,
  onOpenImage,
}: SelectedWorkSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useRevealOnScroll(sectionRef, 0.08);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('ALL');

  const visibleProjects = filterProjects(SELECTED_PROJECTS, activeFilter);
  const showBrandingShowcase = activeFilter === 'ALL' || activeFilter === 'BRANDING';
  const showFilmmakingShowcase = activeFilter === 'ALL' || activeFilter === 'PHOTOGRAPHY';
  const showGraphicDesignShowcase = activeFilter === 'ALL' || activeFilter === 'DESIGN';
  const showUxUiShowcase = activeFilter === 'ALL' || activeFilter === 'UXUI';
  const showLogoDesignShowcase = activeFilter === 'ALL' || activeFilter === 'LOGO';
  const showMenuDesignShowcase = activeFilter === 'ALL' || activeFilter === 'MENU';
  const showFlyerDesignShowcase = activeFilter === 'ALL' || activeFilter === 'FLYER';

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative w-full border-t border-[#F2EFE9]/10 px-5 py-24 sm:px-8 md:px-12 md:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div
          className={`reveal flex flex-col gap-6 pb-10 md:flex-row md:items-end md:justify-between ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
              {t.work.eyebrow}
            </p>
            <h2
              id="work-heading"
              className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(3rem, 8.2vw, 6.8rem)',
                lineHeight: 0.9,
              }}
            >
              {t.work.title}
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm leading-relaxed text-[#F2EFE9]/66 md:text-end">
            {t.work.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t.work.filterTablistAria}
          className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#F2EFE9]/10 pb-4"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = filter.id === activeFilter;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`pb-1 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                  isActive
                    ? 'border-b border-[#B8A88A] text-[#F2EFE9]'
                    : 'border-b border-transparent text-[#F2EFE9]/50 hover:text-[#B8A88A]'
                }`}
              >
                {t.work.filters[filter.id]}
              </button>
            );
          })}
        </div>

        {visibleProjects.length > 0 && (
          <div
            className={
              activeFilter === 'ALL' && visibleProjects.length === 4
                ? 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7'
                : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7'
            }
          >
            {visibleProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                parentVisible={isVisible}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        )}

        {showBrandingShowcase && (
          <BrandingShowcaseSection onOpenImage={onOpenImage} />
        )}

        {showFilmmakingShowcase && <FilmmakingShowcaseSection />}

        {showGraphicDesignShowcase && (
          <GraphicDesignShowcaseSection onOpenImage={onOpenImage} />
        )}

        {showUxUiShowcase && <UxUiShowcaseSection onOpenImage={onOpenImage} />}

        {showLogoDesignShowcase && (
          <LogoDesignShowcaseSection onOpenImage={onOpenImage} />
        )}

        {showMenuDesignShowcase && (
          <MenuDesignShowcaseSection onOpenImage={onOpenImage} />
        )}

        {showFlyerDesignShowcase && (
          <FlyerDesignShowcaseSection onOpenImage={onOpenImage} />
        )}
      </div>
    </section>
  );
}
