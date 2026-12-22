import { useRef, useState } from 'react';
import { ArrowUpRight, Instagram, Youtube } from 'lucide-react';
import { SOCIAL_REACH_DATA } from '../lib/landingData';
import { computeCardTilt, normalizePointer, type CardTiltState } from '../lib/motion3d';
import { useCanHover, useReducedMotion, useRevealOnScroll } from '../hooks/useMotionPreferences';
import { AnimatedCounter } from './AnimatedCounter';

const NEUTRAL_TILT: CardTiltState = {
  rotateX: 0,
  rotateY: 0,
  sheenX: 50,
  sheenY: 50,
};

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const igCardRef = useRef<HTMLDivElement>(null);
  const ytCardRef = useRef<HTMLDivElement>(null);

  const isVisible = useRevealOnScroll(sectionRef, 0.14);
  const canHover = useCanHover();
  const reducedMotion = useReducedMotion();
  const allowTilt = canHover && !reducedMotion;

  const [igTilt, setIgTilt] = useState<CardTiltState>(NEUTRAL_TILT);
  const [ytTilt, setYtTilt] = useState<CardTiltState>(NEUTRAL_TILT);

  const handleCardMove = (
    event: React.MouseEvent<HTMLDivElement>,
    ref: React.RefObject<HTMLDivElement | null>,
    setter: (next: CardTiltState) => void,
  ) => {
    if (!allowTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const pointer = normalizePointer(event.clientX, event.clientY, rect);
    setter(computeCardTilt(pointer, 3.8, reducedMotion));
  };

  const { instagram, youtube } = SOCIAL_REACH_DATA;
  const hasYoutubeLink = youtube.profileUrl.trim().length > 0;

  return (
    <section
      id="achievements"
      ref={sectionRef}
      aria-labelledby="achievements-heading"
      className="relative w-full overflow-x-clip border-t border-[#F2EFE9]/10 bg-[#0D0D0C]/82 px-5 pt-28 pb-24 sm:px-8 md:px-12 md:pt-36 md:pb-32 lg:px-16"
    >
      {/* Subtle 3D background editorial depth watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <span
          className="font-display block uppercase tracking-[-0.02em] text-[#ECE6D8]/[0.028]"
          style={{
            fontSize: 'clamp(7rem, 24vw, 22rem)',
            lineHeight: 0.85,
          }}
        >
          REACH
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* Section Header */}
        <div
          className={`reveal flex flex-col gap-6 pb-14 md:flex-row md:items-end md:justify-between ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
              Verified Audience Milestones
            </p>
            <h2
              id="achievements-heading"
              className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(2.85rem, 7.6vw, 6.2rem)',
                lineHeight: 0.98,
                textShadow: '0 18px 42px rgba(0,0,0,0.65)',
              }}
            >
              SOCIAL MEDIA &amp;
              <br />
              DIGITAL REACH
            </h2>
          </div>

          <p className="max-w-[44ch] text-balance text-sm leading-relaxed text-[#F2EFE9]/66 md:text-right">
            Select verified reach figures provided directly — maintained as editable data without
            fabricated analytics, dates, or engagement rates.
          </p>
        </div>

        {/* Two-Platform 3D Editorial Panels */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {/* INSTAGRAM PANEL */}
          <div
            className={`hero-stage reveal lg:col-span-5 ${isVisible ? 'is-visible' : ''}`}
          >
            <div
              ref={igCardRef}
              onMouseMove={(event) => handleCardMove(event, igCardRef, setIgTilt)}
              onMouseLeave={() => setIgTilt(NEUTRAL_TILT)}
              className="group relative flex h-full flex-col justify-between overflow-hidden border border-[#F2EFE9]/14 bg-[#0A0A09]/92 p-7 sm:p-9 lg:p-11 transition-[transform,border-color] duration-200 ease-out hover:border-[#B8A88A]/60"
              style={{
                transform: `rotateX(${igTilt.rotateX}deg) rotateY(${igTilt.rotateY}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle 340px at ${igTilt.sheenX}% ${igTilt.sheenY}%, rgba(184,168,138,0.13), rgba(0,0,0,0) 70%)`,
                }}
              />

              <div className="relative z-10">
                {/* Platform header + clickable Instagram profile link */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EFE9]/12 pb-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-[#B8A88A]/45 bg-[#B8A88A]/8 text-[#B8A88A]">
                      <Instagram size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                        {instagram.platform}
                      </p>
                      <a
                        href={instagram.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#F2EFE9] transition-colors hover:text-[#B8A88A]"
                      >
                        {instagram.handle}
                        <ArrowUpRight size={14} className="text-[#B8A88A]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Oversized 3D Animated Counter */}
                <div className="mt-10">
                  <p
                    className="font-display text-[#ECE6D8] tracking-[-0.02em]"
                    style={{
                      fontSize: 'clamp(4.4rem, 10.5vw, 7.6rem)',
                      lineHeight: 0.86,
                      textShadow:
                        '0 20px 44px rgba(0,0,0,0.8), 1px 1px 0 rgba(184,168,138,0.22)',
                    }}
                  >
                    <AnimatedCounter
                      target={instagram.metric.target}
                      prefix={instagram.metric.prefix}
                      suffix={instagram.metric.suffix}
                      active={isVisible}
                    />
                  </p>

                  <h3 className="mt-5 text-xs sm:text-sm font-medium uppercase tracking-[0.24em] text-[#B8A88A]">
                    {instagram.metric.label}
                  </h3>

                  <p className="mt-4 max-w-[38ch] text-sm sm:text-[15px] font-light leading-[1.7] text-[#F2EFE9]/78">
                    {instagram.metric.accuracyNote}
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F2EFE9]/10 pt-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/45">
                  {instagram.editableNote}
                </span>
                <a
                  href={instagram.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9]"
                >
                  Visit Profile
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* YOUTUBE PANEL */}
          <div
            className={`hero-stage reveal lg:col-span-7 ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '100ms' }}
          >
            <div
              ref={ytCardRef}
              onMouseMove={(event) => handleCardMove(event, ytCardRef, setYtTilt)}
              onMouseLeave={() => setYtTilt(NEUTRAL_TILT)}
              className="group relative flex h-full flex-col justify-between overflow-hidden border border-[#F2EFE9]/14 bg-[#0A0A09]/92 p-7 sm:p-9 lg:p-11 transition-[transform,border-color] duration-200 ease-out hover:border-[#B8A88A]/60"
              style={{
                transform: `rotateX(${ytTilt.rotateX}deg) rotateY(${ytTilt.rotateY}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle 360px at ${ytTilt.sheenX}% ${ytTilt.sheenY}%, rgba(184,168,138,0.13), rgba(0,0,0,0) 70%)`,
                }}
              />

              <div className="relative z-10">
                {/* Platform header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EFE9]/12 pb-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-[#B8A88A]/45 bg-[#B8A88A]/8 text-[#B8A88A]">
                      <Youtube size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                        {youtube.platform}
                      </p>
                      {hasYoutubeLink ? (
                        <a
                          href={youtube.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#F2EFE9] transition-colors hover:text-[#B8A88A]"
                        >
                          {youtube.handle}
                          <ArrowUpRight size={14} className="text-[#B8A88A]" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm sm:text-base font-medium text-[#F2EFE9]/90">
                          {youtube.handle}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Two YouTube Metrics Side-by-Side */}
                <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8">
                  {youtube.metrics.map((metric, idx) => (
                    <div
                      key={metric.id}
                      className={
                        idx === 1
                          ? 'border-t border-[#F2EFE9]/10 pt-8 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0'
                          : ''
                      }
                    >
                      <p
                        className="font-display text-[#ECE6D8] tracking-[-0.02em]"
                        style={{
                          fontSize: 'clamp(4.4rem, 10.5vw, 7.6rem)',
                          lineHeight: 0.86,
                          textShadow:
                            '0 20px 44px rgba(0,0,0,0.8), 1px 1px 0 rgba(184,168,138,0.22)',
                        }}
                      >
                        <AnimatedCounter
                          target={metric.target}
                          prefix={metric.prefix}
                          suffix={metric.suffix}
                          active={isVisible}
                          durationMs={idx === 0 ? 1100 : 1300}
                        />
                      </p>

                      <h3 className="mt-5 text-xs sm:text-sm font-medium uppercase tracking-[0.24em] text-[#B8A88A]">
                        {metric.label}
                      </h3>

                      <p className="mt-4 max-w-[34ch] text-sm sm:text-[15px] font-light leading-[1.7] text-[#F2EFE9]/76">
                        {metric.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F2EFE9]/10 pt-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/45">
                  {youtube.editableNote}
                </span>
                {hasYoutubeLink ? (
                  <a
                    href={youtube.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9]"
                  >
                    Visit Channel
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#B8A88A]/80">
                    Channel link editable
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
