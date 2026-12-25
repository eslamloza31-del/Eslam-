import { useEffect } from 'react';
import { X } from 'lucide-react';
import { getMenuLinkTransitionDelay, NAV_ITEMS } from '../lib/landingData';
import { useLanguage } from '../contexts/LanguageContext';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function MobileMenu({ open, onClose, onNavigate }: MobileMenuProps) {
  const { t, isRtl } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      role="dialog"
      aria-modal={open}
      aria-label={t.mobileNavAria}
      aria-hidden={!open}
      className={`fixed inset-0 z-50 flex flex-col bg-[#0A0A0A]/96 backdrop-blur-md transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-between border-b border-[#F2EFE9]/10 px-6 py-6">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('#home');
            onClose();
          }}
          aria-label={t.logoAria}
          className="text-[#F2EFE9] transition-colors hover:text-[#B8A88A]"
        >
          <Logo />
        </a>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeMenuAria}
            className="p-2 text-[#F2EFE9] transition-colors hover:text-[#B8A88A] cursor-pointer"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      <nav
        aria-label={t.mobileNavAria}
        className="flex flex-1 flex-col items-center justify-center gap-4 overflow-y-auto px-6 py-8 sm:gap-5"
      >
        {NAV_ITEMS.map((item, i) => (
          <a
            key={item.id}
            href={item.href}
            tabIndex={open ? 0 : -1}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(item.href);
              onClose();
            }}
            style={{ transitionDelay: getMenuLinkTransitionDelay(i, open) }}
            className={`font-display text-[#F2EFE9] transition-[opacity,transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[#B8A88A] ${
              isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-[0.04em]'
            } ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
          >
            {t.nav[item.id]}
          </a>
        ))}
      </nav>

      <div className="border-t border-[#F2EFE9]/10 px-6 py-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#B8A88A]">
          {t.mobileMenuFooter}
        </p>
      </div>
    </div>
  );
}
