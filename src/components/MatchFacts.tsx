import {
  matchDate,
  matchRankRange,
  matchTime,
  matchWeekday,
  type SharedMatch,
  type SharedMatchState,
} from '../lib/sharedMatch';

function spotsLabel({ phase, match }: SharedMatchState): string | null {
  if (phase === 'full') return 'Completo';
  if (phase !== 'open') return null;
  const left = match.maxPlayers - match.registeredCount;
  if (left <= 0) return 'Completo';
  return left === 1 ? 'Queda 1 lugar' : `Quedan ${left} lugares`;
}

export default function MatchFacts({ state, match }: { state: SharedMatchState; match: SharedMatch }) {
  const spots = spotsLabel(state);

  return (
    <section
      aria-label="Datos del partido"
      className="flex w-full flex-col gap-3 rounded-2xl bg-app-surface p-4 font-display font-bold text-app-text"
    >
      <h2 className="break-words text-[28px] font-extrabold uppercase italic leading-none">{match.venue}</h2>
      <dl className="grid grid-cols-3 divide-x divide-white/15 rounded-[10px] border border-white/15">
        {[
          [matchWeekday(match), matchDate(match)],
          ['Hora', matchTime(match)],
          ['Fichas', match.coinCostPerPlayer],
        ].map(([label, value]) => (
          <div key={label} className="whitespace-nowrap px-3 py-2 text-[21px] uppercase leading-tight">
            <dt className="text-[13px] text-app-secondary">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[19px] leading-tight">
        <span>{matchRankRange(match)}</span>
        {spots && <span className="text-app-accent">{spots}</span>}
      </p>
    </section>
  );
}
