import { useId } from 'react';
import { EMBLEM_COLORS, type BaseTier } from '../data/ranks';

// Star and proportions ported from futs-app/src/components/RankEmblem.tsx.
const STAR_PATH =
  'M300.7,359.05c-21.9-52.69-60.82-92.55-114.95-115.41,53.36-21.94,92.53-62.36,115.1-114.9,' +
  '22.33,53.68,61.6,92.06,114.42,114.99-53.48,23.28-92.53,62.13-114.58,115.32Z';

interface StarProps {
  tier: BaseTier;
  x: number;
  y: number;
  scale: number;
}

/** One rank star centered on (x, y), for use inside another svg. */
export function RankStar({ tier, x, y, scale }: StarProps) {
  const id = useId();
  const { light, dark, border } = EMBLEM_COLORS[tier];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-300.7 -243.64)`}>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor={light} />
        <stop offset="1" stopColor={dark} />
      </linearGradient>
      <path d={STAR_PATH} fill={`url(#${id})`} stroke={border} strokeWidth={16} strokeLinejoin="round" />
    </g>
  );
}

export default function RankEmblem({ tier, className }: { tier: BaseTier; className?: string }) {
  return (
    <svg viewBox="-126 -126 252 252" className={className} aria-hidden="true">
      <RankStar tier={tier} x={0} y={0} scale={1} />
    </svg>
  );
}
