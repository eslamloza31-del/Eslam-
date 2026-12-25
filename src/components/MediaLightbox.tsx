import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export interface LightboxImageItem {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly label?: string;
}

interface MediaLightboxProps {
  items: readonly LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function MediaLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: MediaLightboxProps) {
  const { t, isRtl } = useLanguage();
  const isOpen = activeIndex !== null && items.length > 0 && Boolean(items[activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (items.length > 1 && event.key === 'ArrowRight') {
        const delta = isRtl ? -1 : 1;
        onChangeIndex((activeIndex + delta + items.length) % items.length);
      } else if (items.length > 1 && event.key === 'ArrowLeft') {
        const delta = isRtl ? 1 : -1;
        onChangeIndex((activeIndex + delta + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, isRtl, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];
  const hasMultiple = items.length > 1;
  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;

  const handleStep = (delta: 1 | -1) => {
    onChangeIndex((activeIndex + delta + items.length) % items.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-[#050505]/96 p-4 backdrop-blur-md sm:gap-5 sm:p-8"
    >
      {/* Top Bar */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex w-full max-w-[1440px] items-center justify-between gap-4 border-b border-[#F2EFE9]/12 pb-3"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            dir="ltr"
            className="inline-block shrink-0 whitespace-nowrap font-mono text-xs tracking-[0.22em] text-[#B8A88A] [unicode-bidi:isolate]"
          >
            {counterText}
          </span>
          {current.label && (
            <span className="truncate text-[11px] uppercase tracking-[0.2em] text-[#F2EFE9]/72">
              {current.label}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.work.brandingShowcase.closeAria}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F2EFE9]/14 bg-[#0E0E0D] text-[#F2EFE9] transition-colors hover:border-[#B8A88A]/60 hover:text-[#B8A88A] cursor-pointer"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main High-Resolution Frame */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex w-full max-w-[1440px] flex-1 items-center justify-center overflow-hidden"
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label={t.work.brandingShowcase.prevAria}
            className="hidden sm:inline-flex me-4 h-11 w-11 shrink-0 items-center justify-center border border-[#F2EFE9]/15 bg-[#0D0D0C]/90 text-[#F2EFE9] transition-colors hover:border-[#B8A88A]/65 hover:text-[#B8A88A] cursor-pointer"
          >
            {isRtl ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        )}

        <figure className="flex max-h-[76vh] w-full flex-col items-center justify-center">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[76vh] w-auto max-w-full border border-[#B8A88A]/30 object-contain shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
          />
        </figure>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label={t.work.brandingShowcase.nextAria}
            className="hidden sm:inline-flex ms-4 h-11 w-11 shrink-0 items-center justify-center border border-[#F2EFE9]/15 bg-[#0D0D0C]/90 text-[#F2EFE9] transition-colors hover:border-[#B8A88A]/65 hover:text-[#B8A88A] cursor-pointer"
          >
            {isRtl ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        )}
      </div>

      {/* Bottom Thumbnail / Switcher Controls */}
      {hasMultiple && (
        <div
          onClick={(event) => event.stopPropagation()}
          className="flex w-full max-w-[1440px] items-center justify-center gap-3 border-t border-[#F2EFE9]/12 pt-3"
        >
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label={t.work.brandingShowcase.prevAria}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#F2EFE9]/15 text-[#F2EFE9] transition-colors hover:border-[#B8A88A] hover:text-[#B8A88A] sm:hidden cursor-pointer"
          >
            {isRtl ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          </button>

          <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-1">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`${String(idx + 1).padStart(2, '0')} — ${item.alt}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative h-12 w-[74px] shrink-0 overflow-hidden border transition-all cursor-pointer sm:h-14 sm:w-[90px] ${
                    isActive
                      ? 'border-[#B8A88A] opacity-100'
                      : 'border-[#F2EFE9]/15 opacity-55 hover:border-[#B8A88A]/60 hover:opacity-90'
                  }`}
                >
                  <img
                    src={item.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label={t.work.brandingShowcase.nextAria}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#F2EFE9]/15 text-[#F2EFE9] transition-colors hover:border-[#B8A88A] hover:text-[#B8A88A] sm:hidden cursor-pointer"
          >
            {isRtl ? <ChevronLeft size={17} /> : <ChevronRight size={17} />}
          </button>
        </div>
      )}
    </div>
  );
}
