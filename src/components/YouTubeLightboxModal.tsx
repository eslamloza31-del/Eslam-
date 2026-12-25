import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { YouTubeShowcaseItem } from '../lib/landingData';

interface YouTubeLightboxModalProps {
  video: YouTubeShowcaseItem;
  title: string;
  label: string;
  closeAria: string;
  onClose: () => void;
}

export function YouTubeLightboxModal({
  video,
  title,
  label,
  closeAria,
  onClose,
}: YouTubeLightboxModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const isPortrait = video.aspect === 'portrait';
  const embedUrl = `https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-youtube-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#050505]/96 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={
          isPortrait
            ? 'relative flex w-full max-w-[400px] flex-col border border-[#F2EFE9]/16 bg-[#0A0A09] shadow-2xl'
            : 'relative flex w-full max-w-5xl flex-col border border-[#F2EFE9]/16 bg-[#0A0A09] shadow-2xl'
        }
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#F2EFE9]/12 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
              <span dir="ltr" className="font-mono">
                {video.code}
              </span>{' '}
              &mdash; {label}
            </p>
            <p className="mt-0.5 truncate text-xs font-medium text-[#ECE6D8] sm:text-sm" dir="auto">
              {title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeAria}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[#F2EFE9]/20 bg-[#0D0D0C] text-[#ECE6D8] transition-colors hover:border-[#B8A88A] hover:text-[#B8A88A]"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div
          className={
            isPortrait
              ? 'relative aspect-[9/16] max-h-[80vh] w-full bg-[#050505]'
              : 'relative aspect-[16/9] max-h-[80vh] w-full bg-[#050505]'
          }
        >
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
