import { lazy, Suspense, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import { profile, projects, type Project } from '../data/portfolio';
import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';
import { Magnetic, Particles } from '../components/fx';
import { SeriesMark } from '../components/Poster';
import WhatsAppIcon from '../components/WhatsAppIcon';

const ProjectModal = lazy(() => import('../components/ProjectModal'));

export default function ProjectsPage() {
  const [project, setProject] = useState<Project | null>(null);
  const closeProject = useCallback(() => setProject(null), []);

  return (
    <LayoutGroup>
      <div className="min-h-[100svh] bg-ink text-bone">
        <Navbar />
        <main className="relative pb-24 pt-28">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_0%,rgba(229,19,43,0.16),transparent_70%)]" />
          <Particles count={28} className="opacity-60" />

          <div className="gutter relative">
            <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
              <span className="h-px w-8 bg-crimson-2" /> {projects.length} Titles
            </p>
            <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-[0.85] text-bone">ALL PROJECTS</h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist">
              Client storefronts, AI assistants, and my own product — open a title for the full story and live link.
            </p>
          </div>

          <div className="gutter relative mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} layout="grid" onOpen={() => setProject(p)} />
            ))}
          </div>

          <div className="gutter relative mt-16 flex flex-wrap items-center gap-4">
            <Link to="/" className="text-sm font-semibold tracking-[0.16em] text-mist transition hover:text-bone">
              ← BACK HOME
            </Link>
            <Magnetic>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                data-cursor="play"
                className="flex min-h-11 items-center gap-2 rounded-md bg-bone px-5 text-sm font-bold text-ink transition hover:bg-white"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                WhatsApp
              </a>
            </Magnetic>
          </div>

          <footer className="gutter relative mt-24 border-t border-white/10 pt-8 text-center">
            <div className="mb-2 text-base">
              <SeriesMark />
            </div>
            <p className="text-[11px] text-smoke">
              © {new Date().getFullYear()} {profile.displayName}. Selected client and personal work.
            </p>
          </footer>
        </main>
      </div>

      <Suspense fallback={null}>
        <AnimatePresence>{project && <ProjectModal key="project" project={project} onClose={closeProject} onSwitch={setProject} />}</AnimatePresence>
      </Suspense>
    </LayoutGroup>
  );
}
