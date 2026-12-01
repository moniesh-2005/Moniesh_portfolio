import { Suspense, lazy, useEffect, useRef } from 'react';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { runContactReveal } from '@/src/animations/gsapContactReveal';
import { scrollToTarget } from '@/src/animations/useSmoothScroll';

const ContactCanvas = lazy(() => import('./ContactCanvas'));

export interface ContactSectionProps {
  onBackToTop?: () => void;
}

interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
  actionHint: string;
}

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'EMAIL',
    value: 'moniesh48@gmail.com',
    href: 'mailto:moniesh48@gmail.com',
    external: false,
    actionHint: 'Send an email',
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: 'moniesh-2005',
    href: 'https://github.com/moniesh-2005',
    external: true,
    actionHint: 'View repositories',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'Moniesh R',
    href: 'https://linkedin.com/in/moniesh-r-828685303',
    external: true,
    actionHint: 'Connect on LinkedIn',
  },
];

function ChannelIcon({ id }: { id: string }) {
  if (id === 'email') {
    return <Mail className="h-5 w-5" aria-hidden="true" />;
  }
  if (id === 'github') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path
          d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8 10.5V16.5M8 7.5V7.6M11.5 16.5V10.5M11.5 12.8C11.5 11.4 12.6 10.5 14 10.5C15.4 10.5 16.2 11.4 16.2 12.9V16.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Closing Contact section (`06 — LET'S CONNECT`) & Footer for the MONIESH® portfolio.
 * Warm Ivory editorial canvas alternating from Achievements, featuring bold Deep Black
 * typography, selective Racing Red CTA, Soft White channel cards, and subtle 3D backdrop.
 */
export function ContactSection({ onBackToTop }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = runContactReveal({ root: sectionRef.current });
    return () => ctx.revert();
  }, []);

  const handleBackToTop = () => {
    if (onBackToTop) {
      onBackToTop();
    } else {
      scrollToTarget(0);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-30 w-full overflow-hidden bg-[#D8D0C2] text-[#111111]"
    >
      <div
        data-contact-rule
        aria-hidden="true"
        className="h-px w-full origin-left bg-[#111111]/16"
      />

      {/* Decorative 3D sculpture canvas with subtle scroll depth */}
      <div
        data-contact-canvas
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Suspense fallback={null}>
          <ContactCanvas />
        </Suspense>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28 lg:pt-36 pb-10 sm:pb-14">
        {/* Closing Editorial Header & Primary Racing Red Mailto CTA */}
        <header data-contact-header className="max-w-4xl">
          <p
            data-contact-kicker
            className="mb-5 text-xs sm:text-sm font-semibold tracking-wide text-[#C52D2D]"
          >
            06 — LET&apos;S CONNECT
          </p>

          <h2
            id="contact-heading"
            className="font-display text-[clamp(2.85rem,7.4vw,6.4rem)] font-extrabold leading-[0.89] tracking-[-0.04em] text-[#111111] [text-wrap:balance]"
          >
            <span className="block overflow-hidden pb-1">
              <span data-contact-headline-line className="block">
                HAVE A PROJECT
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                data-contact-headline-line
                className="block text-[#111111]"
              >
                IN MIND<span className="text-[#C52D2D]">?</span>
              </span>
            </span>
          </h2>

          <p
            data-contact-intro
            className="mt-7 sm:mt-9 max-w-2xl text-base sm:text-xl lg:text-[1.35rem] font-medium leading-relaxed text-[#1B1B1B]/85"
          >
            I&apos;m always interested in exploring new ideas, building useful
            products and connecting with people who enjoy creating meaningful
            technology.
          </p>

          {/* Prominent Racing Red Mailto CTA Button */}
          <div data-contact-cta className="mt-9 sm:mt-12">
            <a
              href="mailto:moniesh48@gmail.com"
              className="group inline-flex items-center gap-3.5 rounded-sm bg-[#C52D2D] px-8 sm:px-10 py-4 sm:py-5 font-display text-base sm:text-lg font-extrabold tracking-tight text-[#F5F3EF] shadow-[0_20px_44px_-16px_rgba(197,45,45,0.45)] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-[#111111] hover:shadow-[0_24px_48px_-16px_rgba(17,17,17,0.4)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight
                className="h-5 w-5 text-[#F5F3EF] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </header>

        {/* Interactive Contact Channel Cards: Email, GitHub, LinkedIn */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {CONTACT_CHANNELS.map((channel) => (
            <div key={channel.id} data-contact-card className="h-full">
              <a
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#111111]/14 bg-[#E4DED2] p-7 sm:p-8 text-[#111111] shadow-[0_22px_48px_-22px_rgba(17,17,17,0.22)] transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-[#C52D2D]/65 hover:bg-[#F5F3EF]/75 hover:shadow-[0_28px_56px_-22px_rgba(17,17,17,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#111111]/12 bg-[#111111] text-[#F5F3EF] transition-colors duration-300 group-hover:border-[#C52D2D] group-hover:bg-[#C52D2D] group-hover:text-[#F5F3EF]">
                    <ChannelIcon id={channel.id} />
                  </span>

                  <ArrowUpRight
                    className="h-5 w-5 text-[#55514A] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 group-hover:text-[#C52D2D]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C52D2D]">
                    {channel.label}
                  </p>
                  <p className="mt-2 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#111111] break-words transition-colors duration-200 group-hover:text-[#C52D2D]">
                    {channel.value}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#111111]/12 flex items-center justify-between text-xs font-medium text-[#55514A] transition-colors duration-200 group-hover:text-[#111111]">
                  <span>{channel.actionHint}</span>
                  <span>{channel.external ? 'External Profile' : 'Direct Mail'}</span>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* Closing Portfolio Footer */}
        <footer
          data-contact-footer
          className="mt-20 sm:mt-28 pt-8 border-t border-[#111111]/14 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleBackToTop();
              }}
              className="font-display text-xl font-extrabold tracking-tight text-[#111111] transition-colors hover:text-[#C52D2D] whitespace-nowrap"
            >
              MONIESH<span className="text-[#C52D2D]">®</span>
            </a>
            <span aria-hidden="true" className="text-[#55514A]">
              ·
            </span>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#1B1B1B]/82">
              DESIGNED &amp; BUILT BY MONIESH
            </p>
            <span aria-hidden="true" className="text-[#55514A]">
              ·
            </span>
            <p className="text-xs sm:text-sm font-semibold tabular-nums text-[#C52D2D]">
              © 2026
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex cursor-pointer items-center gap-2.5 self-start md:self-auto rounded-sm border border-[#111111]/22 bg-[#E4DED2] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#111111] transition-[transform,border-color,color,background-color] duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-[#C52D2D] hover:bg-[#F5F3EF]/75 hover:text-[#C52D2D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          >
            <span>Back to Top</span>
            <ArrowUp
              className="h-4 w-4 text-[#C52D2D] transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0"
              aria-hidden="true"
            />
          </button>
        </footer>
      </div>
    </section>
  );
}
