import { useEffect, useState } from 'react';
import { RANKS } from '../data/ranks';

const API_URL = 'https://futs-backend-production.up.railway.app';
const TIMEOUT_MS = 8000;
/** Same margin the backend gives to join a match after kickoff. */
const JOIN_GRACE_MS = 20 * 60_000;

/** Mirrors futs-backend's SharedMatchResponse. */
export interface SharedMatch {
  venue: string;
  /** Uruguay wall-clock time, without a zone. */
  dateTime: string;
  minTier: string | null;
  maxTier: string | null;
  maxPlayers: number;
  registeredCount: number;
  coinCostPerPlayer: number;
  status: 'OPEN' | 'FULL' | 'CONFIRMED' | 'FINISHED' | 'DISPUTED' | 'CANCELLED';
}

/** `unknown`: the match couldn't be read, so the page shows the plain invitation. */
export type SharedMatchState =
  | { phase: 'loading' | 'gone' | 'unknown'; match?: undefined }
  | { phase: 'open' | 'full' | 'started' | 'played' | 'cancelled'; match: SharedMatch };

/** Uruguay is UTC-3 all year. */
const kickoff = (match: SharedMatch) => new Date(`${match.dateTime}-03:00`);

function toState(match: SharedMatch): SharedMatchState {
  const sinceKickoff = Date.now() - kickoff(match).getTime();
  switch (match.status) {
    case 'OPEN':
      // Past the margin it never filled up, and the backend is about to delete it.
      return sinceKickoff > JOIN_GRACE_MS ? { phase: 'gone' } : { phase: 'open', match };
    case 'FULL':
    case 'CONFIRMED':
      return { phase: sinceKickoff > 0 ? 'started' : 'full', match };
    case 'FINISHED':
    case 'DISPUTED':
      return { phase: 'played', match };
    case 'CANCELLED':
      return { phase: 'cancelled', match };
    default:
      return { phase: 'unknown' };
  }
}

async function load(id: string, signal: AbortSignal): Promise<SharedMatchState> {
  const res = await fetch(`${API_URL}/matches/public/${id}`, { signal });
  if (res.status === 404) return { phase: 'gone' };
  if (!res.ok) return { phase: 'unknown' };
  return toState(await res.json());
}

export function useSharedMatch(id: string): SharedMatchState {
  const [state, setState] = useState<SharedMatchState>({ phase: 'loading' });

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
    setState({ phase: 'loading' });
    load(id, controller.signal)
      .catch((): SharedMatchState => ({ phase: 'unknown' }))
      .then((next) => active && setState(next))
      .finally(() => clearTimeout(timeout));
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [id]);

  return state;
}

const format = (match: SharedMatch, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('es-UY', { timeZone: 'America/Montevideo', ...options }).format(kickoff(match));

export const matchWeekday = (match: SharedMatch) => format(match, { weekday: 'long' });
export const matchDate = (match: SharedMatch) => format(match, { day: 'numeric', month: 'short' }).replace('.', '');
export const matchTime = (match: SharedMatch) =>
  format(match, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

function rankLabel(rank: string): string {
  const [tier, division] = rank.split('_');
  const label = RANKS.find((r) => r.tier === tier)?.label ?? tier;
  return division ? `${label} ${division}` : label;
}

/** Same rule as futs-app's formatRankRange. */
export function matchRankRange({ minTier, maxTier }: SharedMatch): string {
  if (!minTier || !maxTier || (minTier === 'BRONZE_1' && maxTier === 'MASTER')) return 'Todas las ligas';
  return minTier === maxTier ? rankLabel(minTier) : `${rankLabel(minTier)} a ${rankLabel(maxTier)}`;
}
