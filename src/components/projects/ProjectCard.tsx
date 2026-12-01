import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '@/src/data/projects';
import { ProjectVisualMotif } from './ProjectVisualMotif';

export interface ProjectCardProps {
  project: ProjectItem;
  onSelectProject: (slug: string) => void;
}

/**
 * Uniform editorial project card giving every project equal visual weight,
 * Soft White architectural surface, clean hairline borders, and restrained
 * Racing Red accents while preserving full descriptions and tech stacks.
 */
export function ProjectCard({ project, onSelectProject }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div data-project-card="true" className="h-full">
      <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#111111]/14 bg-[#E4DED2] text-[#111111] shadow-[0_22px_50px_-22px_rgba(17,17,17,0.24)] transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-[#111111]/32 hover:bg-[#F5F3EF]/75 hover:shadow-[0_28px_56px_-22px_rgba(17,17,17,0.3)]">
        {/* Consistent 16:10 Visual Project Preview */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111]">
          <div
            data-project-image-reveal
            className="h-full w-full overflow-hidden"
          >
            <div
              data-project-image-parallax
              className="h-[108%] -mt-[4%] w-full will-change-transform"
            >
              {!imageFailed ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                />
              ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#1B1B1B] p-8 text-center">
                <span className="font-display text-4xl font-extrabold text-[#C52D2D]">
                  {project.number}
                </span>
                <span className="mt-2 font-display text-lg font-bold text-[#F5F3EF]">
                  {project.title}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Subtle gradient framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-[#111111]/25 transition-opacity duration-500 group-hover:opacity-80"
        />

        {/* Subtle geometric visual overlay */}
        <ProjectVisualMotif motif={project.motif} />

        {/* Top project number & discipline */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-6">
          <span className="font-display text-lg sm:text-xl font-extrabold tabular-nums tracking-tight text-[#F5F3EF]">
            {project.number}
          </span>
          <span className="text-xs font-semibold tracking-wide text-[#D8D0C2]">
            {project.discipline}
          </span>
        </div>
      </div>

      {/* Consistent Card Body & Footer */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#55514A]">
            <span className="text-[#C52D2D] tabular-nums">{project.number}</span>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            <span>{project.discipline}</span>
          </p>

          <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
            {project.title}
          </h3>

          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#1B1B1B]/85">
            {project.description}
          </p>
        </div>

        {/* Complete Technology Stack + Action Footer kept evenly anchored at bottom */}
        <div className="mt-6 pt-5 border-t border-[#111111]/12 flex flex-col gap-5">
          <div className="space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#55514A]">
              Tech Stack
            </p>
            <ul
              aria-label={`${project.title} complete technology stack`}
              className="flex flex-wrap items-center gap-2 max-w-full"
            >
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  data-project-chip
                  className="inline-flex items-center rounded-sm border border-[#111111]/14 bg-[#D8D0C2]/75 px-2.5 py-1 text-xs font-semibold tracking-tight text-[#111111] transition-colors duration-200 group-hover:border-[#111111]/25"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <a
              href={`#/projects/${project.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectProject(project.slug);
              }}
              className="group/btn inline-flex items-center gap-2 rounded-sm bg-[#111111] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F5F3EF] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-[#C52D2D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-4 w-4 text-[#C52D2D] transition-all duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 motion-reduce:group-hover/btn:translate-x-0 motion-reduce:group-hover/btn:translate-y-0 group-hover/btn:text-[#F5F3EF]" />
            </a>

            <span className="text-xs font-medium text-[#55514A] tabular-nums">
              Case Study · {project.number}
            </span>
          </div>
          </div>
        </div>
      </article>
    </div>
  );
}
