import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import StoreButtons from '../components/StoreButtons';
import { staggerContainer, useRevealVariants } from '../lib/motion';
import playersPhoto from '../assets/hero-players.webp';

/**
 * From xl up the photo sits to the right of the copy, anchored so the players
 * never run under it. Below that it goes on top and the title overlaps its fade.
 */
export default function Hero() {
  const fadeUp = useRevealVariants();

  return (
    <header className="relative overflow-hidden xl:bg-[#00261a]">
      <img
        src={playersPhoto}
        alt=""
        width={1600}
        height={740}
        fetchPriority="high"
        className="absolute inset-x-0 top-0 h-[clamp(330px,56vw,480px)] w-full object-cover object-[58%_0] [mask-image:linear-gradient(#000_62%,transparent)] xl:inset-x-auto xl:right-[-195px] xl:h-full xl:w-auto xl:max-w-none xl:[mask-image:linear-gradient(90deg,transparent,#000_26%)]"
      />
      <div className="absolute inset-x-0 bottom-0 hidden h-[90px] bg-gradient-to-b from-transparent to-app-bg xl:block" />

      <Container className="relative pb-14 pt-[clamp(262px,46vw,390px)] xl:flex xl:min-h-[610px] xl:items-center xl:pb-16 xl:pt-12">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start"
        >
          <motion.h1
            variants={fadeUp}
            className="font-display text-[clamp(68px,21vw,120px)] font-extrabold uppercase italic leading-[0.86] text-app-text xl:text-[clamp(72px,8.2vw,120px)]"
          >
            Fútbol <span className="block text-app-accent">rankeado</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mb-6 mt-5 max-w-[440px] text-lg leading-relaxed text-[#e4e4e0] sm:text-xl sm:leading-relaxed xl:mb-8 xl:max-w-[400px] min-[1440px]:max-w-[440px]"
          >
            Jugá fútbol como nunca antes lo jugaste: competí por tu posición en el ranking, ganá premios y demostrá tu
            nivel.
          </motion.p>
          <motion.div variants={fadeUp} className="w-full sm:w-auto">
            <StoreButtons className="xl:max-[1439px]:flex-col" />
            <p className="mt-4 text-center text-[15px] text-app-body sm:text-left">Disponible en Uruguay</p>
          </motion.div>
        </motion.div>
      </Container>
    </header>
  );
}
