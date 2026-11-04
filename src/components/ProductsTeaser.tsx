import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/portfolio';
import { EASE, Magnetic, SectionHeading } from './fx';
import { PosterBackdrop } from './Poster';

export default function ProductsTeaser() {
  return (
    <>
      <SectionHeading kicker="Shop" title="Products" />
      <p className="gutter -mt-6 mb-10 max-w-2xl text-[15px] leading-relaxed text-mist">
        Ready-made tools for traders and operators. Everything below is in production — browse the catalog for details.
      </p>
      <div className="gutter grid gap-4 sm:grid-cols-3">
        {products.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
            className="relative overflow-hidden rounded-2xl ring-1 ring-white/10"
          >
            <PosterBackdrop palette={p.palette} />
            <div className="relative z-10 flex min-h-[180px] flex-col justify-between p-5">
              <span className="w-fit rounded border border-white/25 bg-black/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-bone">
                Coming soon
              </span>
              <div>
                <h3 className="font-display text-3xl tracking-wide text-bone">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-mist">{p.logline}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="gutter mt-8">
        <Magnetic>
          <Link
            to="/products"
            data-cursor="link"
            className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/25 px-6 text-sm font-bold tracking-[0.14em] text-bone transition hover:border-crimson-2 hover:text-crimson-2"
          >
            BROWSE PRODUCTS <span aria-hidden>→</span>
          </Link>
        </Magnetic>
      </div>
    </>
  );
}
