/**
 * Mirrors futs-app/src/types/index.ts (BaseTier, TIER_COLOR) — single source
 * of truth so this page can't drift from the shipped rank system the way the
 * old static HTML did (it still showed a retired "Hierro" tier with
 * roman-numeral divisions).
 */
export type BaseTier = 'BRONZE' | 'SILVER' | 'GOLD' | 'EMERALD' | 'DIAMOND' | 'MASTER';

export interface RankTier {
  tier: BaseTier;
  label: string;
  color: string;
  /** MASTER has no divisions — players are shown a global leaderboard position instead. */
  divisions: number;
  /** MMR range, mirrors futs-backend Rank.fromMmr. */
  mmr: string;
}

export const RANKS: RankTier[] = [
  { tier: 'BRONZE', label: 'Bronce', color: '#c2703a', divisions: 4, mmr: '0 a 999' },
  { tier: 'SILVER', label: 'Plata', color: '#6b7fa3', divisions: 4, mmr: '1000 a 1399' },
  { tier: 'GOLD', label: 'Oro', color: '#c9920a', divisions: 4, mmr: '1400 a 1799' },
  { tier: 'EMERALD', label: 'Esmeralda', color: '#10b981', divisions: 4, mmr: '1800 a 2199' },
  { tier: 'DIAMOND', label: 'Diamante', color: '#8b5cf6', divisions: 4, mmr: '2200 a 2599' },
  { tier: 'MASTER', label: 'Maestro', color: '#ef4444', divisions: 0, mmr: '2600 o más' },
];

/** Mirrors futs-app TIER_GRADIENT — same diagonal light→dark pair used to fill a rank's PlayerCard face. */
export const TIER_GRADIENT: Record<BaseTier, [string, string]> = {
  BRONZE: ['#c2703a', '#8b4513'],
  SILVER: ['#6b7fa3', '#374766'],
  GOLD: ['#c9920a', '#8a6106'],
  EMERALD: ['#10b981', '#065f46'],
  DIAMOND: ['#8b5cf6', '#5b21b6'],
  MASTER: ['#ef4444', '#7f1d1d'],
};

/** Mirrors futs-app RankEmblem's RANK_COLORS: star gradient (light to dark) and outline. */
export const EMBLEM_COLORS: Record<BaseTier, { light: string; dark: string; border: string }> = {
  BRONZE: { light: '#f0b07a', dark: '#8c5a33', border: '#6b3f22' },
  SILVER: { light: '#ffffff', dark: '#9aa2ab', border: '#6b7880' },
  GOLD: { light: '#fff59d', dark: '#c9971f', border: '#8c6200' },
  EMERALD: { light: '#a7f3d0', dark: '#0f9d63', border: '#076640' },
  DIAMOND: { light: '#e0f7ff', dark: '#3aa5d9', border: '#1a6fa0' },
  MASTER: { light: '#fca5a5', dark: '#b91c1c', border: '#7f0e0e' },
};
