import type { ReactNode } from 'react';
import Reveal from './Reveal';

export default function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <h2 className="font-display text-[40px] font-extrabold uppercase italic leading-[0.95] text-app-text sm:text-[clamp(44px,5.2vw,68px)]">
        {children}
      </h2>
    </Reveal>
  );
}
