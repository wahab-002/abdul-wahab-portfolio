import { motion } from 'framer-motion';
import { processSteps } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

export default function Process() {
  return (
    <>
      <SectionHeading kicker="Working together" title="How I Work" />
      <ol className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <motion.li
            key={step.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.07 }}
            className="rounded-2xl border border-white/10 bg-ink-2/80 p-6"
          >
            <p className="font-display text-4xl text-crimson-2">{step.n}</p>
            <h3 className="mt-3 text-lg font-semibold text-bone">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{step.detail}</p>
          </motion.li>
        ))}
      </ol>
    </>
  );
}
