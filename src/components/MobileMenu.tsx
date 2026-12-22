import { useEffect } from 'react';
import { X } from 'lucide-react';
import { getMenuLinkTransitionDelay, NAV_ITEMS } from '../lib/landingData';
import { Logo } from './Logo';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function MobileMenu({ open, onClose, onNavigate }: MobileMenuProps) {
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
      aria-label="Navigation menu"
      aria-hidden={!open}
      className={`fixed inset-0 z-50 flex flex-col bg-[#0A0A0A]/96 backdrop-blur-md transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-between px-6 py-6 border-b border-[#F2EFE9]/10">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('#home');
            onClose();
          }}
          aria-label="Eslam Essam Home"
          className="text-[#F2EFE9] hover:text-[#B8A88A] transition-colors"
        >
          <Logo />
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 text-[#F2EFE9] hover:text-[#B8A88A] transition-colors cursor-pointer"
        >
          <X size={24} />
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="flex flex-1 flex-col items-center justify-center gap-7 px-6"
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
            className={`font-display text-4xl sm:text-5xl tracking-[0.04em] text-[#F2EFE9] hover:text-[#B8A88A] transition-[opacity,transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="px-6 py-6 border-t border-[#F2EFE9]/10 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#B8A88A]">
          Eslam Essam &mdash; Portfolio
        </p>
      </div>
    </div>
  );
}
