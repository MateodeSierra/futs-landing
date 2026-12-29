import Container from '../components/ui/Container';
import PlayerCard from '../components/PlayerCard';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { FEATURES } from '../data/features';

export default function FeatureGrid() {
  return (
    <section className="py-[72px] lg:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-[clamp(40px,7vw,96px)]">
        <Reveal className="mx-auto w-full max-w-[310px] lg:max-w-[380px]">
          <PlayerCard className="w-full drop-shadow-[0_30px_50px_rgba(0,0,0,0.55)]" />
        </Reveal>
        <div>
          <SectionHeading>Todo lo que necesitás para competir</SectionHeading>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <Reveal key={feature.title}>
                <h3 className="mb-1.5 font-display text-[26px] font-bold leading-[1.1] text-app-text">{feature.title}</h3>
                <p className="leading-relaxed text-app-body">{feature.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
