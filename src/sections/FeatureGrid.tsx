import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import FloatingMark from '../components/FloatingMark';
import { staggerContainer, useRevealVariants, viewportOnce } from '../lib/motion';
import { FEATURES } from '../data/features';

export default function FeatureGrid() {
  const fadeUp = useRevealVariants();

  return (
    <section className="relative overflow-hidden border-t border-app-border py-20 sm:py-28">
      <FloatingMark size={160} color="#00FE81" opacity={0.12} className="bottom-[6%] right-[10%]" drift={-220} />
      <FloatingMark size={90} color="#00FE81" opacity={0.12} className="left-[4%] top-[8%]" drift={180} />
      <Container>
        <SectionHeading title="Todo lo que necesitás para competir" accentWord="competir" />
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className="rounded-2xl border border-app-border bg-app-surface p-6 transition-[border-color,box-shadow] duration-200 hover:border-app-accent/40 hover:shadow-[0_8px_30px_-4px_rgba(0,254,129,0.18)]"
            >
              <h3 className="text-[15px] font-bold text-app-text">{feature.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-app-secondary">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
