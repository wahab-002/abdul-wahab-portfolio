import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { projects, type Project } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, Magnetic } from './fx';
import { ProjectArt } from './Poster';

const block = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
};

export default function ProjectModal({ project, onClose, onSwitch }: { project: Project; onClose: () => void; onSwitch: (p: Project) => void }) {
  useScrollLock(true);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const more = projects.filter((p) => p.id !== project.id);

  return (
    <motion.div className="fixed inset-0 z-[140]" role="dialog" aria-modal="true" aria-labelledby={`title-${project.id}-modal`}>
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <div ref={scroller} data-lenis-prevent className="absolute inset-0 overflow-y-auto overscroll-contain" onClick={onClose}>
        <motion.div
          className="relative mx-auto min-h-full max-w-5xl bg-ink-2 shadow-2xl sm:my-10 sm:min-h-0 sm:rounded-2xl"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 30, transition: { duration: 0.3 } }}
        >
          <div className="relative h-[52vh] min-h-[340px] overflow-hidden sm:rounded-t-2xl">
            <motion.div layoutId={`art-${project.id}`} className="absolute inset-0" transition={{ duration: 0.7, ease: EASE }}>
              <ProjectArt project={project} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/30 to-transparent" />
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              data-cursor="close"
              aria-label="Close project"
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-lg text-bone backdrop-blur transition hover:bg-black"
            >
              ✕
            </button>
            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-10">
              <motion.p className="mb-2 flex items-center gap-2 text-[11px] font-bold tracking-[0.34em] text-bone/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <span className="font-display text-xl tracking-normal text-crimson-2">A</span> ORIGINAL
              </motion.p>
              <motion.h2
                id={`title-${project.id}-modal`}
                layoutId={`title-${project.id}`}
                className="font-display text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.86] tracking-wide text-bone"
                transition={{ duration: 0.7, ease: EASE }}
              >
                {project.title}
              </motion.h2>
              {project.subtitle && (
                <p className="mt-2 text-base font-semibold tracking-[0.2em] text-crimson-2 sm:text-lg">{project.subtitle}</p>
              )}
            </div>
          </div>

          <motion.div className="px-5 pb-12 sm:px-10" initial="hidden" animate="show" transition={{ staggerChildren: 0.08, delayChildren: 0.25 }}>
            <motion.div variants={block} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mist">
              <span className="font-semibold text-[#46e3a8]">{project.year}</span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span>{project.genre}</span>
            </motion.div>

            <motion.p variants={block} className="mt-4 max-w-3xl text-lg leading-relaxed text-bone sm:text-xl">
              {project.logline}
            </motion.p>

            {(project.liveUrl || project.github) && (
              <motion.div variants={block} className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <Magnetic>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="play"
                      className="flex min-h-12 items-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
                    >
                      ▶ Open Live Demo
                    </a>
                  </Magnetic>
                )}
                {project.github && (
                  <Magnetic>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="link"
                      className="flex min-h-12 items-center gap-2 rounded-md border border-white/25 px-6 text-[15px] font-semibold text-bone transition hover:border-bone hover:bg-white/10"
                    >
                      GitHub ↗
                    </a>
                  </Magnetic>
                )}
              </motion.div>
            )}

            {(project.problem || project.solution) && (
              <motion.section variants={block} className="mt-12 grid gap-4 sm:grid-cols-2">
                {project.problem && (
                  <div className="rounded-2xl border border-white/10 bg-ink/60 p-5 sm:p-6">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Problem</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-bone/85">{project.problem}</p>
                  </div>
                )}
                {project.solution && (
                  <div className="rounded-2xl border border-white/10 bg-ink/60 p-5 sm:p-6">
                    <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Solution</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-bone/85">{project.solution}</p>
                  </div>
                )}
              </motion.section>
            )}

            <motion.section variants={block} className="mt-12">
              <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Result</h3>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-4">
                {project.metrics.map((m, i) => (
                  <motion.div
                    key={m.label}
                    className="bg-ink p-4 sm:p-5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.07, duration: 0.5, ease: EASE }}
                  >
                    <p className="font-display text-4xl leading-none text-bone sm:text-5xl" style={{ color: i === 0 ? project.palette.accent : undefined }}>
                      {m.value}
                    </p>
                    <p className="mt-2 text-xs leading-snug text-mist">{m.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            <div className="mt-12 grid gap-10 lg:grid-cols-[3fr_2fr]">
              <motion.section variants={block}>
                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">What I Built</h3>
                <ul className="space-y-4">
                  {project.build.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-bone/85">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.palette.accent }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.section>
              <div className="space-y-10">
                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Tools</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <span key={t} className="glass rounded-full px-3 py-1.5 text-sm font-medium text-bone">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.section>
                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Key Features</h3>
                  <ul className="space-y-2.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-bone/85">
                        <span className="text-crimson-2">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.section>
              </div>
            </div>

            {project.videos && project.videos.length > 0 && (
              <motion.section variants={block} className="mt-14">
                <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Demonstration Videos</h3>
                <p className="mb-5 text-sm text-mist">Walkthroughs of the live bot — uploading soon.</p>
                <div className="grid gap-4 sm:grid-cols-3">
                  {project.videos.map((v) => (
                    <div
                      key={v.id}
                      className="relative flex aspect-video flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-ink p-4"
                    >
                      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_40%,rgba(179,136,255,0.18),transparent_70%)]" />
                      <span className="relative w-fit rounded border border-white/25 bg-black/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-bone">
                        {v.status === 'coming_soon' ? 'Coming soon' : 'Watch'}
                      </span>
                      <div className="relative">
                        <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-sm text-bone">▶</span>
                        <p className="text-sm font-semibold text-bone">{v.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {more.length > 0 && (
              <motion.section variants={block} className="mt-14 border-t border-white/10 pt-8">
                <h3 className="mb-4 font-sans text-lg font-semibold text-bone">More Work</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {more.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      data-cursor="view"
                      onClick={() => onSwitch(p)}
                      className="group relative aspect-video overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition hover:ring-white/30"
                    >
                      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                        <ProjectArt project={p} />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mist">{p.genre}</p>
                        <p className="font-display text-3xl leading-none tracking-wide text-bone">{p.title}</p>
                        {p.subtitle && <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-crimson-2">{p.subtitle}</p>}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.section>
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
