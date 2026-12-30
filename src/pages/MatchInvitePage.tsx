import type { ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../sections/Navbar';
import Footer from '../sections/Footer';
import MatchFacts from '../components/MatchFacts';
import PhotoHero from '../components/PhotoHero';
import StoreButtons from '../components/StoreButtons';
import Button from '../components/ui/Button';
import { useRevealVariants } from '../lib/motion';
import { isMatchId, openInAppHref } from '../lib/matchLink';
import { detectPlatform } from '../lib/platform';
import { useSharedMatch, type SharedMatchState } from '../lib/sharedMatch';
import NotFoundPage from './NotFoundPage';

/** First line in white, second in green. */
const TITLES: Record<SharedMatchState['phase'], [string, string]> = {
  loading: ['Te invitaron', 'a un partido'],
  unknown: ['Te invitaron', 'a un partido'],
  open: ['Te invitaron', 'a un partido'],
  full: ['Te invitaron', 'a un partido'],
  started: ['Este partido', 'ya empezó'],
  played: ['Este partido', 'ya se jugó'],
  cancelled: ['Este partido', 'se canceló'],
  gone: ['Este partido', 'ya no está'],
};

/** Where a shared match link lands when the app didn't open it. */
export default function MatchInvitePage() {
  const { id } = useParams();
  return isMatchId(id) ? <MatchInvite id={id} /> : <NotFoundPage />;
}

function MatchInvite({ id }: { id: string }) {
  const fadeUp = useRevealVariants();
  const state = useSharedMatch(id);
  const { phase, match } = state;

  const platform = detectPlatform();
  const isPhone = platform !== 'desktop';
  const isInvite = phase === 'loading' || phase === 'unknown' || phase === 'open' || phase === 'full';
  // The app has nothing to show for a cancelled or deleted match.
  const canOpen = isPhone && phase !== 'cancelled' && phase !== 'gone';
  const [titleStart, titleEnd] = TITLES[phase];

  let intro: ReactNode = null;
  if (!isInvite) intro = 'Encontrá otros partidos en la app de FULLBO.';
  else if (!isPhone) intro = 'Para anotarte, abrí este link en tu celular. Si no tenés la app, descargala antes.';
  else if (phase === 'unknown') intro = 'Mirá los detalles y anotate desde la app.';

  return (
    <div className="flex min-h-screen flex-col bg-app-bg">
      <Navbar />
      <main className="flex-1">
        <PhotoHero compact>
          <motion.h1
            variants={fadeUp}
            className="font-display text-[clamp(48px,15vw,96px)] font-extrabold uppercase italic leading-[0.88] text-app-text xl:text-[64px]"
          >
            {titleStart} <span className="block text-app-accent">{titleEnd}</span>
          </motion.h1>
          <motion.div variants={fadeUp} className="mt-5 flex w-full flex-col gap-4 sm:w-[420px] xl:w-[380px]">
            {phase === 'loading' && (
              <div role="status" aria-label="Cargando el partido" className="h-[166px] w-full animate-pulse rounded-2xl bg-app-surface" />
            )}
            {match && <MatchFacts state={state} match={match} />}
            {intro && <p className="text-lg leading-relaxed text-[#e4e4e0]">{intro}</p>}
            {canOpen && <Button href={openInAppHref(id, platform)}>Ver el partido en la app</Button>}
            {isInvite && isPhone && (
              <p className="text-[15px] leading-relaxed text-app-body">
                <strong className="font-semibold text-app-text">¿No tenés la app?</strong> Descargala y después volvé a
                abrir este link.
              </p>
            )}
            <StoreButtons
              platform={platform}
              variant={canOpen ? 'surface' : 'primary'}
              className="sm:flex-col"
            />
          </motion.div>
        </PhotoHero>
      </main>
      <Footer />
    </div>
  );
}
