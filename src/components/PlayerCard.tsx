import { TIER_GRADIENT } from '../data/ranks';
import { MARK_PATH } from '../lib/brandMark';
import { RankStar } from './RankEmblem';
import playerPhoto from '../assets/card-player.webp';
import flagUy from '../assets/flag-uy.svg';

// Shield silhouette ported verbatim from futs-app/src/components/PlayerCard.constants.ts
// (CARD_PATH, viewBox 0 0 267.3 427.3).
const CARD_PATH =
  'M265.3 53.9a33.3 33.3 0 0 1-17.8-5.5 32 32 0 0 1-13.7-22.9c-0.2-1.1-0.4-2.3-0.4-3.4' +
  ' 0-1.3-1-1.5-1.8-1.9a163 163 0 0 0-31-11.6A257.3 257.3 0 0 0 133.7 0a254.9 254.9 0 0 0-67.1' +
  ' 8.7 170 170 0 0 0-31 11.6c-0.8 0.4-1.8 0.6-1.8 1.9 0 1.1-0.2 2.3-0.4 3.4a32.4 32.4 0 0 1-13.7' +
  ' 22.9A33.8 33.8 0 0 1 2 53.9c-1.5 0.1-2.1 0.4-2 2v293.9c0 3.3 0 6.6 0.4 9.9a22 22 0 0 0 7.9' +
  ' 14.4c3.8 3.2 8.3 5.3 13 6.8 12.4 3.9 24.8 7.5 37.2 11.5a388.7 388.7 0 0 1 50 19.4' +
  ' 88.7 88.7 0 0 1 25 15.5c7.2-7 16.1-11.3 25-15.5a427 427 0 0 1 50-19.4l37.2-11.5c4.7-1.5' +
  ' 9.1-3.5 13-6.8 4.5-3.8 7.2-8.5 7.9-14.4 0.4-3.3 0.4-3.3 0.4-9.9V231.6V60.5v-4.6c0.4-1.6-0.3-1.9-1.7-2z';

const LOGO_BRACKETS =
  'M105.89,25.14h68.27l-80.12,188.56h318.4l-25.78,60.61H0L105.89,25.14Z M500.58,249.16h-68.27l80.12-188.56H195.15L220.92,0h385.55l-105.89,249.16Z';

const [TIER_LIGHT, TIER_DARK] = TIER_GRADIENT.DIAMOND;

const STATS = [
  { label: 'PJ', value: '24' },
  { label: 'V', value: '18' },
  { label: 'D', value: '4' },
  { label: 'V%', value: '75' },
  { label: 'E', value: '2' },
  { label: 'MVP', value: '9' },
];

/**
 * Sample Diamante 3 card. Every measure comes from futs-app's PlayerCard.tsx,
 * expressed in its own viewBox units, so the two read as the same card. If the
 * app's card changes, update this one.
 */
export default function PlayerCard({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-8 -56 283.3 492"
      className={className}
      role="img"
      aria-label="Ejemplo de carta de jugador: Nico, rango Diamante 3"
    >
      <defs>
        <clipPath id="card-clip">
          <path d={CARD_PATH} />
        </clipPath>
        <linearGradient id="card-base" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#141414" />
          <stop offset="1" stopColor="#1e1e1e" />
        </linearGradient>
        <linearGradient id="card-tier" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={TIER_DARK} />
          <stop offset="1" stopColor={TIER_LIGHT} />
        </linearGradient>
        <linearGradient id="card-shine">
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {/* Dividers are solid in the middle and fade toward both ends. */}
        {(['h', 'v'] as const).map((dir) => (
          <linearGradient key={dir} id={`card-line-${dir}`} x1="0" y1="0" x2={dir === 'h' ? 1 : 0} y2={dir === 'v' ? 1 : 0}>
            <stop stopColor={TIER_LIGHT} stopOpacity="0" />
            <stop offset="0.25" stopColor={TIER_LIGHT} />
            <stop offset="0.75" stopColor={TIER_LIGHT} />
            <stop offset="1" stopColor={TIER_LIGHT} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>

      <g clipPath="url(#card-clip)">
        <image href={playerPhoto} width="267.3" height="230.8" preserveAspectRatio="xMidYMid slice" />

        <rect y="230.7" width="267.3" height="196.6" fill="url(#card-base)" />
        {/* 0.75 = third of four divisions */}
        <rect y="230.7" width="267.3" height="196.6" fill="url(#card-tier)" opacity="0.75" />
        <rect y="230.7" width="267.3" height="3" fill={TIER_LIGHT} opacity="0.53" />

        <rect x="16" y="65.7" width="41" height="29.2" fill="#000" opacity="0.8" />
        <rect x="17" y="66.7" width="39" height="27.2" fill={TIER_LIGHT} />
        <svg x="17.8" y="67.5" width="37.4" height="25.6" viewBox="0 0 38 26">
          <image href={flagUy} y="-1.25" width="38" height="28.5" />
        </svg>

        <g fill="#fff" textAnchor="middle" className="font-display font-extrabold">
          <text x="133.8" y="265" fontSize="28" className="italic">
            NICO
          </text>
          {STATS.map((stat, i) => {
            const x = 51.2 + 82.4 * (i % 3);
            const secondRow = i > 2;
            return (
              <g key={stat.label}>
                <text x={x} y={secondRow ? 327.4 : 288.6} fontSize="9" letterSpacing="0.68" fillOpacity="0.6">
                  {stat.label}
                </text>
                <text x={x} y={secondRow ? 347 : 307.3} fontSize="16" letterSpacing="-0.25">
                  {stat.value}
                </text>
              </g>
            );
          })}
        </g>

        {[273.3, 314.7, 354.4].map((y, i) => (
          <rect key={y} x="10" y={y} width="247.3" height="0.6" fill="url(#card-line-h)" opacity={i === 1 ? 0.27 : 0.44} />
        ))}
        {[92.4, 174.8].map((x) => (
          <rect key={x} x={x} y="273.4" width="0.6" height="81.2" fill="url(#card-line-v)" opacity="0.27" />
        ))}

        <svg x="109.6" y="363.5" width="48.1" height="21.8" viewBox="0 0 606.47 274.3" fill="#fff" opacity="0.7">
          <path d={LOGO_BRACKETS} />
          <path d={MARK_PATH} />
        </svg>

        <g transform="rotate(-25 133 213)">
          <rect className="card-shine" x="-150" y="-200" width="100" height="900" fill="url(#card-shine)" />
        </g>

        <g fill="none">
          <path d={CARD_PATH} stroke="#000" strokeOpacity="0.8" strokeWidth="10" />
          <path d={CARD_PATH} stroke={TIER_LIGHT} strokeOpacity="0.95" strokeWidth="5" />
          <path d={CARD_PATH} stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />
        </g>
      </g>

      <RankStar tier="DIAMOND" x={133.65} y={1} scale={0.185} />
      <RankStar tier="DIAMOND" x={176.65} y={5} scale={0.088} />
      <RankStar tier="DIAMOND" x={90.65} y={5} scale={0.088} />
    </svg>
  );
}
