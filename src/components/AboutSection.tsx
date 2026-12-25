import { useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { POSTER_VARIANTS, type PosterVariantId } from '../lib/landingData';
import { computeCardTilt, normalizePointer, type CardTiltState } from '../lib/motion3d';
import { useCanHover, useReducedMotion, useRevealOnScroll } from '../hooks/useMotionPreferences';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';

interface AboutSectionProps {
  onOpenPoster: (variant: PosterVariantId) => void;
}

const NEUTRAL_TILT: CardTiltState = {
  rotateX: 0,
  rotateY: 0,
  sheenX: 50,
  sheenY: 50,
};

export function AboutSection({ onOpenPoster }: AboutSectionProps) {
  const { t, lang } = useLanguage();
  const { portfolio } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLButtonElement>(null);
  const isVisible = useRevealOnScroll(sectionRef, 0.14);
  const canHover = useCanHover();
  const reducedMotion = useReducedMotion();
  const allowTilt = canHover && !reducedMotion;

  const [tilt, setTilt] = useState<CardTiltState>(NEUTRAL_TILT);
  const [selectedVariant, setSelectedVariant] = useState<PosterVariantId>('outlined');

  const activePoster =
    POSTER_VARIANTS.find((variant) => variant.id === selectedVariant) ?? POSTER_VARIANTS[0];

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!allowTilt || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const pointer = normalizePointer(event.clientX, event.clientY, rect);
    setTilt(computeCardTilt(pointer, 6, reducedMotion));
  };

  const handleMouseLeave = () => {
    setTilt(NEUTRAL_TILT);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative w-full border-t border-[#F2EFE9]/10 px-5 py-24 sm:px-8 md:px-12 md:py-32 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Editorial Bio Column */}
        <div
          className={`reveal lg:col-span-7 ${isVisible ? 'is-visible' : ''}`}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
            {t.about.eyebrow}
          </p>

          <h2
            id="about-heading"
            className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
            style={{
              fontSize: 'clamp(3.2rem, 8.6vw, 7.4rem)',
              lineHeight: 0.9,
            }}
          >
            {t.about.title}
          </h2>

          <p className="mt-5 text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#B8A88A]">
            {portfolio.about.roleLabel[lang] || t.about.roleLabel}
          </p>

          <div className="my-7 h-px w-24 bg-[#B8A88A]/65" aria-hidden="true" />

          <p className="max-w-[60ch] text-lg sm:text-xl md:text-2xl font-light leading-[1.68] text-[#F2EFE9]/90">
            &ldquo;{portfolio.about.bio[lang] || t.about.bio}&rdquo;
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-[#F2EFE9]/12 pt-7 sm:grid-cols-3">
            {t.about.pillars.map((pillar) => (
              <div key={pillar.label}>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                  {pillar.label}
                </p>
                <p className="mt-1.5 text-sm text-[#F2EFE9]/80">{pillar.value}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenPoster(selectedVariant)}
            className="mt-10 inline-flex items-center gap-2.5 border-b border-[#B8A88A]/60 pb-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#F2EFE9] transition-colors hover:border-[#F2EFE9] hover:text-[#B8A88A] cursor-pointer"
          >
            <Maximize2 size={13} className="text-[#B8A88A]" />
            {t.about.openPosterButton}
          </button>
        </div>

        {/* Full Uncropped Original Posters — Interactive 3D Tilt Frame */}
        <div
          className={`reveal flex justify-center lg:col-span-5 lg:justify-end ${
            isVisible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          <div className="hero-stage w-full max-w-[390px]">
            <button
              ref={frameRef}
              type="button"
              onClick={() => onOpenPoster(selectedVariant)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              aria-label={t.posterVariants[activePoster.id].label}
              className="group relative block w-full overflow-hidden border border-[#F2EFE9]/15 bg-[#060606] text-start transition-[transform,border-color] duration-200 ease-out hover:border-[#B8A88A]/55 cursor-pointer"
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                boxShadow: '0 40px 80px -24px rgba(0, 0, 0, 0.92)',
              }}
            >
              <img
                src={activePoster.src}
                alt={t.posterVariants[activePoster.id].alt}
                className="block w-full h-auto object-cover"
              />
              {/* Subtle specular sheen following cursor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle 280px at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(214,201,174,0.16), rgba(0,0,0,0) 70%)`,
                }}
              />
            </button>

            <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#F2EFE9]/10 pt-3.5">
              <div
                role="tablist"
                aria-label={t.about.posterTablistAria}
                className="flex items-center gap-4"
              >
                {POSTER_VARIANTS.map((variant) => {
                  const isActive = variant.id === selectedVariant;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedVariant(variant.id)}
                      className={`pb-0.5 text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                        isActive
                          ? 'border-b border-[#B8A88A] text-[#F2EFE9]'
                          : 'border-b border-transparent text-[#F2EFE9]/48 hover:text-[#B8A88A]'
                      }`}
                    >
                      {t.posterVariants[variant.id].label}
                    </button>
                  );
                })}
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#B8A88A]">
                {t.about.enlargeLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
