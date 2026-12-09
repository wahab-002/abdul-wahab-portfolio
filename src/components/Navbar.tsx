import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { homeOrder, profile, sectionMeta, type SectionId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { SeriesMark } from './Poster';
import { EASE } from './fx';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [active, setActive] = useState<string>('top');
  const { scrollTo } = useSmoothScroll();
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === '/';
  const onProducts = location.pathname === '/products';
  const onProjects = location.pathname === '/projects';
  const order: SectionId[] = homeOrder;

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(onHome && y > 400 && y > prev && !mobileNav);
  });

  useEffect(() => {
    if (!onHome) {
      setActive(onProducts ? 'products' : onProjects ? 'originals' : 'top');
      return;
    }
    const ids = ['top', ...order];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [order, onHome, onProducts, onProjects]);

  const goSection = (id: string) => {
    setMobileNav(false);
    if (!onHome) {
      navigate('/');
      window.setTimeout(() => scrollTo(`#${id}`, { offset: id === 'top' ? 0 : -64 }), 80);
      return;
    }
    scrollTo(`#${id}`, { offset: id === 'top' ? 0 : -64 });
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[60]"
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div
        className={`gutter flex h-16 items-center justify-between gap-6 transition-[background,backdrop-filter] duration-500 md:h-[72px] ${
          solid || mobileNav || !onHome ? 'bg-ink/80 backdrop-blur-xl' : 'bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <div className="flex items-center gap-8 lg:gap-10">
          <button type="button" onClick={() => goSection('top')} className="text-[22px]" aria-label="Back to top">
            <SeriesMark />
          </button>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Sections">
            <NavLink label="Home" active={onHome && active === 'top'} onClick={() => goSection('top')} />
            {order.map((id) =>
              id === 'products' ? (
                <Link
                  key={id}
                  to="/products"
                  className={`relative text-[13px] font-medium transition ${onProducts || (onHome && active === id) ? 'text-bone' : 'text-mist hover:text-bone'}`}
                >
                  {sectionMeta[id].nav}
                  {(onProducts || (onHome && active === id)) && (
                    <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded bg-crimson" />
                  )}
                </Link>
              ) : id === 'originals' ? (
                <Link
                  key={id}
                  to="/projects"
                  className={`relative text-[13px] font-medium transition ${onProjects || (onHome && active === id) ? 'text-bone' : 'text-mist hover:text-bone'}`}
                >
                  {sectionMeta[id].nav}
                  {(onProjects || (onHome && active === id)) && (
                    <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded bg-crimson" />
                  )}
                </Link>
              ) : (
                <NavLink key={id} label={sectionMeta[id].nav} active={onHome && active === id} onClick={() => goSection(id)} />
              ),
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            data-cursor="play"
            className="hidden rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-bone transition hover:border-crimson-2 hover:text-crimson-2 sm:block"
          >
            WHATSAPP
          </a>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={mobileNav ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileNav}
            onClick={() => setMobileNav((v) => !v)}
          >
            <motion.span className="block h-0.5 w-5 bg-bone" animate={{ rotate: mobileNav ? 45 : 0, y: mobileNav ? 4 : 0 }} />
            <motion.span className="block h-0.5 w-5 bg-bone" animate={{ rotate: mobileNav ? -45 : 0, y: mobileNav ? -4 : 0 }} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileNav && (
          <motion.nav
            aria-label="Sections"
            className="gutter border-b border-white/5 bg-ink/95 pb-6 pt-2 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {[
              { id: 'top', label: 'Home', action: () => goSection('top') },
              ...order.map((id) =>
                id === 'products'
                  ? { id, label: sectionMeta[id].nav, action: () => { setMobileNav(false); navigate('/products'); } }
                  : id === 'originals'
                    ? { id, label: sectionMeta[id].nav, action: () => { setMobileNav(false); navigate('/projects'); } }
                    : { id, label: sectionMeta[id].nav, action: () => goSection(id) },
              ),
              { id: 'contact', label: 'WhatsApp', action: () => { setMobileNav(false); window.open(profile.whatsapp, '_blank'); } },
            ].map((l, i) => (
              <motion.button
                key={l.id}
                type="button"
                onClick={l.action}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                className={`block w-full py-3 text-left font-display text-3xl tracking-wide ${
                  (onHome && active === l.id) || (onProducts && l.id === 'products') || (onProjects && l.id === 'originals')
                    ? 'text-crimson-2'
                    : 'text-bone'
                }`}
              >
                {l.label}
              </motion.button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={`relative text-[13px] font-medium transition ${active ? 'text-bone' : 'text-mist hover:text-bone'}`}>
      {label}
      {active && <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded bg-crimson" />}
    </button>
  );
}
