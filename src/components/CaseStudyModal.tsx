import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Film, Image as ImageIcon, X } from 'lucide-react';
import type { ProjectCaseStudy, ProjectMediaSlot } from '../lib/landingData';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function MediaPlaceholderSlot({ slot }: { slot: ProjectMediaSlot }) {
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
      {/* Subtle architectural corner markers */}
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
        {slot.kind === 'video' ? 'Video Slot' : 'Image Slot'}
      </p>
      <p className="max-w-[26ch] text-xs font-light leading-relaxed text-[#F2EFE9]/58">
        {slot.label}
      </p>
    </div>
  );
}

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNext();
      if (event.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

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
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#B8A88A]">
              <span dir="ltr">{project.code}</span> &mdash; {project.category}
            </p>
            <h2
              id="case-study-title"
              className="font-display mt-3 uppercase text-[#ECE6D8] tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.8rem)',
                lineHeight: 0.9,
              }}
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="shrink-0 p-2 text-[#F2EFE9]/80 transition-colors hover:text-[#B8A88A] cursor-pointer"
          >
            <X size={24} />
          </button>
        </div>

        {/* Role & Overview */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#F2EFE9]/12 py-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
              Actual Role
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F2EFE9]/88">
              {project.role}
            </p>
          </div>
          <div className="md:col-span-8">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
              Project Overview
            </p>
            <p className="mt-2.5 text-base sm:text-lg font-light leading-[1.68] text-[#F2EFE9]/86">
              {project.overview}
            </p>
          </div>
        </div>

        {/* Challenge & Creative Approach */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#F2EFE9]/12 py-8 md:grid-cols-2">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
              Challenge
            </p>
            <p className="mt-2.5 text-sm sm:text-[15px] font-light leading-[1.7] text-[#F2EFE9]/76">
              {project.challenge}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
              Creative Approach
            </p>
            <p className="mt-2.5 text-sm sm:text-[15px] font-light leading-[1.7] text-[#F2EFE9]/76">
              {project.approach}
            </p>
          </div>
        </div>

        {/* Verified Results (only shown when verified) */}
        <div className="border-b border-[#F2EFE9]/12 py-8">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
            Verified Results
          </p>
          {project.verifiedResult ? (
            <p className="mt-2.5 text-base sm:text-lg font-medium text-[#ECE6D8]">
              {project.verifiedResult}
            </p>
          ) : (
            <p className="mt-2.5 text-sm font-light text-[#F2EFE9]/55">
              No numerical results published yet. Metrics will only appear once verified.
            </p>
          )}
        </div>

        {/* Reserved Original Media Spaces */}
        <div className="py-8">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
              Original Images &amp; Videos
            </p>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#F2EFE9]/42">
              Empty frames reserved for authentic media
            </span>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {project.mediaSlots.map((slot) => (
              <MediaPlaceholderSlot key={slot.id} slot={slot} />
            ))}
          </div>
        </div>

        {/* Previous / Next Navigation */}
        <div className="flex items-center justify-between border-t border-[#F2EFE9]/12 pt-6">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9] cursor-pointer"
          >
            <ArrowLeft size={14} />
            Previous Project
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9] cursor-pointer"
          >
            Next Project
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
