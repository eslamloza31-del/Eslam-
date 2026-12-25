import { useRef } from 'react';
import { ArrowUp, ArrowUpRight, Instagram, Lock, Mail } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useMotionPreferences';
import { useLanguage } from '../contexts/LanguageContext';
import { usePortfolio } from '../contexts/PortfolioContext';

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.24.68-1.42 1.31-1.95 1.39-.5.08-1.14.11-1.84-.12-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.4-.15-.19-1.19-1.58-1.19-3.01 0-1.43.75-2.14 1.02-2.43.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.69.8 1.98.94.29.15.48.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function ArchiveContactSection() {
  const { t, isRtl } = useLanguage();
  const { portfolio, openAdmin } = usePortfolio();
  const contactRef = useRef<HTMLElement>(null);
  const contactVisible = useRevealOnScroll(contactRef, 0.14);
  const contact = portfolio.contact;
  const emailHref = `mailto:${contact.emailAddress}`;

  return (
    <>
      <section
        id="contact"
        ref={contactRef}
        aria-labelledby="contact-heading"
        className="relative w-full border-t border-[#F2EFE9]/10 bg-[#0D0D0C]/80 px-5 pt-28 pb-24 sm:px-8 md:px-12 md:pt-36 md:pb-32 lg:px-16"
      >
        <div
          className={`reveal mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16 ${
            contactVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left Column — Heading & Direct WhatsApp */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
              {t.contact.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(2.8rem, 7.2vw, 5.6rem)',
                lineHeight: 0.96,
              }}
            >
              {t.contact.heading}
            </h2>
            <p className="mt-6 max-w-[44ch] text-sm sm:text-base font-light leading-relaxed text-[#F2EFE9]/74">
              {t.contact.subtitle}
            </p>

            <div className="mt-9 border-t border-[#F2EFE9]/12 pt-8">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                {t.contact.whatsappPhoneLabel}
              </p>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                data-latin-display="true"
                className="font-display mt-2 inline-block text-3xl sm:text-4xl tracking-[0.04em] text-[#ECE6D8] transition-colors hover:text-[#B8A88A]"
              >
                {contact.displayPhone}
              </a>

              <div className="mt-7">
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-3 border border-[#25D366]/55 bg-[#25D366]/[0.1] px-7 py-4 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F2EFE9] transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366]/[0.2] sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25D366] transition-transform duration-300 group-hover:scale-105" />
                  <span className="whitespace-nowrap">{t.contact.whatsappButton}</span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className={`shrink-0 text-[#B8A88A] transition-transform duration-300 ${
                      isRtl
                        ? '-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                        : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                    }`}
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Direct Email & Instagram Channels */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-[#F2EFE9]/10 border border-[#F2EFE9]/10 bg-[#0A0A0A]/90 p-7 sm:p-10">
              <div className="pb-8">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={emailHref}
                  dir="ltr"
                  className="mt-2 inline-block break-all text-xl sm:text-2xl font-light text-[#ECE6D8] transition-colors hover:text-[#B8A88A]"
                >
                  {contact.emailAddress}
                </a>
                <div className="mt-5">
                  <a
                    href={emailHref}
                    className="group inline-flex w-full items-center justify-center gap-3 border border-[#B8A88A]/55 bg-[#B8A88A]/[0.08] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F2EFE9] transition-all duration-300 hover:border-[#B8A88A] hover:bg-[#B8A88A]/[0.18] sm:w-auto"
                  >
                    <Mail size={16} aria-hidden="true" className="shrink-0 text-[#B8A88A]" />
                    <span className="whitespace-nowrap">{t.contact.emailButton}</span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className={`shrink-0 text-[#B8A88A] transition-transform duration-300 ${
                        isRtl
                          ? '-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                          : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                    />
                  </a>
                </div>
              </div>

              <div className="pt-8">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                  {t.contact.instagramLabel}
                </p>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="mt-2 inline-block text-xl sm:text-2xl font-light text-[#ECE6D8] transition-colors hover:text-[#B8A88A]"
                >
                  {contact.instagramHandle}
                </a>
                <div className="mt-5">
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-full items-center justify-center gap-3 border border-[#F2EFE9]/22 bg-[#F2EFE9]/[0.04] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F2EFE9] transition-all duration-300 hover:border-[#B8A88A]/65 hover:bg-[#B8A88A]/[0.1] sm:w-auto"
                  >
                    <Instagram size={16} aria-hidden="true" className="shrink-0 text-[#B8A88A]" />
                    <span className="whitespace-nowrap">{t.contact.instagramButton}</span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className={`shrink-0 text-[#B8A88A] transition-transform duration-300 ${
                        isRtl
                          ? '-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                          : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-[#F2EFE9]/10 bg-[#080808] px-5 py-8 sm:px-8 md:px-12 lg:px-16">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-display text-lg tracking-[0.06em] uppercase text-[#ECE6D8]">
              {t.brandName}
            </p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#F2EFE9]/50">
              {t.hero.disciplineLine}
            </p>
          </div>

          <div className="flex items-center gap-6 self-start sm:self-auto">
            <button
              type="button"
              onClick={openAdmin}
              aria-label={isRtl ? 'إدارة محتوى الباك اند' : 'Manage backend content'}
              data-testid="open-admin-button"
              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F2EFE9]/40 transition-colors hover:text-[#B8A88A] cursor-pointer"
            >
              <Lock size={12} />
              {isRtl ? 'إدارة' : 'Manage'}
            </button>

            <a
              href="#home"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9]"
            >
              {t.contact.backToTop}
              <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
