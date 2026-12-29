import type { CSSProperties } from 'react';
import Container from '../components/ui/Container';
import RankEmblem from '../components/RankEmblem';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { EMBLEM_COLORS, RANKS } from '../data/ranks';

/** A staircase from lg up; on smaller screens a list with the highest rank first. */
export default function RanksSection() {
  return (
    <section id="rangos" className="bg-app-banner py-[72px] lg:py-28">
      <Container>
        <SectionHeading>Escalá los rangos</SectionHeading>
        <Reveal>
          <p className="mt-4 max-w-[620px] text-[19px] leading-relaxed text-app-body">
            Son 21, de Bronce a Maestro. Tus primeros 5 partidos te ubican cerca de tu nivel real.
          </p>
        </Reveal>
        <ul className="mt-8 flex flex-col-reverse gap-1.5 lg:mt-5 lg:flex-row lg:items-end lg:gap-2.5">
          {RANKS.map((rank, i) => {
            const color = rank.tier === 'SILVER' ? '#c9d0d8' : EMBLEM_COLORS[rank.tier].light;
            return (
              <li key={rank.tier} className="min-w-0 lg:flex-1">
                <Reveal>
                  <div
                    style={{ borderColor: color, '--step': `${128 + i * 34}px` } as CSSProperties}
                    className="flex items-center gap-4 border-l-4 bg-app-surface px-4 py-3 lg:block lg:border-l-0 lg:bg-transparent lg:p-0 lg:text-center"
                  >
                    <RankEmblem tier={rank.tier} className="h-[52px] w-[52px] shrink-0 lg:mx-auto lg:mb-3.5 lg:h-[84px] lg:w-[84px]" />
                    <div
                      style={{ borderColor: color }}
                      className="grid flex-1 grid-cols-[1fr_auto] items-baseline lg:block lg:h-[var(--step)] lg:border-t-4 lg:bg-app-surface lg:px-2 lg:py-[18px]"
                    >
                      <h3 className="font-display text-[28px] font-extrabold leading-[1.1]" style={{ color }}>
                        {rank.label}
                      </h3>
                      <p className="font-display text-xl font-bold leading-relaxed text-app-text">{rank.mmr}</p>
                      <p className="col-span-2 text-sm text-app-body">
                        {rank.divisions ? `${rank.label} 1 a ${rank.divisions}` : 'Posición en el ranking'}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
