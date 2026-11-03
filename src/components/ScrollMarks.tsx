import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion';
import { MARK_PATH, MARK_VIEWBOX } from '../lib/brandMark';

interface MarkConfig {
  top: string;
  left: string;
  size: number;
  color: string;
  opacity: number;
  /** Fraction of the hero's own scroll travel this mark moves — >1 overtakes
   * the page scroll (drifts down relative to it), <1 lags behind it (the
   * classic slow-background-layer parallax look). Sign flips direction. */
  speedFactor: number;
}

const MARKS: MarkConfig[] = [
  { top: '8%', left: '5%', size: 170, color: '#00FE81', opacity: 0.16, speedFactor: -1.2 },
  { top: '62%', left: '82%', size: 130, color: '#FFFFFF', opacity: 0.08, speedFactor: 2.2 },
  { top: '32%', left: '90%', size: 90, color: '#00FE81', opacity: 0.14, speedFactor: 1.8 },
  { top: '78%', left: '18%', size: 100, color: '#FFFFFF', opacity: 0.07, speedFactor: -0.9 },
];

// Hero is min-h-screen — scrollYProgress 0→1 spans roughly one viewport height of scrolling.
const HERO_TRAVEL_PX = typeof window !== 'undefined' ? window.innerHeight : 900;

function Mark({ config, scrollYProgress }: { config: MarkConfig; scrollYProgress: MotionValue<number> }) {
  const y = useTransform(scrollYProgress, [0, 1], [0, config.speedFactor * HERO_TRAVEL_PX]);

  return (
    <motion.svg
      style={{ top: config.top, left: config.left, y }}
      className="absolute"
      width={config.size}
      height={config.size}
      viewBox={MARK_VIEWBOX}
      initial={{ opacity: 0 }}
      animate={{ opacity: config.opacity }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <path d={MARK_PATH} fill={config.color} />
    </motion.svg>
  );
}

/** A few brand marks drifting at different speeds as the hero scrolls past. */
export default function ScrollMarks({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });

  if (reduced) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {MARKS.map((config, i) => (
        <Mark key={i} config={config} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  );
}
