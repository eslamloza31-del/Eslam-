import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Maximize2 } from 'lucide-react';
import {
  HERO_CLEAN_PORTRAIT_SRC,
  type PosterVariantId,
} from '../lib/landingData';
import {
  computeHeroTilt,
  computeParallaxOffset,
  normalizePointer,
  type PointerCoord,
} from '../lib/motion3d';
import { useCanHover, useReducedMotion } from '../hooks/useMotionPreferences';
import { useLanguage } from '../contexts/LanguageContext';

interface Hero3DProps {
  onOpenPoster: (variant: PosterVariantId) => void;
}

export function Hero3D({ onOpenPoster }: Hero3DProps) {
  const { t, isRtl } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const canHover = useCanHover();
  const allowMouseTilt = canHover && !reducedMotion;

  const [pointer, setPointer] = useState<PointerCoord>({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setScrollY(0);
      return;
    }
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrollY(window.scrollY || 0);
        ticking = false;
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [reducedMotion]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!allowMouseTilt || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setPointer(normalizePointer(event.clientX, event.clientY, rect));
  };

  const handleMouseLeave = () => {
    if (!allowMouseTilt) return;
    setPointer({ x: 0, y: 0 });
  };

  const tilt = computeHeroTilt(pointer, 6, reducedMotion);
  const backParallaxY = computeParallaxOffset(scrollY, -0.16, 120, reducedMotion);
  const portraitParallaxY = computeParallaxOffset(scrollY, -0.04, 48, reducedMotion);
  const frontTopParallaxY = computeParallaxOffset(scrollY, 0.08, 84, reducedMotion);
  const frontBottomParallaxY = computeParallaxOffset(scrollY, -0.1, 90, reducedMotion);

  const shiftX = allowMouseTilt ? pointer.x : 0;
  const shiftY = allowMouseTilt ? pointer.y : 0;

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={t.hero.ariaLabel}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip px-5 pt-24 pb-8 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Ambient cinematic lighting behind the 3D stage (pure radial gradient, zero GPU blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-[46%] h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 ease-out"
          style={{
            background:
              'radial-gradient(circle, rgba(184,168,138,0.14) 0%, rgba(242,239,233,0.05) 30%, rgba(10,10,10,0) 68%)',
            transform: `translate3d(calc(-50% + ${shiftX * -26}px), calc(-50% + ${shiftY * -18}px), 0)`,
          }}
        />
      </div>

      {/* Top editorial metadata line */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between pt-2 text-[11px] uppercase tracking-[0.26em] text-[#B8A88A]/90">
        <span>{t.hero.topLeft}</span>
        <span className="hidden sm:inline text-[#F2EFE9]/55">
          {t.hero.topRight}
        </span>
      </div>

      {/* Central 3D Layered Stage — Kept LTR so monumental ESLAM / ESSAM poster framing matches design */}
      <div dir="ltr" className="hero-stage relative z-10 mx-auto my-auto flex w-full max-w-[1440px] items-center justify-center py-5 sm:py-8">
        <div
          data-hero-3d-stage="true"
          className="preserve-3d relative flex w-full flex-col items-center justify-center gap-3 transition-transform duration-200 ease-out lg:h-[clamp(440px,65vh,650px)] lg:flex-row lg:gap-0"
          style={{
            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          }}
        >
          {/* LAYER 1: Deep architectural background typography spanning the desktop stage (Z = -100px) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden flex-col items-center justify-center select-none transition-transform duration-300 ease-out lg:flex"
            style={{
              transform: `translate3d(${shiftX * -24}px, ${backParallaxY + shiftY * -14}px, -100px)`,
            }}
          >
            <span
              className="font-display block w-full text-center uppercase tracking-[-0.02em] text-[#ECE6D8]/[0.07]"
              style={{
                fontSize: 'clamp(5.2rem, 21vw, 18.5rem)',
                lineHeight: 0.8,
              }}
            >
              ESLAM
            </span>
            <span
              className="font-display block w-full text-center uppercase tracking-[-0.02em] text-[#B8A88A]/[0.07]"
              style={{
                fontSize: 'clamp(5.2rem, 21vw, 18.5rem)',
                lineHeight: 0.8,
              }}
            >
              ESSAM
            </span>
          </div>

          {/* Mobile/Tablet top ESLAM wordmark (zero overlap with portrait) */}
          <div
            aria-hidden="true"
            className="w-full text-left select-none lg:hidden"
          >
            <span
              className="font-display hero-word-solid block uppercase tracking-[-0.015em]"
              style={{ fontSize: 'clamp(3.6rem, 17vw, 5.8rem)', lineHeight: 0.86 }}
            >
              ESLAM
            </span>
          </div>

          {/* LAYER 2: Real Eslam Essam Clean Portrait framed cleanly at center (Z = 0px) */}
          <div
            className="relative z-10 flex items-center justify-center transition-transform duration-200 ease-out lg:h-full"
            style={{
              transform: `translate3d(${shiftX * 8}px, ${portraitParallaxY + shiftY * 6}px, 0px)`,
            }}
          >
            <button
              type="button"
              onClick={() => onOpenPoster('clean')}
              aria-label={t.hero.inspectPortraitAria}
              className="group relative w-full max-w-[330px] sm:max-w-[380px] aspect-[4/5] overflow-hidden border border-[#B8A88A]/28 bg-[#050505] cursor-pointer focus-visible:outline-[#B8A88A] transition-colors duration-300 hover:border-[#B8A88A]/65 lg:h-[96%] lg:w-auto lg:max-h-[600px] lg:max-w-none"
              style={{
                boxShadow: '0 45px 90px -20px rgba(0, 0, 0, 0.96)',
              }}
            >
              {/* Clean real unedited portrait with unobstructed face, beanie, expression, and leather jacket */}
              <img
                src={HERO_CLEAN_PORTRAIT_SRC}
                alt="Eslam Essam real black-and-white side profile portrait"
                className="h-full w-full object-cover grayscale contrast-[1.12] brightness-[0.96] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                style={{
                  objectPosition: '50% 4%',
                }}
              />

              {/* Subtle cinematic bottom & edge vignette cleanly concealing the poster's lower heading */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(8,8,8,0.98) 0%, rgba(8,8,8,0.88) 12%, rgba(8,8,8,0.45) 22%, rgba(8,8,8,0) 38%), radial-gradient(ellipse 84% 88% at 50% 40%, rgba(0,0,0,0) 56%, rgba(8,8,8,0.58) 100%)',
                }}
              />

              {/* Subtle champagne corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-[#B8A88A]/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-[#B8A88A]/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#B8A88A]/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#B8A88A]/65"
              />

              {/* Hover affordance */}
              <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 border border-[#B8A88A]/45 bg-[#0A0A0A]/85 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F2EFE9] opacity-0 transition-opacity duration-300 group-hover:opacity-100 whitespace-nowrap">
                <Maximize2 size={11} className="text-[#B8A88A]" />
                {t.hero.fullPosterBadge}
              </span>
            </button>
          </div>

          {/* Mobile/Tablet bottom ESSAM wordmark (zero overlap with portrait) */}
          <div
            aria-hidden="true"
            className="w-full text-right select-none lg:hidden"
          >
            <span
              className="font-display hero-word-outline block uppercase tracking-[-0.015em]"
              style={{ fontSize: 'clamp(3.6rem, 17vw, 5.8rem)', lineHeight: 0.86 }}
            >
              ESSAM
            </span>
          </div>

          {/* LAYER 3: Sculptural Foreground 3D Typography flanking the portrait on desktop (Z = +72px) */}
          <h1
            aria-label="Eslam Essam"
            className="sr-only lg:not-sr-only lg:pointer-events-none lg:absolute lg:inset-0 lg:z-20 lg:flex lg:flex-col lg:justify-between lg:py-8 lg:select-none"
          >
            {/* Upper-Left monumental ESLAM overlapping only the outer flank */}
            <span
              className="font-display hero-word-solid block self-start uppercase tracking-[-0.015em] transition-transform duration-200 ease-out"
              style={{
                fontSize: 'clamp(4.1rem, 12.2vw, 10.6rem)',
                lineHeight: 0.84,
                transform: `translate3d(${shiftX * 20}px, ${frontTopParallaxY + shiftY * 12}px, 72px)`,
              }}
            >
              ESLAM
            </span>

            {/* Lower-Right monumental ESSAM in crisp champagne-ivory outline overlapping outer flank */}
            <span
              className="font-display hero-word-outline block self-end text-right uppercase tracking-[-0.015em] transition-transform duration-200 ease-out"
              style={{
                fontSize: 'clamp(4.1rem, 12.2vw, 10.6rem)',
                lineHeight: 0.84,
                transform: `translate3d(${shiftX * 26}px, ${frontBottomParallaxY + shiftY * 16}px, 84px)`,
              }}
            >
              ESSAM
            </span>
          </h1>
        </div>
      </div>

      {/* Bottom Hero Bar — exact discipline line & minimal actions */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col gap-5 border-t border-[#F2EFE9]/12 pt-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p
            className={`font-medium text-[#F2EFE9]/92 leading-relaxed ${
              isRtl ? 'text-sm sm:text-[15px]' : 'text-[11px] sm:text-xs uppercase tracking-[0.24em]'
            }`}
          >
            {t.hero.disciplineLine}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 sm:gap-7">
          <button
            type="button"
            onClick={() => onOpenPoster('outlined')}
            className="inline-flex items-center gap-2.5 border border-[#B8A88A]/45 bg-[#0A0A0A]/80 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2EFE9] transition-colors duration-300 hover:border-[#B8A88A] hover:bg-[#B8A88A]/14 cursor-pointer"
          >
            <Maximize2 size={13} className="text-[#B8A88A]" />
            {t.hero.viewFullPoster}
          </button>

          <a
            href="#about"
            className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9]"
          >
            <span>{t.hero.scrollLabel}</span>
            <span className="relative inline-flex h-6 w-px overflow-hidden bg-[#F2EFE9]/20">
              <span className="animate-scroll-line block h-3 w-px bg-[#B8A88A]" />
            </span>
            <ArrowDown size={13} className="transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
