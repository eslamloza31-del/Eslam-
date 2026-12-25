import { useCallback, useState } from 'react';
import { Film, Play } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';
import {
  FILMMAKING_YOUTUBE_FILMS,
  FILMMAKING_YOUTUBE_SHORTS,
  type YouTubeShowcaseItem,
} from '../lib/landingData';
import { VideoPlayerFrame } from './VideoPlayerFrame';
import { YouTubeLightboxModal } from './YouTubeLightboxModal';

const LATIN_DISPLAY_REGEX = /^[A-Za-z0-9 &]+$/;

interface YouTubeThumbnailCardProps {
  video: YouTubeShowcaseItem;
  title: string;
  itemLabel: string;
  playAria: string;
  onSelect: (video: YouTubeShowcaseItem) => void;
}

function YouTubeThumbnailCard({
  video,
  title,
  itemLabel,
  playAria,
  onSelect,
}: YouTubeThumbnailCardProps) {
  const isPortrait = video.aspect === 'portrait';
  const thumbnailUrl = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;

  return (
    <figure className="group flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(video)}
        aria-label={`${playAria} — ${title}`}
        className="relative block w-full cursor-pointer overflow-hidden border border-[#F2EFE9]/14 bg-[#070707] text-start transition-colors duration-200 hover:border-[#B8A88A]/70"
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

        <div className={isPortrait ? 'aspect-[9/16] w-full bg-[#050505]' : 'aspect-[16/9] w-full bg-[#050505]'}>
          <img
            src={thumbnailUrl}
            alt={title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#050505]/28 transition-colors duration-300 group-hover:bg-[#050505]/12"
        />
        <span
          aria-hidden="true"
          className={
            isPortrait
              ? 'pointer-events-none absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#B8A88A]/90 bg-[#070707]/80 text-[#ECE6D8] backdrop-blur-xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#F2EFE9] group-hover:bg-[#B8A88A]/25 sm:h-14 sm:w-14'
              : 'pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#B8A88A]/90 bg-[#070707]/80 text-[#ECE6D8] backdrop-blur-xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#F2EFE9] group-hover:bg-[#B8A88A]/25'
          }
        >
          <Play size={isPortrait ? 18 : 20} className="translate-x-[1.5px] fill-current" />
        </span>
      </button>

      <figcaption className="mt-3 flex flex-col gap-1 border-b border-[#F2EFE9]/10 pb-3">
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#B8A88A]">
          <span dir="ltr" className="font-mono">
            {video.code}
          </span>{' '}
          &mdash; {itemLabel}
        </span>
        <span
          className={
            isPortrait
              ? 'line-clamp-2 text-xs font-medium leading-snug text-[#F2EFE9]/86 sm:text-sm'
              : 'text-sm font-medium leading-snug text-[#F2EFE9]/88'
          }
          dir="auto"
        >
          {title}
        </span>
      </figcaption>
    </figure>
  );
}

export function FilmmakingShowcaseSection() {
  const { t, lang } = useLanguage();
  const { portfolio } = usePortfolio();
  const [activeVideo, setActiveVideo] = useState<YouTubeShowcaseItem | null>(null);
  const copy = t.work.filmmakingShowcase;

  const project = portfolio.projects.find(
    (item) => item.id === 'photography-filmmaking-collection',
  );
  const videos = project?.videos ?? [];

  const handleClose = useCallback(() => {
    setActiveVideo(null);
  }, []);

  if (
    videos.length === 0 &&
    FILMMAKING_YOUTUBE_FILMS.length === 0 &&
    FILMMAKING_YOUTUBE_SHORTS.length === 0
  ) {
    return null;
  }

  const eyebrow = project?.category[lang] || copy.eyebrow;
  const sectionTitle = project?.title[lang] || copy.sectionTitle;
  const totalCount =
    videos.length + FILMMAKING_YOUTUBE_FILMS.length + FILMMAKING_YOUTUBE_SHORTS.length;

  const filmCountLabel =
    totalCount === 1
      ? copy.videoCount
      : totalCount === 2
        ? copy.twoFilmsCount
        : `${totalCount} ${copy.filmsPluralLabel}`;

  return (
    <div
      id="photography-filmmaking-showcase"
      aria-labelledby="filmmaking-showcase-heading"
      className="mt-20 border-t border-[#F2EFE9]/12 pt-16 sm:mt-24 sm:pt-20"
    >
      {/* Editorial Header */}
      <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            <span dir="ltr" className="font-mono">05</span> &mdash; {eyebrow}
          </p>
          <h3
            id="filmmaking-showcase-heading"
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
          <Film size={13} className="text-[#B8A88A]" aria-hidden="true" />
          <span>{filmCountLabel}</span>
        </div>
      </div>

      {/* Original-Aspect Featured Video Presentations */}
      {videos.length > 0 && (
        <div className="flex flex-col gap-12 sm:gap-14">
          {videos.map((video) => {
            const videoTitle = video.title[lang] || video.title.en;
            const isPortrait = video.aspect === 'portrait';
            const isSquare = video.aspect === 'square';
            const wrapperWidthClass = isPortrait
              ? 'mx-auto w-full max-w-[420px]'
              : isSquare
                ? 'mx-auto w-full max-w-[600px]'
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
                      ? 'mt-3.5 flex flex-col gap-1.5 border-b border-[#F2EFE9]/10 pb-3'
                      : 'mt-3.5 flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-3'
                  }
                >
                  {isPortrait ? (
                    <>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#B8A88A]">
                          <span dir="ltr" className="font-mono">{video.code}</span> &mdash; {copy.filmLabel}
                        </span>
                        {video.duration && (
                          <span
                            dir="ltr"
                            className="font-mono text-[11px] tracking-[0.18em] text-[#F2EFE9]/55"
                          >
                            {video.duration}
                          </span>
                        )}
                      </div>
                      {videoTitle && (
                        <span className="text-sm font-medium text-[#F2EFE9]/88" dir="auto">
                          {videoTitle}
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#B8A88A]">
                          <span dir="ltr" className="font-mono">{video.code}</span> &mdash; {copy.filmLabel}
                        </span>
                        {videoTitle && (
                          <span className="text-sm font-medium text-[#F2EFE9]/88" dir="auto">
                            {videoTitle}
                          </span>
                        )}
                      </div>

                      {video.duration && (
                        <span
                          dir="ltr"
                          className="font-mono text-[11px] tracking-[0.18em] text-[#F2EFE9]/55"
                        >
                          {video.duration}
                        </span>
                      )}
                    </>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}

      {/* YouTube Films Subsection (16:9 Horizontal) */}
      <section
        id="photo-film-films"
        aria-labelledby="photo-film-films-heading"
        className="mt-16 border-t border-[#F2EFE9]/10 pt-14 sm:mt-20 sm:pt-16"
      >
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F2EFE9]/10 pb-4">
          <div className="flex items-baseline gap-3.5">
            <span dir="ltr" className="font-mono text-xs tracking-[0.24em] text-[#B8A88A]">
              01
            </span>
            <h4
              id="photo-film-films-heading"
              data-latin-display={
                LATIN_DISPLAY_REGEX.test(copy.filmsHeading) ? 'true' : undefined
              }
              className="font-display text-2xl uppercase tracking-[0.005em] text-[#ECE6D8] sm:text-3xl"
            >
              {copy.filmsHeading}
            </h4>
          </div>
          <span dir="ltr" className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2EFE9]/48">
            {String(FILMMAKING_YOUTUBE_FILMS.length).padStart(2, '0')}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {FILMMAKING_YOUTUBE_FILMS.map((video) => (
            <YouTubeThumbnailCard
              key={video.id}
              video={video}
              title={video.title[lang] || video.title.en}
              itemLabel={copy.filmItemLabel}
              playAria={copy.playVideoAria}
              onSelect={setActiveVideo}
            />
          ))}
        </div>
      </section>

      {/* YouTube Shorts Subsection (9:16 Vertical) */}
      <section
        id="photo-film-shorts"
        aria-labelledby="photo-film-shorts-heading"
        className="mt-16 border-t border-[#F2EFE9]/10 pt-14 sm:mt-20 sm:pt-16"
      >
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F2EFE9]/10 pb-4">
          <div className="flex items-baseline gap-3.5">
            <span dir="ltr" className="font-mono text-xs tracking-[0.24em] text-[#B8A88A]">
              02
            </span>
            <h4
              id="photo-film-shorts-heading"
              data-latin-display={
                LATIN_DISPLAY_REGEX.test(copy.shortsHeading) ? 'true' : undefined
              }
              className="font-display text-2xl uppercase tracking-[0.005em] text-[#ECE6D8] sm:text-3xl"
            >
              {copy.shortsHeading}
            </h4>
          </div>
          <span dir="ltr" className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2EFE9]/48">
            {String(FILMMAKING_YOUTUBE_SHORTS.length).padStart(2, '0')}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {FILMMAKING_YOUTUBE_SHORTS.map((video) => (
            <YouTubeThumbnailCard
              key={video.id}
              video={video}
              title={video.title[lang] || video.title.en}
              itemLabel={copy.shortItemLabel}
              playAria={copy.playVideoAria}
              onSelect={setActiveVideo}
            />
          ))}
        </div>
      </section>

      {/* Popup YouTube Player (Unmounted on close to stop playback immediately) */}
      {activeVideo && (
        <YouTubeLightboxModal
          video={activeVideo}
          title={activeVideo.title[lang] || activeVideo.title.en}
          label={
            activeVideo.aspect === 'portrait'
              ? copy.shortItemLabel
              : copy.filmItemLabel
          }
          closeAria={copy.closeVideoAria}
          onClose={handleClose}
        />
      )}
    </div>
  );
}
