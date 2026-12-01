import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TECH_CATEGORIES } from '@/src/data/techStack';
import { runTechReveal } from '@/src/animations/gsapTechReveal';
import { scrollToTarget } from '@/src/animations/useSmoothScroll';
import { TechIcon } from './TechIcon';

export interface TechStackSectionProps {
  onExploreContact?: () => void;
}

/**
 * Editorial Tech Stack showcase section for the MONIESH® portfolio.
 * Set on Warm Ivory with Soft White architectural containers, Deep Black ink,
 * and selective Racing Red accents.
 */
export function TechStackSection({ onExploreContact }: TechStackSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredTech, setHoveredTech] = useState<{
    categoryId: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = runTechReveal({ root: sectionRef.current });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="relative z-30 w-full overflow-hidden bg-[#D8D0C2] text-[#111111]"
    >
      <div className="border-t border-[#111111]/14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28 lg:pt-32 pb-20 sm:pb-28">
          {/* Section Heading */}
          <header
            data-tech-header
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
          >
            <div className="lg:col-span-7">
              <p
                data-tech-kicker
                className="mb-4 text-xs sm:text-sm font-semibold tracking-wide text-[#C52D2D]"
              >
                04 — TECH STACK
              </p>

              <h2
                id="tech-stack-heading"
                className="font-display text-[clamp(2.75rem,6.6vw,5.8rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#111111] [text-wrap:balance]"
              >
                <span className="block overflow-hidden pb-1">
                  <span data-tech-headline-line className="block">
                    TOOLS I
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span
                    data-tech-headline-line
                    className="block text-[#111111]"
                  >
                    BUILD WITH<span className="text-[#C52D2D]">.</span>
                  </span>
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p
                data-tech-intro
                className="max-w-lg text-sm sm:text-base lg:text-lg font-medium leading-relaxed text-[#1B1B1B]/85"
              >
                From writing code to building intelligent applications, these
                are the technologies I use to turn ideas into working solutions.
              </p>
            </div>
          </header>

          {/* Balanced 5-Category Editorial Grid */}
          <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {TECH_CATEGORIES.map((category) => {
              const activeInCategory =
                hoveredTech?.categoryId === category.id ? hoveredTech.name : null;

              return (
                <div
                  key={category.id}
                  data-tech-category
                  className={category.gridSpanClass}
                >
                  <article
                    className={`group relative flex h-full flex-col justify-between rounded-xl border p-6 sm:p-8 text-[#111111] shadow-[0_22px_50px_-22px_rgba(17,17,17,0.22)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-[#111111]/28 ${category.surfaceBgClass}`}
                  >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#111111]/12">
                      <div>
                        <span className="block font-display text-xs sm:text-sm font-extrabold tabular-nums tracking-wide text-[#C52D2D]">
                          {category.number}
                        </span>
                        <h3 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold leading-tight tracking-[-0.02em] text-[#111111] [text-wrap:balance]">
                          {category.title}
                        </h3>
                      </div>

                      <span className="text-xs font-semibold tabular-nums text-[#55514A] shrink-0 pt-0.5">
                        {String(category.items.length).padStart(2, '0')} items
                      </span>
                    </div>

                    <p className="mt-3.5 min-h-[2.5rem] text-xs sm:text-sm leading-relaxed text-[#1B1B1B]/78 transition-colors duration-200">
                      {activeInCategory ? (
                        <span className="font-semibold text-[#C52D2D]">
                          Selected: {activeInCategory}
                        </span>
                      ) : (
                        category.subtitle
                      )}
                    </p>
                  </div>

                  {/* Interactive Technology Tiles */}
                  <ul
                    aria-label={category.title}
                    className={`mt-6 ${category.itemsLayoutClass}`}
                  >
                    {category.items.map((tech) => (
                      <li key={tech.id} data-tech-chip>
                        <div
                          tabIndex={0}
                          onMouseEnter={() => {
                            if (window.matchMedia('(hover: hover)').matches) {
                              setHoveredTech({
                                categoryId: category.id,
                                name: tech.name,
                              });
                            }
                          }}
                          onMouseLeave={() => {
                            if (window.matchMedia('(hover: hover)').matches) {
                              setHoveredTech(null);
                            }
                          }}
                          onClick={() => {
                            setHoveredTech((prev) =>
                              prev?.categoryId === category.id &&
                              prev?.name === tech.name
                                ? null
                                : { categoryId: category.id, name: tech.name },
                            );
                          }}
                          onFocus={() =>
                            setHoveredTech({
                              categoryId: category.id,
                              name: tech.name,
                            })
                          }
                          onBlur={() => setHoveredTech(null)}
                          className="group/tech flex items-center gap-3 rounded-md border border-[#111111]/12 bg-[#D8D0C2]/75 px-3.5 py-3 transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-[#C52D2D]/60 hover:bg-[#F5F3EF]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                        >
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-[#111111] text-[#F5F3EF] transition-colors duration-200 group-hover/tech:bg-[#C52D2D] group-hover/tech:text-[#F5F3EF]">
                            <TechIcon id={tech.id} className="h-4 w-4" />
                          </span>

                          <span className="text-xs sm:text-sm font-semibold leading-snug tracking-tight text-[#111111] transition-colors duration-200 group-hover/tech:text-[#C52D2D]">
                            {tech.name}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  </article>
                </div>
              );
            })}
          </div>

          {/* Closing Continuation Strip */}
          <div
            data-tech-transition
            className="mt-16 sm:mt-24 pt-10 border-t border-[#111111]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#C52D2D]">
                05. Next Chapter · Contact
              </p>
              <p className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#111111]">
                Have an engineering idea or collaboration in mind?
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onExploreContact) {
                  onExploreContact();
                } else {
                  scrollToTarget('contact');
                }
              }}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-sm bg-[#111111] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F5F3EF] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-[#C52D2D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4 text-[#C52D2D] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 group-hover:text-[#F5F3EF]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
