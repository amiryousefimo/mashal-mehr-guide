import type { Level } from '../contract/types';

export interface LevelState {
  current: Level;
  next?: Level;
  pct: number;
}

export function levelOf(points: number, levels: Level[]): LevelState {
  const sorted = [...levels].sort((a, b) => a.min - b.min);
  const current = [...sorted].reverse().find((l) => points >= l.min) ?? sorted[0];
  const next = sorted.find((l) => l.min > points);
  const pct = next
    ? Math.min(100, Math.round(((points - current.min) / (next.min - current.min)) * 100))
    : 100;
  return { current, next, pct };
}
