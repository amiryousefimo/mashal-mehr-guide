/** Seeded timestamps are relative to "today" so the demo never looks stale. */
export const DAY = 86_400_000;

export function iso(offsetDays: number, hour = 9, minute = 0): string {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  return new Date(d.getTime() + offsetDays * DAY).toISOString();
}

export function fixed(y: number, m: number, d: number): string {
  return new Date(Date.UTC(y, m - 1, d, 8, 0, 0)).toISOString();
}

export function uid(prefix: string, n: number): string {
  return `${prefix}-${String(n).padStart(3, '0')}`;
}

/** Deterministic pseudo random so charts look organic but stable. */
export function series(len: number, base: number, spread: number, seed = 7): number[] {
  const out: number[] = [];
  let x = seed;
  for (let i = 0; i < len; i += 1) {
    x = (x * 1103515245 + 12345) % 2147483648;
    const noise = (x / 2147483648 - 0.5) * 2 * spread;
    const trend = (i / Math.max(1, len - 1)) * spread * 1.4;
    out.push(Math.max(1, Math.round(base + trend + noise)));
  }
  return out;
}
