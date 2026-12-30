import { motion } from 'framer-motion';
import PhotoHero from '../components/PhotoHero';
import StoreButtons from '../components/StoreButtons';
import { useRevealVariants } from '../lib/motion';

export default function Hero() {
  const fadeUp = useRevealVariants();

  return (
    <PhotoHero>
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
    </PhotoHero>
  );
}
