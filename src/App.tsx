import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './components/Logo';
import { MobileMenu } from './components/MobileMenu';
import { Hero3D } from './components/Hero3D';
import { AboutSection } from './components/AboutSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ServicesSection } from './components/ServicesSection';
import { ArchiveContactSection } from './components/ArchiveContactSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import {
  NAV_ITEMS,
  POSTER_VARIANTS,
  SELECTED_PROJECTS,
  type PosterVariantId,
  type ProjectCaseStudy,
} from './lib/landingData';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxVariant, setLightboxVariant] = useState<PosterVariantId | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const activeLightboxPoster =
    POSTER_VARIANTS.find((variant) => variant.id === lightboxVariant) ?? null;

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (!target) return;
        const headerOffset = 68;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!lightboxVariant) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxVariant(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxVariant]);

  const navigateToSection = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stepProject = (delta: 1 | -1) => {
    if (!activeProject) return;
    const currentIndex = SELECTED_PROJECTS.findIndex((p) => p.id === activeProject.id);
    if (currentIndex < 0) return;
    const nextIndex = (currentIndex + delta + SELECTED_PROJECTS.length) % SELECTED_PROJECTS.length;
    setActiveProject(SELECTED_PROJECTS[nextIndex] ?? null);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#0A0A0A] text-[#F2EFE9]">
      {/* Subtle fixed dark film grain texture across the entire experience */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-30 opacity-[0.06]"
      />

      {/* Minimal Fixed Header */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300 ${
          scrolled
            ? 'border-b border-[#F2EFE9]/10 bg-[#0A0A0A]/94 backdrop-blur-sm'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 md:px-12 lg:px-16">
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              navigateToSection('#home');
            }}
            aria-label="Eslam Essam Home"
            className="text-[#F2EFE9] transition-colors hover:text-[#B8A88A]"
          >
            <Logo />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.22em]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  navigateToSection(item.href);
                }}
                className="whitespace-nowrap shrink-0 text-[#F2EFE9]/80 transition-colors hover:text-[#B8A88A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="lg:hidden p-2 text-[#F2EFE9] transition-colors hover:text-[#B8A88A] cursor-pointer"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Main Scrollable Editorial Experience */}
      <main className="relative z-10 w-full">
        <Hero3D onOpenPoster={(variant) => setLightboxVariant(variant)} />
        <AboutSection onOpenPoster={(variant) => setLightboxVariant(variant)} />
        <SelectedWorkSection onSelectProject={(project) => setActiveProject(project)} />
        <AchievementsSection />
        <ServicesSection />
        <ArchiveContactSection />
      </main>

      {/* Preserved Fullscreen Mobile Menu */}
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigateToSection}
      />

      {/* Phase 2 Case Study Detail Modal */}
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={() => stepProject(-1)}
        onNext={() => stepProject(1)}
      />

      {/* Preserved Full-resolution Dual Poster Lightbox */}
      {activeLightboxPoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Eslam Essam portrait poster"
          onClick={() => setLightboxVariant(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-[#060606]/96 p-5 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxVariant(null)}
            aria-label="Close portrait"
            className="absolute right-5 top-5 p-2 text-[#F2EFE9] transition-colors hover:text-[#B8A88A] cursor-pointer sm:right-8 sm:top-8"
          >
            <X size={26} />
          </button>

          <img
            src={activeLightboxPoster.src}
            alt={activeLightboxPoster.alt}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[80vh] max-w-full border border-[#B8A88A]/35 object-contain shadow-2xl"
          />

          <div
            onClick={(event) => event.stopPropagation()}
            role="tablist"
            aria-label="Switch full-resolution poster"
            className="flex items-center gap-6 border-t border-[#F2EFE9]/15 pt-3.5"
          >
            {POSTER_VARIANTS.map((variant) => {
              const isActive = variant.id === lightboxVariant;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setLightboxVariant(variant.id)}
                  className={`pb-0.5 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    isActive
                      ? 'border-b border-[#B8A88A] text-[#F2EFE9]'
                      : 'border-b border-transparent text-[#F2EFE9]/50 hover:text-[#B8A88A]'
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
