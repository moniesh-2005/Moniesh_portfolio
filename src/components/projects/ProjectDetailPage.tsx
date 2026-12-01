import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { PROJECTS, ProjectItem } from '@/src/data/projects';
import { ProjectVisualMotif } from './ProjectVisualMotif';

export interface ProjectDetailPageProps {
  project: ProjectItem;
  onSelectProject: (slug: string) => void;
  onBackToProjects: () => void;
}

/**
 * Dedicated editorial project case study view for each portfolio project.
 * Deep Black & Dark Charcoal studio aesthetic with Warm Ivory typography and
 * selective Racing Red accents.
 */
export function ProjectDetailPage({
  project,
  onSelectProject,
  onBackToProjects,
}: ProjectDetailPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  useEffect(() => {
    setImageFailed(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBackToProjects();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBackToProjects]);

  useEffect(() => {
    if (!rootRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;
      gsap.from('[data-detail-reveal]', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen w-full bg-[#111111] text-[#F5F3EF] selection:bg-[#C52D2D] selection:text-[#F5F3EF]"
    >
      {/* Subtle architectural dark charcoal falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(58% 44% at 82% 8%, rgba(216, 208, 194, 0.05) 0%, transparent 72%)',
        }}
      />

      {/* Sticky Editorial Return & Switcher Bar */}
      <header className="sticky top-0 z-30 border-b border-[#F5F3EF]/12 bg-[#111111]/95">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10 py-4">
          <button
            type="button"
            onClick={onBackToProjects}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-[#F5F3EF]/18 bg-[#1B1B1B] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F5F3EF] transition-colors hover:border-[#C52D2D] hover:text-[#C52D2D] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:group-hover:translate-x-0" />
            <span>Back to Selected Projects</span>
          </button>

          <div className="hidden md:flex items-center gap-3 text-xs font-semibold tracking-wide text-[#F5F3EF]">
            <span>
              MONIESH<span className="text-[#C52D2D]">®</span>
            </span>
            <span aria-hidden="true" className="text-[#777777]">
              /
            </span>
            <span className="tabular-nums text-[#D8D0C2]/80">
              Case Study {project.number} of 0{PROJECTS.length}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.slug)}
              aria-label={`Previous project: ${prevProject.title}`}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#F5F3EF]/16 bg-[#1B1B1B] text-[#F5F3EF] transition-colors hover:border-[#C52D2D] hover:bg-[#C52D2D] hover:text-[#F5F3EF]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject.slug)}
              aria-label={`Next project: ${nextProject.title}`}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#F5F3EF]/16 bg-[#1B1B1B] text-[#F5F3EF] transition-colors hover:border-[#C52D2D] hover:bg-[#C52D2D] hover:text-[#F5F3EF]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Case Study Content */}
      <main className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 pb-20 sm:pb-28">
        {/* Header Metadata & Oversized Title */}
        <div data-detail-reveal className="max-w-4xl">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold tracking-wide text-[#D8D0C2]/80">
            <span className="tabular-nums text-[#C52D2D]">{project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.discipline}</span>
            <span aria-hidden="true">·</span>
            <span>Architecture &amp; Case Study</span>
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,5.4vw,4.8rem)] font-extrabold leading-[0.94] tracking-[-0.035em] text-[#F5F3EF] [text-wrap:balance]">
            {project.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-xl font-medium leading-relaxed text-[#D8D0C2]/85">
            {project.description}
          </p>

          <ul
            aria-label="Technologies used"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-sm border border-[#F5F3EF]/15 bg-[#1B1B1B] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#D8D0C2]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Hero Visual Frame */}
        <div
          data-detail-reveal
          className="group relative mt-10 sm:mt-14 overflow-hidden rounded-xl border border-[#F5F3EF]/14 bg-[#1B1B1B] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8)]"
        >
          <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden">
            {!imageFailed ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#1B1B1B] p-10 text-center">
                <span className="font-display text-5xl font-extrabold text-[#C52D2D]">
                  {project.number}
                </span>
                <span className="mt-3 font-display text-xl font-bold text-[#F5F3EF]">
                  {project.title}
                </span>
              </div>
            )}
            <ProjectVisualMotif motif={project.motif} />
          </div>
        </div>

        {/* Editorial Problem / Solution / Overview Split */}
        <div
          data-detail-reveal
          className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#C52D2D]">
              Project Overview
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F3EF] [text-wrap:balance]">
              {project.caseStudy.overview}
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="rounded-xl border border-[#F5F3EF]/12 bg-[#1B1B1B] p-6">
              <p className="text-xs font-semibold tracking-wide text-[#C52D2D]">
                Problem Context
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D8D0C2]/82">
                {project.caseStudy.problemContext}
              </p>
            </div>

            <div className="rounded-xl border border-[#F5F3EF]/12 bg-[#1B1B1B] p-6">
              <p className="text-xs font-semibold tracking-wide text-[#C52D2D]">
                Technical Approach
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D8D0C2]/82">
                {project.caseStudy.solutionApproach}
              </p>
            </div>
          </div>
        </div>

        {/* Architecture Breakdown */}
        <section
          data-detail-reveal
          aria-labelledby="architecture-heading"
          className="mt-16 sm:mt-24 pt-14 border-t border-[#F5F3EF]/12"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#C52D2D]">
                System Design
              </p>
              <h2
                id="architecture-heading"
                className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F5F3EF]"
              >
                Core Architecture &amp; Pipeline
              </h2>
            </div>
            <Layers className="h-6 w-6 text-[#C52D2D]" />
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.caseStudy.architecture.map((stage) => (
              <article
                key={stage.index}
                className="rounded-xl border border-[#F5F3EF]/12 bg-[#1B1B1B] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-display text-sm font-bold tabular-nums text-[#C52D2D]">
                    {stage.index}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F5F3EF]">
                    {stage.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#D8D0C2]/78">
                  {stage.summary}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-[#F5F3EF]/12 bg-[#1B1B1B] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-[#C52D2D]">
              Engineering Priorities
            </p>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm font-medium text-[#D8D0C2]/88">
              {project.caseStudy.engineeringFocus.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-display text-xs font-bold tabular-nums text-[#C52D2D] mt-1">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next Project Transition Card */}
        <section
          data-detail-reveal
          aria-label="Next Project"
          className="mt-16 sm:mt-24 rounded-xl border border-[#F5F3EF]/15 bg-[#D8D0C2] p-7 sm:p-11 text-[#111111] shadow-[0_28px_64px_-22px_rgba(0,0,0,0.65)]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#C52D2D]">
                Next Project · {nextProject.number}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-[0.96] tracking-tight text-[#111111] [text-wrap:balance]">
                {nextProject.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm sm:text-base font-medium text-[#1B1B1B]/85">
                {nextProject.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onSelectProject(nextProject.slug)}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-sm bg-[#111111] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F5F3EF] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-[#C52D2D] whitespace-nowrap"
              >
                <span>Open Next Project</span>
                <ArrowRight className="h-4 w-4 text-[#C52D2D] transition-all duration-200 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0 group-hover:text-[#F5F3EF]" />
              </button>

              <button
                type="button"
                onClick={onBackToProjects}
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#111111]/25 bg-[#E4DED2] px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#111111] transition-colors hover:border-[#C52D2D] hover:text-[#C52D2D] whitespace-nowrap"
              >
                <span>All Projects</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
