import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useRevealVariants, viewportOnce } from '../../lib/motion';

/** Fades its content up the first time it scrolls into view. */
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const fadeUp = useRevealVariants();

  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className={className}>
      {children}
    </motion.div>
  );
}
