import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/src/data/projects';
import { runProjectsReveal } from '@/src/animations/gsapProjectsReveal';
import { scrollToTarget } from '@/src/animations/useSmoothScroll';
import { ProjectCard } from './ProjectCard';

export interface ProjectSectionProps {
  onSelectProject: (slug: string) => void;
  onExploreContact?: () => void;
}

/**
 * Selected Projects gallery section for the MONIESH® portfolio.
 * Displays all four projects on a Warm Ivory editorial canvas in a balanced
 * 2x2 desktop grid with equal visual weight and restrained Racing Red accents.
 */
export function ProjectSection({
  onSelectProject,
  onExploreContact,
}: ProjectSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = runProjectsReveal({ root: sectionRef.current });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-30 w-full overflow-hidden bg-[#D8D0C2] text-[#111111]"
    >
      <div className="relative">
        <div
          data-projects-rule
          aria-hidden="true"
          className="h-px w-full origin-left bg-[#111111]/16"
        />
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28 lg:pt-32 pb-20 sm:pb-28">
          {/* Section Introduction */}
          <header
            data-projects-header
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
          >
            <div className="lg:col-span-8">
              <p
                data-projects-kicker
                className="mb-4 text-xs sm:text-sm font-semibold tracking-wide text-[#C52D2D]"
              >
                02 — SELECTED WORK
              </p>

              <h2
                id="projects-heading"
                className="font-display text-[clamp(2.8rem,7vw,6.2rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#111111] [text-wrap:balance]"
              >
                <span className="block overflow-hidden pb-1">
                  <span data-projects-headline-line className="block">
                    THINGS
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span
                    data-projects-headline-line
                    className="block text-[#111111]"
                  >
                    I&apos;VE BUILT<span className="text-[#C52D2D]">.</span>
                  </span>
                </span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p
                data-projects-intro
                className="max-w-md text-sm sm:text-base lg:text-lg font-medium leading-relaxed text-[#1B1B1B]/85"
              >
                A collection of experiments, engineering projects and ideas
                brought to life through code.
              </p>
            </div>
          </header>

          {/* Balanced 2x2 Project Grid on Desktop, Single Column on Mobile */}
          <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>

          {/* Bottom Editorial Chapter Transition Strip */}
          <div
            data-projects-transition
            className="mt-16 sm:mt-24 pt-10 border-t border-[#111111]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#C52D2D]">
                03. Next Chapter · Continuing Forward
              </p>
              <p className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#111111]">
                Interested in collaborating or discussing these builds?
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
              <span>Connect &amp; Contact</span>
              <ArrowUpRight className="h-4 w-4 text-[#C52D2D] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 group-hover:text-[#F5F3EF]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
