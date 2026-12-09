import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { ProjectArt } from './Poster';

export default function ProjectCard({
  project,
  index,
  onOpen,
  layout = 'rail',
}: {
  project: Project;
  index: number;
  onOpen: () => void;
  layout?: 'rail' | 'grid';
}) {
  const isGrid = layout === 'grid';
  return (
    <motion.article
      className={isGrid ? 'w-full' : 'w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw] xl:w-[42vw]'}
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: isGrid ? '-10% 0px' : '0px -10% 0px 0px' }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="play"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Play ${project.title}`}
          className={
            isGrid
              ? 'focus-ring relative flex aspect-[3/4] flex-col overflow-hidden rounded-2xl border border-dashed border-white/15 bg-white/[0.02] transition duration-500 group-hover:border-bone/40 group-hover:bg-white/[0.04] group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] sm:aspect-[4/5]'
              : 'focus-ring relative aspect-[4/5] overflow-hidden rounded-2xl border border-dashed border-white/15 ring-1 ring-white/5 transition duration-500 group-hover:border-bone/40 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] sm:aspect-[16/12] lg:aspect-auto lg:h-[66vh]'
          }
        >
          <motion.div layoutId={`art-${project.id}`} className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.07]">
              <ProjectArt project={project} />
            </div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
          </motion.div>

          <div className="absolute left-5 top-5 z-[2] flex items-center gap-2 sm:left-7 sm:top-7">
            <span className="font-display text-xl leading-none text-crimson-2">A</span>
            <span className="text-[10px] font-bold tracking-[0.34em] text-bone/80">ORIGINAL</span>
          </div>
          <span className="absolute right-5 top-5 z-[2] rounded border border-white/30 px-1.5 py-px text-[10px] font-bold text-bone sm:right-7 sm:top-7">
            {project.year}
          </span>

          {/* Hire-me style centered play */}
          <div className="absolute inset-0 z-[2] flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/35 text-2xl text-bone backdrop-blur transition duration-500 group-hover:scale-110 group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
              ▶
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-[2] p-5 text-center sm:p-7 [transform:translateZ(40px)]">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-mist">{project.genre}</p>
            <motion.h3
              layoutId={`title-${project.id}`}
              className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[0.88] tracking-wide text-bone"
            >
              {project.title}
            </motion.h3>
            {project.subtitle && (
              <p className="mt-1.5 text-sm font-semibold tracking-[0.18em] text-crimson-2 sm:text-[15px]">{project.subtitle}</p>
            )}
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-bone/75 sm:text-[15px]">{project.logline}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {project.stack.slice(0, isGrid ? 4 : project.stack.length).map((t) => (
                <span key={t} className="rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-medium text-bone/90 backdrop-blur">
                  {t}
                </span>
              ))}
            </div>
            {(project.liveUrl || project.github) && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    onClick={(e) => e.stopPropagation()}
                    className="flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-black/30 px-4 text-sm font-semibold text-bone backdrop-blur transition hover:border-bone"
                  >
                    Live Demo ↗
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    onClick={(e) => e.stopPropagation()}
                    className="flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-black/30 px-4 text-sm font-semibold text-bone backdrop-blur transition hover:border-bone"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
