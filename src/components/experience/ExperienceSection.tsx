import { useEffect, useRef } from 'react';
import { ArrowUp, ArrowUpRight, Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '@/src/data/experience';
import { runExperienceReveal } from '@/src/animations/gsapExperienceReveal';
import { scrollToTarget } from '@/src/animations/useSmoothScroll';

export interface ExperienceSectionProps {
  onExploreContact?: () => void;
  onBackToTop?: () => void;
}

/**
 * Experience & Internships timeline section for the MONIESH® portfolio.
 * Dark Charcoal studio canvas with Racing Red timeline markers,
 * Soft White typography, and verified internship entries preserved intact.
 */
export function ExperienceSection({
  onExploreContact,
  onBackToTop,
}: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = runExperienceReveal({ root: sectionRef.current });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-30 w-full overflow-hidden border-t border-[#111111] bg-[#1B1B1B] text-[#F5F3EF]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28 lg:pt-32 pb-20 sm:pb-28">
        {/* Section Introduction */}
        <header
          data-exp-header
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
        >
          <div className="lg:col-span-7">
            <p
              data-exp-kicker
              className="mb-4 text-xs sm:text-sm font-semibold tracking-wide text-[#C52D2D]"
            >
              03 — EXPERIENCE
            </p>

            <h2
              id="experience-heading"
              className="font-display text-[clamp(2.8rem,6.8vw,5.9rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#F5F3EF] [text-wrap:balance]"
            >
              <span className="block overflow-hidden pb-1">
                <span data-exp-headline-line className="block">
                  WHERE
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  data-exp-headline-line
                  className="block text-[#D8D0C2]"
                >
                  I&apos;VE GROWN<span className="text-[#C52D2D]">.</span>
                </span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p
              data-exp-intro
              className="max-w-lg text-sm sm:text-base lg:text-lg font-medium leading-relaxed text-[#D8D0C2]/80"
            >
              Learning by building, exploring technologies, and working on
              practical software development and data management challenges.
            </p>
          </div>
        </header>

        {/* Vertical Timeline + Experience Cards */}
        <div data-exp-timeline className="relative mt-14 sm:mt-20">
          {/* Vertical timeline spine track + scrubbed Racing Red progress line */}
          <div
            data-exp-spine
            aria-hidden="true"
            className="pointer-events-none absolute left-5 sm:left-7 top-6 bottom-8 w-px bg-[#F5F3EF]/14 overflow-hidden"
          >
            <div
              data-exp-spine-progress
              className="h-full w-full origin-top bg-gradient-to-b from-[#C52D2D] via-[#C52D2D] to-[#C52D2D]/35 will-change-transform"
            />
          </div>

          <div className="flex flex-col gap-8 sm:gap-10">
            {EXPERIENCES.map((entry) => (
              <div
                key={entry.id}
                data-exp-row
                className="group relative flex items-start gap-5 sm:gap-8 lg:gap-10"
              >
                {/* Numbered Timeline Marker + Small Racing Red Accent + Horizontal Connector */}
                <div className="relative z-10 flex items-center pt-6 sm:pt-8 shrink-0">
                  <div
                    data-exp-marker
                    className="relative flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-md border border-[#C52D2D]/55 bg-[#111111] font-display text-sm sm:text-base font-extrabold tabular-nums text-[#C52D2D] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.65)] transition-colors duration-300 group-hover:border-[#C52D2D] group-hover:text-[#F5F3EF]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#C52D2D]"
                    />
                    {entry.number}
                  </div>
                  <span
                    data-exp-connector
                    aria-hidden="true"
                    className="hidden lg:block h-px w-8 origin-left bg-[#C52D2D]/45 transition-colors duration-300 group-hover:bg-[#C52D2D]"
                  />
                </div>

                {/* Experience Card */}
                <div data-exp-card className="flex-1 min-w-0">
                  <article className="rounded-xl border border-[#F5F3EF]/12 bg-[#111111] p-6 sm:p-8 lg:p-10 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.6)] transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0 group-hover:border-[#C52D2D]/45">
                  {/* Top Row: Company + Role + Duration */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#F5F3EF]/10">
                    <div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#C52D2D]">
                        <Briefcase className="h-3.5 w-3.5 shrink-0" />
                        <span>{entry.role}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F5F3EF]">
                        {entry.company}
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start text-xs sm:text-sm font-semibold tabular-nums text-[#D8D0C2]/85 whitespace-nowrap shrink-0 md:pt-1">
                      <Calendar className="h-3.5 w-3.5 text-[#C52D2D]" />
                      <span>{entry.duration}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-5 max-w-3xl text-sm sm:text-base lg:text-[1.05rem] leading-relaxed text-[#D8D0C2]/82">
                    {entry.description}
                  </p>

                  {/* Technology Chips (only when technologies exist) or Focus Label */}
                  {(entry.technologies && entry.technologies.length > 0) ||
                  entry.focusNote ? (
                    <div className="mt-6 pt-5 border-t border-[#F5F3EF]/10 flex flex-wrap items-center justify-between gap-4">
                      {entry.technologies && entry.technologies.length > 0 ? (
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#777777]">
                            Technologies
                          </span>
                          <ul
                            aria-label={`${entry.company} technologies`}
                            className="flex flex-wrap items-center gap-2"
                          >
                            {entry.technologies.map((tech) => (
                              <li
                                key={tech}
                                data-exp-chip
                                className="rounded-sm border border-[#F5F3EF]/14 bg-[#1B1B1B] px-3 py-1 text-xs font-semibold tracking-tight text-[#D8D0C2] transition-colors duration-200 group-hover:border-[#F5F3EF]/28"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <p className="text-xs sm:text-sm font-medium text-[#D8D0C2]/80">
                          {entry.focusNote}
                        </p>
                      )}

                      <span className="text-xs font-semibold tabular-nums text-[#777777]">
                        Internship · {entry.number}
                      </span>
                    </div>
                  ) : null}
                  </article>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Seamless Transition Band Leading Toward Contact */}
        <div
          data-exp-transition
          className="mt-16 sm:mt-24 rounded-xl border border-[#F5F3EF]/15 bg-[#D8D0C2] p-7 sm:p-10 lg:p-12 text-[#111111] shadow-[0_24px_56px_-22px_rgba(0,0,0,0.6)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#C52D2D]">
                04. Next Chapter · Open to Opportunities
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
                Let&apos;s build something meaningful together.
              </h3>
              <p className="mt-3 max-w-xl text-sm sm:text-base font-medium leading-relaxed text-[#1B1B1B]/85">
                Always excited to discuss full-stack engineering, AI-powered
                applications, and internship or collaborative project ideas.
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
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-sm bg-[#111111] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F5F3EF] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-[#C52D2D] whitespace-nowrap"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4 text-[#C52D2D] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 group-hover:text-[#F5F3EF]" />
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
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#111111]/25 bg-[#E4DED2] px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#111111] transition-colors hover:border-[#C52D2D] hover:text-[#C52D2D] whitespace-nowrap"
              >
                <ArrowUp className="h-4 w-4" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
