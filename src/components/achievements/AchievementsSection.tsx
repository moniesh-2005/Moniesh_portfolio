import { useEffect, useRef } from 'react';
import {
  Activity,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Cpu,
  Users,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  AchievementMotif,
} from '@/src/data/achievements';
import { runAchievementsReveal } from '@/src/animations/gsapAchievementsReveal';
import { scrollToTarget } from '@/src/animations/useSmoothScroll';

export interface AchievementsSectionProps {
  onExploreContact?: () => void;
  onBackToTop?: () => void;
}

function CardMotifGraphic({ motif }: { motif: AchievementMotif }) {
  if (motif === 'hackathon-grid') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-36 text-[#F5F3EF]/8 transition-all duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100 group-hover:text-[#C52D2D]/22"
      >
        <rect x="28" y="28" width="44" height="44" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="72" y="72" width="56" height="56" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="116" cy="44" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
    );
  }

  if (motif === 'ai-nodes') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        className="pointer-events-none absolute -right-3 -bottom-3 h-36 w-36 text-[#F5F3EF]/8 transition-all duration-500 group-hover:rotate-6 motion-reduce:group-hover:rotate-0 group-hover:text-[#C52D2D]/22"
      >
        <circle cx="80" cy="80" r="48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="5 6" />
        <circle cx="80" cy="80" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="80" cy="32" r="4" fill="currentColor" />
        <circle cx="128" cy="80" r="4" fill="currentColor" />
      </svg>
    );
  }

  if (motif === 'event-arcs') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-36 text-[#F5F3EF]/8 transition-all duration-500 group-hover:-translate-y-1 motion-reduce:group-hover:translate-y-0 group-hover:text-[#C52D2D]/22"
      >
        <path
          d="M 28 132 A 96 96 0 0 1 132 28 M 56 132 A 68 68 0 0 1 132 56 M 86 132 A 40 40 0 0 1 132 86"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 160"
      className="pointer-events-none absolute -right-3 -bottom-4 h-36 w-36 text-[#F5F3EF]/8 transition-all duration-500 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0 group-hover:text-[#C52D2D]/22"
    >
      <path
        d="M 16 106 Q 48 64 80 96 T 144 74"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M 16 126 Q 48 84 80 116 T 144 94"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CardIcon({ motif }: { motif: AchievementMotif }) {
  if (motif === 'hackathon-grid') return <Code2 className="h-4 w-4" />;
  if (motif === 'ai-nodes') return <Cpu className="h-4 w-4" />;
  if (motif === 'event-arcs') return <Users className="h-4 w-4" />;
  return <Activity className="h-4 w-4" />;
}

/**
 * Achievements & Activities section (`05 — BEYOND THE CODE`).
 * Dark Charcoal studio canvas with Deep Black editorial cards, Soft White
 * typography, and restrained Racing Red markers.
 */
export function AchievementsSection({
  onExploreContact,
  onBackToTop,
}: AchievementsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = runAchievementsReveal({ root: sectionRef.current });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="activities"
      aria-labelledby="activities-heading"
      className="relative z-30 w-full overflow-hidden border-t border-[#111111] bg-[#1B1B1B] text-[#F5F3EF]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28 lg:pt-32 pb-20 sm:pb-28">
        {/* Section Heading */}
        <header
          data-ach-header
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
        >
          <div className="lg:col-span-7">
            <p
              data-ach-kicker
              className="mb-4 text-xs sm:text-sm font-semibold tracking-wide text-[#C52D2D]"
            >
              05 — BEYOND THE CODE
            </p>

            <h2
              id="activities-heading"
              className="font-display text-[clamp(2.75rem,6.6vw,5.8rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#F5F3EF] [text-wrap:balance]"
            >
              <span className="block overflow-hidden pb-1">
                <span data-ach-headline-line className="block">
                  MORE THAN
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  data-ach-headline-line
                  className="block text-[#D8D0C2]"
                >
                  JUST CODE<span className="text-[#C52D2D]">.</span>
                </span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p
              data-ach-intro
              className="max-w-lg text-sm sm:text-base lg:text-lg font-medium leading-relaxed text-[#D8D0C2]/80"
            >
              Building experiences beyond development through collaboration,
              creativity, competition and campus involvement.
            </p>
          </div>
        </header>

        {/* Balanced 2x2 Card Grid on Desktop, Single Column on Mobile */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8 items-stretch">
          {ACHIEVEMENTS.map((item) => (
            <div key={item.id} data-ach-card className="h-full">
              <article
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border p-7 sm:p-9 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.6)] transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-[#C52D2D]/50 ${item.surfaceClass}`}
              >
                {/* Subtle geometric corner motif */}
                <CardMotifGraphic motif={item.motif} />

                <div className="relative z-10">
                  {/* Numbered Marker & Highlighted Category Label */}
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F5F3EF]/10">
                    <div className="flex items-center gap-3">
                      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C52D2D]/50 bg-[#1B1B1B] font-display text-sm font-extrabold tabular-nums text-[#C52D2D] transition-colors duration-300 group-hover:border-[#C52D2D] group-hover:text-[#F5F3EF]">
                        <span
                          aria-hidden="true"
                          className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#C52D2D]"
                        />
                        {item.number}
                      </span>
                      <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#D8D0C2]/85">
                        {item.category}
                      </span>
                    </div>

                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#F5F3EF]/14 bg-[#1B1B1B] text-[#D8D0C2] transition-colors duration-300 group-hover:border-[#C52D2D]/60 group-hover:text-[#C52D2D]">
                      <CardIcon motif={item.motif} />
                    </span>
                  </div>

                {/* Card Title & Readable Description */}
                <h3 className="mt-6 font-display text-2xl sm:text-[1.75rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F5F3EF] [text-wrap:balance]">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#D8D0C2]/80">
                  {item.description}
                </p>
              </div>

              {/* Subtle Interactive Accent Footer */}
              <div className="relative z-10 mt-8 pt-4 border-t border-[#F5F3EF]/10 flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#777777] tabular-nums">
                  Activity · {item.number}
                </span>
                <span className="h-[1.5px] w-12 bg-[#F5F3EF]/25 transition-all duration-300 group-hover:w-16 group-hover:bg-[#C52D2D]" />
              </div>
              </article>
            </div>
          ))}
        </div>

        {/* Closing Contact Continuation Strip */}
        <div
          data-ach-transition
          className="mt-16 sm:mt-24 pt-10 border-t border-[#F5F3EF]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#C52D2D]">
              06. Next Chapter · Connect
            </p>
            <p className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#F5F3EF]">
              Want to collaborate, build, or say hello?
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (onExploreContact) {
                  onExploreContact();
                } else {
                  scrollToTarget('contact');
                }
              }}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-sm bg-[#C52D2D] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F5F3EF] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-[#111111] hover:ring-1 hover:ring-[#C52D2D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C52D2D]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4 text-[#F5F3EF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (onBackToTop) {
                  onBackToTop();
                } else {
                  scrollToTarget(0);
                }
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#F5F3EF]/20 bg-[#111111] px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#F5F3EF] transition-colors hover:border-[#C52D2D] hover:text-[#C52D2D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F3EF]"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
