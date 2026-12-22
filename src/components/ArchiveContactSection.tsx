import { useRef, useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import {
  HERO_DISCIPLINE_LINE,
  validateContactForm,
  WHATSAPP_CONTACT,
} from '../lib/landingData';
import { useRevealOnScroll } from '../hooks/useMotionPreferences';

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
  const contactRef = useRef<HTMLElement>(null);
  const contactVisible = useRevealOnScroll(contactRef, 0.14);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validateContactForm({ name, email, message });
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <>
      {/* Contact Section — Direct WhatsApp CTA + unconnected inquiry preview form */}
      <section
        id="contact"
        ref={contactRef}
        aria-labelledby="contact-heading"
        className="relative w-full border-t border-[#F2EFE9]/10 bg-[#0D0D0C]/80 px-5 pt-28 pb-24 sm:px-8 md:px-12 md:pt-36 md:pb-32 lg:px-16"
      >
        <div
          className={`reveal mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 ${
            contactVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left Column — Heading, Phone Number & Prominent Direct WhatsApp CTA */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8A88A]">
              Direct Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-4 uppercase text-[#ECE6D8] tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(3rem, 7.6vw, 5.8rem)',
                lineHeight: 0.94,
              }}
            >
              {WHATSAPP_CONTACT.heading}
            </h2>
            <p className="mt-6 max-w-[42ch] text-sm sm:text-base font-light leading-relaxed text-[#F2EFE9]/74">
              Available for digital marketing, branding, graphic design, photography, filmmaking,
              web design, and UX/UI collaborations.
            </p>

            {/* Clear Phone Display & Direct WhatsApp Action */}
            <div className="mt-9 border-t border-[#F2EFE9]/12 pt-8">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]">
                WhatsApp Phone
              </p>
              <a
                href={WHATSAPP_CONTACT.url}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-display mt-2 inline-block text-3xl sm:text-4xl tracking-[0.04em] text-[#ECE6D8] transition-colors hover:text-[#B8A88A]"
              >
                {WHATSAPP_CONTACT.displayPhone}
              </a>

              <div className="mt-7">
                <a
                  href={WHATSAPP_CONTACT.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-3 border border-[#25D366]/55 bg-[#25D366]/[0.1] px-7 py-4 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F2EFE9] transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366]/[0.2] sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25D366] transition-transform duration-300 group-hover:scale-105" />
                  <span className="whitespace-nowrap">{WHATSAPP_CONTACT.buttonLabel}</span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-[#B8A88A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>

              <p className="mt-5 max-w-[42ch] text-xs leading-relaxed text-[#F2EFE9]/48">
                Opens WhatsApp directly. The message form alongside remains unconnected until a
                backend email service is configured.
              </p>
            </div>
          </div>

          {/* Right Column — Preserved Inquiry Preview Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-[#B8A88A]/45 bg-[#0A0A0A] p-8 sm:p-10">
                <div className="flex items-center gap-3 text-[#F2EFE9]">
                  <Check size={18} className="text-[#B8A88A]" />
                  <p className="text-base font-medium tracking-wide">
                    Form preview validated (not sent)
                  </p>
                </div>
                <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#F2EFE9]/68">
                  Your details passed local validation only. For immediate contact, use the direct
                  WhatsApp button.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 border border-[#B8A88A]/50 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2EFE9] transition-colors hover:bg-[#B8A88A]/14 cursor-pointer"
                >
                  Clear Preview Form
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-7 border border-[#F2EFE9]/10 bg-[#0A0A0A]/90 p-7 sm:p-10"
              >
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your full name"
                      className="mt-2.5 w-full border-b border-[#F2EFE9]/22 bg-transparent py-2.5 text-sm text-[#F2EFE9] placeholder:text-[#F2EFE9]/30 transition-colors focus:border-[#B8A88A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@domain.com"
                      className="mt-2.5 w-full border-b border-[#F2EFE9]/22 bg-transparent py-2.5 text-sm text-[#F2EFE9] placeholder:text-[#F2EFE9]/30 transition-colors focus:border-[#B8A88A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] uppercase tracking-[0.24em] text-[#B8A88A]"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share a concise overview of your idea, goals, or timeline."
                    className="mt-2.5 w-full resize-none border-b border-[#F2EFE9]/22 bg-transparent py-2.5 text-sm text-[#F2EFE9] placeholder:text-[#F2EFE9]/30 transition-colors focus:border-[#B8A88A] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#E4B88A]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="border border-[#B8A88A]/65 bg-[#B8A88A]/10 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#F2EFE9] transition-colors hover:bg-[#B8A88A] hover:text-[#0A0A0A] cursor-pointer"
                  >
                    Preview Submission
                  </button>
                  <span className="text-[11px] text-[#F2EFE9]/48">
                    Unconnected form &mdash; backend pending
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Minimal Editorial Footer */}
      <footer className="relative border-t border-[#F2EFE9]/10 bg-[#080808] px-5 py-8 sm:px-8 md:px-12 lg:px-16">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-display text-lg tracking-[0.06em] uppercase text-[#ECE6D8]">
              ESLAM ESSAM
            </p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#F2EFE9]/50">
              {HERO_DISCIPLINE_LINE}
            </p>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-2 self-start text-[11px] uppercase tracking-[0.24em] text-[#B8A88A] transition-colors hover:text-[#F2EFE9] sm:self-auto"
          >
            Back to Top
            <ArrowUp size={13} />
          </a>
        </div>
      </footer>
    </>
  );
}
