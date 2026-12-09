import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Navigate, Route, Routes } from 'react-router-dom';
import { homeOrder, type Project, type SectionId } from './data/portfolio';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import CustomCursor from './components/CustomCursor';
import OpeningSequence from './components/OpeningSequence';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Scene from './components/Scene';
import Services from './components/Services';
import Originals from './components/Originals';
import ProductsTeaser from './components/ProductsTeaser';
import About from './components/About';
import Process from './components/Process';
import FinalCTA from './components/FinalCTA';
import ProductsPage from './pages/ProductsPage';
import ProjectsPage from './pages/ProjectsPage';
import { EASE } from './components/fx';

const ProjectModal = lazy(() => import('./components/ProjectModal'));

type Stage = 'opening' | 'home';

const INTRO_KEY = 'abdul-series-intro-seen';

function readIntroSeen(): boolean {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_KEY, '1');
  } catch {
    /* ignore */
  }
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <div className="grain" aria-hidden />
      <CustomCursor />
      <Routes>
        <Route path="/" element={<HomeSeries />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SmoothScrollProvider>
  );
}

function HomeSeries() {
  const [stage, setStage] = useState<Stage>(() => (readIntroSeen() ? 'home' : 'opening'));
  const [project, setProject] = useState<Project | null>(null);
  const { lock, unlock } = useSmoothScroll();

  useEffect(() => {
    if (stage === 'home') return;
    lock();
    return unlock;
  }, [stage, lock, unlock]);

  const finishIntro = useCallback(() => {
    markIntroSeen();
    setStage('home');
  }, []);

  const closeProject = useCallback(() => setProject(null), []);

  const sections: Record<SectionId, ReactNode> = {
    services: <Services />,
    originals: <Originals onOpen={setProject} />,
    products: <ProductsTeaser />,
    about: <About />,
    process: <Process />,
  };

  return (
    <LayoutGroup>
      <AnimatePresence>{stage === 'opening' && <OpeningSequence key="opening" onDone={finishIntro} />}</AnimatePresence>

      {stage === 'home' && (
        <motion.div initial={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1, ease: EASE }}>
          <Navbar />
          <main>
            <Hero />
            {homeOrder.map((id) => (
              <Scene key={id} id={id} className={id === 'originals' ? '!py-0 sm:!py-0' : ''}>
                {sections[id]}
              </Scene>
            ))}
            <FinalCTA
              onReplay={() => {
                window.scrollTo(0, 0);
                setStage('opening');
              }}
            />
          </main>
        </motion.div>
      )}

      <Suspense fallback={null}>
        <AnimatePresence>{project && <ProjectModal key="project" project={project} onClose={closeProject} onSwitch={setProject} />}</AnimatePresence>
      </Suspense>
    </LayoutGroup>
  );
}
