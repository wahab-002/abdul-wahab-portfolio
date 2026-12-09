import { motion } from 'framer-motion';
import { profile, services } from '../data/portfolio';
import { EASE, Magnetic, SectionHeading, Tilt } from './fx';
import { PosterBackdrop } from './Poster';
import WhatsAppIcon from './WhatsAppIcon';

export default function Services() {
  return (
    <>
      <SectionHeading kicker="What I offer" title="Services" />
      <p className="gutter -mt-6 mb-10 max-w-2xl text-[15px] leading-relaxed text-mist">
        Three focused packages for clients who need AI, web, or Forex automation — enquire on WhatsApp for a quote.
      </p>
      <div className="gutter grid gap-5 md:grid-cols-3">
        {services.map((s, i) => (
          <motion.article
            key={s.id}
            initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
          >
            <Tilt max={5} className="h-full rounded-2xl">
              <div className="relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl ring-1 ring-white/10">
                <PosterBackdrop palette={s.palette} className="!absolute inset-0" />
                <div className="relative z-10 flex h-full flex-col p-6 sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-bone/70">Package 0{i + 1}</p>
                  <h3 className="mt-3 font-display text-4xl tracking-wide text-bone sm:text-5xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone/80">{s.logline}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex gap-2 text-sm text-mist">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: s.palette.accent }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Magnetic className="w-full">
                      <a
                        href={`${profile.whatsapp}?text=${encodeURIComponent(`Hi Abdul — I'm interested in ${s.title}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="play"
                        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-bone px-5 text-sm font-bold text-ink transition hover:bg-white"
                      >
                        <WhatsAppIcon className="h-5 w-5 shrink-0" />
                        {s.ctaLabel}
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.article>
        ))}
      </div>
    </>
  );
}
