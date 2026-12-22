import { useRef, useState } from 'react';
import { ArrowUpRight, Film, Image as ImageIcon } from 'lucide-react';
import {
  filterProjects,
  PROJECT_FILTERS,
  SELECTED_PROJECTS,
  type ProjectCaseStudy,
  type ProjectFilterId,
} from '../lib/landingData';
import { computeCardTilt, normalizePointer, type CardTiltState } from '../lib/motion3d';
import { useCanHover, useReducedMotion, useRevealOnScroll } from '../hooks/useMotionPreferences';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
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
}

function ProjectCard({ project, index, parentVisible, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const canHover = useCanHover();
  const reducedMotion = useReducedMotion();
  const allowTilt = canHover && !reducedMotion;

  const [tilt, setTilt] = useState<CardTiltState>(NEUTRAL_TILT);

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!allowTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const pointer = normalizePointer(event.clientX, event.clientY, rect);
    setTilt(computeCardTilt(pointer, 4.2, reducedMotion));
  };

  const handleMouseLeave = () => {
    setTilt(NEUTRAL_TILT);
  };

  const hasVideoSlot = project.mediaSlots.some((slot) => slot.kind === 'video');

  return (
    <div
      className={`hero-stage reveal ${parentVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 75}ms` }}
    >
      <button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#F2EFE9]/12 bg-[#0F0F0E]/88 p-6 sm:p-8 text-left transition-[transform,border-color,background-color] duration-200 ease-out hover:border-[#B8A88A]/60 hover:bg-[#131311] cursor-pointer"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle cursor-following champagne sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle 320px at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(184,168,138,0.12), rgba(0,0,0,0) 70%)`,
          }}
        />

        <div className="relative z-10 w-full">
          {/* Top metadata */}
          <div className="flex items-center justify-between gap-4 pb-5">
            <span
              dir="ltr"
              className="font-mono text-xs tracking-[0.22em] text-[#B8A88A]"
            >
              {project.code}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#F2EFE9]/48 truncate">
              {project.category}
            </span>
          </div>

          {/* Empty Reserved Media Aperture (no stock photos or AI images) */}
          <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center gap-2.5 border border-[#F2EFE9]/12 bg-[#070707] px-4 text-center transition-colors duration-300 group-hover:border-[#B8A88A]/38">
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
              Original Media Slot
            </span>
          </div>

          {/* Title & Role */}
          <h3 className="font-display mt-6 text-3xl sm:text-[2.3rem] uppercase leading-[0.94] tracking-[0.005em] text-[#ECE6D8] transition-colors group-hover:text-[#F2EFE9]">
            {project.title}
          </h3>

          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#B8A88A]/90 leading-relaxed">
            {project.role}
          </p>

          <p className="mt-4 text-sm font-light leading-[1.68] text-[#F2EFE9]/70">
            {project.overview}
          </p>
        </div>

        {/* Footer CTA row */}
        <div className="relative z-10 mt-7 flex w-full items-center justify-between border-t border-[#F2EFE9]/10 pt-4">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/48">
            {project.verifiedResult ? 'Verified Result Listed' : 'Media Pending'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B8A88A] transition-colors group-hover:text-[#F2EFE9]">
            Case Study
            <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </button>
    </div>
  );
}

export function SelectedWorkSection({ onSelectProject }: SelectedWorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useRevealOnScroll(sectionRef, 0.08);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('ALL');

  const visibleProjects = filterProjects(SELECTED_PROJECTS, activeFilter);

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
              Case Studies &amp; Collections
            </p>
            <h2
              id="work-heading"
              className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(3.3rem, 8.8vw, 7.2rem)',
                lineHeight: 0.88,
              }}
            >
              SELECTED WORK
            </h2>
          </div>

          <p className="max-w-[44ch] text-sm leading-relaxed text-[#F2EFE9]/66 md:text-right">
            Authentic project categories and collections structured for detailed case studies.
            Original imagery and video frames remain reserved until uploaded.
          </p>
        </div>

        {/* Minimal underlined category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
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
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* 3D Project Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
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
      </div>
    </section>
  );
}
