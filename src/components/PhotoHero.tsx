import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Container from './ui/Container';
import { staggerContainer } from '../lib/motion';
import playersPhoto from '../assets/hero-players.webp';

interface PhotoHeroProps {
  children: ReactNode;
  /** Less photo on phones and less padding from xl up, for pages with more copy. */
  compact?: boolean;
}

/**
 * From xl up the photo sits to the right of the copy, anchored so the players
 * never run under it. Below that it goes on top and the title overlaps its fade.
 */
export default function PhotoHero({ children, compact = false }: PhotoHeroProps) {
  return (
    <header className="relative overflow-hidden xl:bg-[#00261a]">
      <img
        src={playersPhoto}
        alt=""
        width={1600}
        height={740}
        fetchPriority="high"
        className={`absolute inset-x-0 top-0 ${compact ? 'h-[clamp(235px,56vw,480px)]' : 'h-[clamp(330px,56vw,480px)]'} w-full object-cover object-[58%_0] [mask-image:linear-gradient(#000_62%,transparent)] xl:inset-x-auto xl:right-[-195px] xl:h-full xl:w-auto xl:max-w-none xl:[mask-image:linear-gradient(90deg,transparent,#000_26%)]`}
      />
      <div className="absolute inset-x-0 bottom-0 hidden h-[90px] bg-gradient-to-b from-transparent to-app-bg xl:block" />

      <Container className={`relative pb-14 ${compact ? 'pt-[clamp(150px,44vw,390px)] xl:pb-10 xl:pt-8' : 'pt-[clamp(262px,46vw,390px)] xl:pb-16 xl:pt-12'} xl:flex xl:min-h-[610px] xl:items-center`}>
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start"
        >
          {children}
        </motion.div>
      </Container>
    </header>
  );
}
