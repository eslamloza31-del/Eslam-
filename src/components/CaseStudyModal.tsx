import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Film, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import type { ProjectCaseStudy, ProjectMediaSlot } from '../lib/landingData';
import { getYouTubeWatchUrl } from '../lib/videoUrl';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';
import type { LightboxImageItem } from './MediaLightbox';
import { VideoPlayerFrame } from './VideoPlayerFrame';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenImage: (items: readonly LightboxImageItem[], index: number) => void;
}

function MediaPlaceholderSlot({ slot, label }: { slot: ProjectMediaSlot; label: string }) {
  const aspectClass =
    slot.aspect === 'portrait'
      ? 'aspect-[3/4] sm:max-w-[340px]'
      : slot.aspect === 'square'
        ? 'aspect-square sm:max-w-[360px]'
        : 'aspect-[16/9]';

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center gap-3 border border-[#F2EFE9]/14 bg-[#070707] p-6 text-center ${aspectClass}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l border-t border-[#B8A88A]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 h-3 w-3 border-r border-t border-[#B8A88A]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#B8A88A]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#B8A88A]/55"
      />

      {slot.kind === 'video' ? (
        <Film size={20} className="text-[#B8A88A]/80" aria-hidden="true" />
      ) : (
        <ImageIcon size={20} className="text-[#B8A88A]/80" aria-hidden="true" />
      )}
      <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
        {label}
      </p>
    </div>
  );
}

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
  onOpenImage,
}: CaseStudyModalProps) {
  const { t, lang, isRtl } = useLanguage();
  const { portfolio } = usePortfolio();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') (isRtl ? onPrev : onNext)();
      if (event.key === 'ArrowLeft') (isRtl ? onNext : onPrev)();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext, isRtl]);

  if (!project) return null;

  const backendRecord = portfolio.projects.find((item) => item.id === project.id);
  const translated = t.work.projects[project.id];
  const isBrandingShowcase = project.id === 'branding-visual-identity';
  const isGraphicDesignShowcase = project.id === 'graphic-design-collection';
  const title = backendRecord?.title[lang] || translated?.title || project.title;
  const category = backendRecord?.category[lang] || translated?.category || project.category;
  const role = backendRecord?.role?.[lang] ?? translated?.role ?? project.role;
  const overview =
    backendRecord?.overview?.[lang] ??
    translated?.overview ??
    project.overview ??
    (isBrandingShowcase ? portfolio.branding.projectDescription[lang] || undefined : undefined);
  const verifiedResult =
    backendRecord?.verifiedResult?.[lang] ?? translated?.verifiedResult ?? project.verifiedResult;

  const graphicCategoryMap = new Map(
    (portfolio.graphicDesign?.categories ?? []).map((cat) => [cat.id, cat]),
  );

  const backendVideos = backendRecord?.videos ?? [];
  const realMediaItems: readonly LightboxImageItem[] = isBrandingShowcase
    ? portfolio.branding.images.map((img) => {
        const imgTitle = img.title?.[lang] || img.title?.en;
        return {
          id: img.id,
          src: img.src,
          alt: img.alt[lang] || img.alt.en,
          label: imgTitle
            ? `${t.work.brandingShowcase.plateLabel} ${img.code} — ${imgTitle}`
            : `${t.work.brandingShowcase.plateLabel} ${img.code}`,
        };
      })
    : isGraphicDesignShowcase && portfolio.graphicDesign
      ? portfolio.graphicDesign.posters.map((poster) => {
          const posterTitle = poster.title[lang] || poster.title.en;
          const cat = graphicCategoryMap.get(poster.categoryId);
          const catTitle = cat ? cat.title[lang] || cat.title.en : '';
          return {
            id: poster.id,
            src: poster.src,
            alt: poster.alt[lang] || poster.alt.en,
            label: catTitle
              ? `${poster.code} — ${posterTitle} · ${catTitle}`
              : `${poster.code} — ${posterTitle}`,
          };
        })
      : project.mediaSlots
          .filter(
            (slot): slot is ProjectMediaSlot & { src: string } =>
              slot.kind === 'image' && Boolean(slot.src),
          )
          .map((slot) => ({
            id: slot.id,
            src: slot.src,
            alt: slot.alt ?? title,
          }));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#060606]/96 p-4 backdrop-blur-md sm:p-8 lg:p-12"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="mx-auto w-full max-w-[1140px] border border-[#F2EFE9]/15 bg-[#0C0C0B] p-6 sm:p-10 lg:p-14"
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-6 border-b border-[#F2EFE9]/12 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#B8A88A]">
              <span dir="ltr" className="font-mono">{project.code}</span> &mdash; {category}
            </p>
            <h2
              id="case-study-title"
              data-latin-display={
                /^[A-Za-z0-9 &]+$/.test(title) ? 'true' : undefined
              }
              className="font-display mt-3 uppercase text-[#ECE6D8] tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(2.2rem, 5.5vw, 4.4rem)',
                lineHeight: 0.95,
              }}
            >
              {title}
            </h2>
            {isBrandingShowcase && portfolio.branding.projectTitle[lang] && (
              <p className="mt-2.5 text-sm sm:text-base font-medium text-[#F2EFE9]/78">
                {portfolio.branding.projectTitle[lang]}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.work.modal.closeAria}
            className="shrink-0 p-2 text-[#F2EFE9]/80 transition-colors hover:text-[#B8A88A] cursor-pointer"
          >
            <X size={24} />
          </button>
        </div>

        {/* Role & Overview (shown only when provided) */}
        {(role || overview) && (
          <div className="grid grid-cols-1 gap-8 border-b border-[#F2EFE9]/12 py-8 md:grid-cols-12">
            {role && (
              <div className={overview ? 'md:col-span-4' : 'md:col-span-12'}>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                  {t.work.modal.roleLabel}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F2EFE9]/88">
                  {role}
                </p>
              </div>
            )}
            {overview && (
              <div className={role ? 'md:col-span-8' : 'md:col-span-12'}>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                  {t.work.modal.overviewLabel}
                </p>
                <p className="mt-2.5 text-base sm:text-lg font-light leading-[1.68] text-[#F2EFE9]/86">
                  {overview}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Challenge & Creative Approach (hidden when empty) */}
        {(project.challenge || project.approach) && (
          <div className="grid grid-cols-1 gap-8 border-b border-[#F2EFE9]/12 py-8 md:grid-cols-2">
            {project.challenge && (
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                  {t.work.modal.challengeLabel}
                </p>
                <p className="mt-2.5 text-sm sm:text-[15px] font-light leading-[1.7] text-[#F2EFE9]/76">
                  {project.challenge}
                </p>
              </div>
            )}
            {project.approach && (
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                  {t.work.modal.approachLabel}
                </p>
                <p className="mt-2.5 text-sm sm:text-[15px] font-light leading-[1.7] text-[#F2EFE9]/76">
                  {project.approach}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Verified Results (only shown when verified) */}
        {verifiedResult && (
          <div className="border-b border-[#F2EFE9]/12 py-8">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
              {t.work.modal.verifiedResultsLabel}
            </p>
            <p className="mt-2.5 text-base sm:text-lg font-medium text-[#ECE6D8]">
              {verifiedResult}
            </p>
          </div>
        )}

        {/* Media */}
        <div className="py-8">
          <div className="mb-5">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
              {t.work.modal.mediaLabel}
            </p>
          </div>
          {backendVideos.length > 0 || realMediaItems.length > 0 ? (
            <div className="flex flex-col gap-6">
              {backendVideos.map((video) => {
                const videoTitle = video.title[lang] || video.title.en;
                const isPortrait = video.aspect === 'portrait';
                const isSquare = video.aspect === 'square';
                const youtubeWatchUrl = getYouTubeWatchUrl(video.src);
                const wrapperWidthClass = isPortrait
                  ? 'mx-auto w-full max-w-[380px]'
                  : isSquare
                    ? 'mx-auto w-full max-w-[540px]'
                    : 'w-full';
                return (
                  <figure key={video.id} className={wrapperWidthClass}>
                    <VideoPlayerFrame
                      src={video.src}
                      title={videoTitle}
                      poster={video.poster}
                      fallbackSrc={video.fallbackSrc}
                      aspect={video.aspect}
                    />
                    <figcaption
                      className={
                        isPortrait
                          ? 'mt-2.5 flex flex-col gap-1 border-b border-[#F2EFE9]/10 pb-2.5'
                          : 'mt-2.5 flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-2.5'
                      }
                    >
                      {isPortrait ? (
                        <>
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-[10px] uppercase tracking-[0.22em] text-[#B8A88A]">
                              <span dir="ltr" className="font-mono">{video.code}</span> &mdash; {t.work.filmmakingShowcase.filmLabel}
                            </span>
                            {video.duration && (
                              <span
                                dir="ltr"
                                className="font-mono text-[10px] tracking-[0.18em] text-[#F2EFE9]/55"
                              >
                                {video.duration}
                              </span>
                            )}
                          </div>
                          {videoTitle && (
                            <span className="text-sm text-[#F2EFE9]/85" dir="auto">
                              {videoTitle}
                            </span>
                          )}
                        </>
                      ) : (
                        <>
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-[10px] uppercase tracking-[0.22em] text-[#B8A88A]">
                              <span dir="ltr" className="font-mono">{video.code}</span> &mdash; {t.work.filmmakingShowcase.filmLabel}
                            </span>
                            {videoTitle && (
                              <span className="text-sm text-[#F2EFE9]/85" dir="auto">
                                {videoTitle}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-4">
                            {video.duration && (
                              <span
                                dir="ltr"
                                className="font-mono text-[10px] tracking-[0.18em] text-[#F2EFE9]/55"
                              >
                                {video.duration}
                              </span>
                            )}
                            {youtubeWatchUrl && (
                              <a
                                href={youtubeWatchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9]"
                              >
                                <ExternalLink size={11} aria-hidden="true" />
                                {isRtl ? 'مشاهدة على YouTube' : 'Watch on YouTube'}
                              </a>
                            )}
                          </div>
                        </>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
              {realMediaItems.map((item, idx) => {
                const brandingMeta = isBrandingShowcase ? portfolio.branding.images[idx] : undefined;
                const graphicMeta = isGraphicDesignShowcase
                  ? portfolio.graphicDesign?.posters[idx]
                  : undefined;
                const overview = brandingMeta?.overview?.[lang] || brandingMeta?.overview?.en;
                const challenge = brandingMeta?.challenge?.[lang] || brandingMeta?.challenge?.en;
                const solution = brandingMeta?.solution?.[lang] || brandingMeta?.solution?.en;
                const palette = brandingMeta?.palette ?? [];
                const applications =
                  brandingMeta?.applications?.[lang] || brandingMeta?.applications?.en;
                const scope = brandingMeta?.scope?.[lang] || brandingMeta?.scope?.en;
                const graphicDesc =
                  graphicMeta?.description?.[lang] || graphicMeta?.description?.en;
                const isPortrait =
                  brandingMeta?.aspect === 'portrait' || graphicMeta?.aspect === 'portrait';
                return (
                  <figure key={item.id} className="group">
                    <button
                      type="button"
                      onClick={() => onOpenImage(realMediaItems, idx)}
                      aria-label={`${t.work.brandingShowcase.enlargeLabel} — ${item.alt}`}
                      className="relative block w-full overflow-hidden border border-[#F2EFE9]/14 bg-[#070707] transition-[border-color,box-shadow] duration-500 hover:border-[#B8A88A]/65 cursor-pointer"
                    >
                      <div className={isPortrait ? 'mx-auto flex max-h-[76vh] max-w-[460px] justify-center overflow-hidden p-2' : 'aspect-[16/9] w-full overflow-hidden'}>
                        <img
                          src={item.src}
                          alt={item.alt}
                          className={isPortrait ? 'max-h-[72vh] w-auto max-w-full object-contain' : 'h-full w-full object-contain'}
                        />
                      </div>
                    </button>
                    {item.label && (
                      <figcaption className="mt-2.5 flex items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-2.5">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#B8A88A]">
                          {item.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenImage(realMediaItems, idx)}
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/55 transition-colors hover:text-[#B8A88A] cursor-pointer"
                        >
                          <Maximize2 size={11} />
                          {t.work.brandingShowcase.enlargeLabel}
                        </button>
                      </figcaption>
                    )}
                    {graphicDesc && (
                      <p className="mt-2.5 border-b border-[#F2EFE9]/10 pb-3.5 text-sm font-light leading-relaxed text-[#F2EFE9]/78">
                        {graphicDesc}
                      </p>
                    )}
                    {overview && (
                      <div className="mt-3 border-b border-[#F2EFE9]/10 pb-3.5">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                          {t.work.brandingShowcase.overviewLabel}
                        </p>
                        <p className="mt-1.5 text-sm font-light leading-relaxed text-[#F2EFE9]/82">
                          {overview}
                        </p>
                      </div>
                    )}
                    {(challenge || solution) && (
                      <div className="mt-3 grid grid-cols-1 gap-4 border-b border-[#F2EFE9]/10 pb-4 sm:grid-cols-2">
                        {challenge && (
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                              {t.work.brandingShowcase.challengeLabel}
                            </p>
                            <p className="mt-1.5 text-sm font-light leading-relaxed text-[#F2EFE9]/82">
                              {challenge}
                            </p>
                          </div>
                        )}
                        {solution && (
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                              {t.work.brandingShowcase.solutionLabel}
                            </p>
                            <p className="mt-1.5 text-sm font-light leading-relaxed text-[#F2EFE9]/82">
                              {solution}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                    {palette.length > 0 && (
                      <div className="mt-3 border-b border-[#F2EFE9]/10 pb-4">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                          {t.work.brandingShowcase.paletteLabel}
                        </p>
                        <ul className="mt-2.5 flex flex-wrap gap-2.5">
                          {palette.map((sw) => (
                            <li
                              key={sw.hex}
                              className="flex items-center gap-2 border border-[#F2EFE9]/12 bg-[#070707] px-2.5 py-1.5"
                            >
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                className="h-5 w-5 shrink-0 border border-[#F2EFE9]/20"
                              >
                                <rect width="20" height="20" fill={sw.hex} />
                              </svg>
                              <span dir="ltr" className="font-mono text-[10px] text-[#ECE6D8]">
                                {sw.hex}
                              </span>
                              <span className="text-[10px] font-light text-[#F2EFE9]/60">
                                {sw.name[lang] || sw.name.en}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {(applications || scope) && (
                      <div className="mt-3 grid grid-cols-1 gap-4 border-b border-[#F2EFE9]/10 pb-4 sm:grid-cols-2">
                        {applications && (
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                              {t.work.brandingShowcase.applicationsLabel}
                            </p>
                            <p className="mt-1.5 text-sm font-light leading-relaxed text-[#F2EFE9]/78">
                              {applications}
                            </p>
                          </div>
                        )}
                        {scope && (
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                              {t.work.brandingShowcase.scopeLabel}
                            </p>
                            <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#ECE6D8]/85">
                              {scope}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </figure>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.mediaSlots.map((slot) => (
                <MediaPlaceholderSlot
                  key={slot.id}
                  slot={slot}
                  label={t.work.modal.comingSoon}
                />
              ))}
            </div>
          )}
        </div>

        {/* Previous / Next Navigation */}
        <div className="flex items-center justify-between border-t border-[#F2EFE9]/12 pt-6">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9] cursor-pointer"
          >
            {isRtl ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
            {t.work.modal.previousProject}
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9] cursor-pointer"
          >
            {t.work.modal.nextProject}
            {isRtl ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}
