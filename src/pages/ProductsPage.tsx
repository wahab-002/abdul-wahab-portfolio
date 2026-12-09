import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products, profile } from '../data/portfolio';
import Navbar from '../components/Navbar';
import { EASE, Magnetic, Particles } from '../components/fx';
import { PosterBackdrop, SeriesMark } from '../components/Poster';
import WhatsAppIcon from '../components/WhatsAppIcon';

export default function ProductsPage() {
  return (
    <div className="min-h-[100svh] bg-ink text-bone">
      <Navbar />
      <main className="relative pb-24 pt-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_0%,rgba(229,19,43,0.16),transparent_70%)]" />
        <Particles count={28} className="opacity-60" />

        <div className="gutter relative">
          <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
            <span className="h-px w-8 bg-crimson-2" /> Catalog
          </p>
          <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-[0.85] text-bone">PRODUCTS</h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist">
            Tools I am packaging for sale. Every item is marked Coming soon until launch — enquire on WhatsApp to join the waitlist.
          </p>
        </div>

        <div className="gutter relative mt-14 grid gap-6 md:grid-cols-3">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.1 + i * 0.08 }}
              className="relative flex min-h-[380px] flex-col overflow-hidden rounded-2xl ring-1 ring-white/10"
            >
              <PosterBackdrop palette={p.palette} />
              <div className="relative z-10 flex h-full flex-col p-6 sm:p-7">
                <span className="w-fit rounded border border-amber-200/40 bg-black/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-amber-100">
                  Coming soon
                </span>
                <h2 className="mt-6 font-display text-4xl tracking-wide text-bone sm:text-5xl">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-bone/80">{p.logline}</p>
                <div className="mt-auto pt-10">
                  <Magnetic className="w-full">
                    <a
                      href={`${profile.whatsapp}?text=${encodeURIComponent(`Hi Abdul — notify me when ${p.title} launches`)}`}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="play"
                      className="flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-bone px-5 text-sm font-bold text-ink transition hover:bg-white"
                    >
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      Enquire on WhatsApp
                    </a>
                  </Magnetic>
                </div>
              </div>
            </motion.article>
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
            © {new Date().getFullYear()} {profile.displayName}. Products launching soon.
          </p>
        </footer>
      </main>
    </div>
  );
}
