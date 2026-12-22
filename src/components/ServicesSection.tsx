import { useRef, useState } from 'react';
import { SERVICE_ITEMS, type ServiceItem } from '../lib/landingData';
import { computeCardTilt, normalizePointer, type CardTiltState } from '../lib/motion3d';
import { useCanHover, useReducedMotion, useRevealOnScroll } from '../hooks/useMotionPreferences';

const NEUTRAL_TILT: CardTiltState = {
  rotateX: 0,
  rotateY: 0,
  sheenX: 50,
  sheenY: 50,
};

function ServiceCard({
  item,
  index,
  parentVisible,
}: {
  item: ServiceItem;
  index: number;
  parentVisible: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const canHover = useCanHover();
  const reducedMotion = useReducedMotion();
  const allowTilt = canHover && !reducedMotion;

  const [tilt, setTilt] = useState<CardTiltState>(NEUTRAL_TILT);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!allowTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const pointer = normalizePointer(event.clientX, event.clientY, rect);
    setTilt(computeCardTilt(pointer, 4, reducedMotion));
  };

  return (
    <div
      className={`hero-stage reveal ${parentVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 4) * 60}ms` }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt(NEUTRAL_TILT)}
        className="group relative flex h-full flex-col justify-between overflow-hidden border border-[#F2EFE9]/10 bg-[#0F0F0E]/82 p-6 sm:p-7 transition-[transform,border-color,background-color] duration-200 ease-out hover:border-[#B8A88A]/55 hover:bg-[#141412]"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle 260px at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(184,168,138,0.12), rgba(0,0,0,0) 70%)`,
          }}
        />

        <div className="relative z-10 flex min-h-[6.4rem] flex-col">
          <span
            dir="ltr"
            className="font-mono text-xs tracking-[0.22em] text-[#B8A88A]"
          >
            {item.code}
          </span>
          <h3 className="font-display mt-5 text-2xl sm:text-[1.9rem] uppercase leading-[0.96] tracking-[0.005em] text-[#ECE6D8] transition-colors group-hover:text-[#F2EFE9]">
            {item.title}
          </h3>
        </div>

        <p className="relative z-10 mt-5 flex-1 border-t border-[#F2EFE9]/8 pt-4 text-sm font-light leading-[1.65] text-[#F2EFE9]/68">
          {item.summary}
        </p>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useRevealOnScroll(sectionRef, 0.1);

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative w-full border-t border-[#F2EFE9]/10 px-5 py-24 sm:px-8 md:px-12 md:py-32 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div
          className={`reveal flex flex-col gap-5 pb-14 md:flex-row md:items-end md:justify-between ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
              Capabilities
            </p>
            <h2
              id="services-heading"
              className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(3.3rem, 8.8vw, 7.2rem)',
                lineHeight: 0.88,
              }}
            >
              SERVICES
            </h2>
          </div>

          <p className="max-w-[42ch] text-sm leading-relaxed text-[#F2EFE9]/66 md:text-right">
            Eight creative and digital disciplines combining strategic clarity, editorial craft,
            and production discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {SERVICE_ITEMS.map((item, idx) => (
            <ServiceCard
              key={item.code}
              item={item}
              index={idx}
              parentVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
