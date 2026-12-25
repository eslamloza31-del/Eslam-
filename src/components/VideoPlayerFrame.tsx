import { useState } from 'react';
import { Play } from 'lucide-react';
import { getYouTubeEmbedUrl } from '../lib/videoUrl';

interface VideoPlayerFrameProps {
  src: string;
  title: string;
  poster?: string;
  fallbackSrc?: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export function VideoPlayerFrame({
  src,
  title,
  poster,
  fallbackSrc,
  aspect = 'landscape',
}: VideoPlayerFrameProps) {
  const [activated, setActivated] = useState(false);

  const aspectClass =
    aspect === 'portrait'
      ? 'aspect-[9/16]'
      : aspect === 'square'
        ? 'aspect-square'
        : 'aspect-[16/9]';

  const youtubeEmbedUrl = getYouTubeEmbedUrl(src);
  const showFacade = Boolean(youtubeEmbedUrl && poster && !activated);
  const activeEmbedUrl =
    youtubeEmbedUrl && activated ? `${youtubeEmbedUrl}&autoplay=1` : youtubeEmbedUrl;

  return (
    <div className="relative w-full overflow-hidden border border-[#F2EFE9]/14 bg-[#070707]">
      <div className={`${aspectClass} w-full bg-[#050505]`}>
        {youtubeEmbedUrl ? (
          showFacade ? (
            <button
              type="button"
              onClick={() => setActivated(true)}
              aria-label={`Play ${title}`}
              className="group relative block h-full w-full cursor-pointer overflow-hidden bg-[#050505]"
            >
              <img
                src={poster}
                alt={title}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#050505]/22 transition-colors duration-300 group-hover:bg-[#050505]/10"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#B8A88A]/90 bg-[#070707]/80 text-[#ECE6D8] backdrop-blur-xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#F2EFE9] group-hover:bg-[#B8A88A]/25"
              >
                <Play size={22} className="translate-x-[1.5px] fill-current" />
              </span>
            </button>
          ) : (
            <iframe
              src={activeEmbedUrl ?? undefined}
              title={title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          )
        ) : (
          <video
            controls
            playsInline
            preload="metadata"
            poster={poster}
            aria-label={title}
            className="h-full w-full object-contain"
          >
            <source src={src} type="video/mp4" />
            {fallbackSrc && <source src={fallbackSrc} type="video/quicktime" />}
          </video>
        )}
      </div>
    </div>
  );
}
