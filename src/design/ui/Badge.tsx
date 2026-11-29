import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

type Tone = 'neutral' | 'ok' | 'warn' | 'err' | 'info' | 'oil';

const tones: Record<Tone, string> = {
  neutral: 'bg-black/5 text-ink',
  ok: 'bg-ok/10 text-ok',
  warn: 'bg-warn/15 text-[#8a5a00]',
  err: 'bg-err/10 text-err',
  info: 'bg-info/10 text-info',
  oil: 'bg-oil-yellow/25 text-[#8a5a00]',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Chip({
  active,
  children,
  onClick,
  className,
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'min-h-[40px] shrink-0 rounded-full px-3.5 text-sm transition-colors',
        active ? 'bg-oil-black text-white' : 'bg-white text-ink hairline hover:bg-oil-cream',
        className,
      )}
    >
      {children}
    </button>
  );
}
