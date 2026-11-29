import { cn } from '../lib/cn';
import type { ReactNode } from 'react';

const TOKENS: Record<string, string> = {
  sunrise: 'from-[#ffd166] via-[#f2a900] to-[#e2673b]',
  sea: 'from-[#8ecae6] via-[#219ebc] to-[#023047]',
  forest: 'from-[#a7c957] via-[#588157] to-[#344e41]',
  mountain: 'from-[#d9d9d9] via-[#8d99ae] to-[#2b2d42]',
  desert: 'from-[#f4d35e] via-[#d4a373] to-[#9c6644]',
  night: 'from-[#2b2d42] via-[#3d405b] to-[#111111]',
  city: 'from-[#adb5bd] via-[#6c757d] to-[#212529]',
  sport: 'from-[#90e0ef] via-[#00b4d8] to-[#03045e]',
  hall: 'from-[#f6bd60] via-[#f28482] to-[#84a59d]',
  gift: 'from-[#ffc72c] via-[#f2a900] to-[#8a5a00]',
  memory: 'from-[#e0c3a0] via-[#9c6644] to-[#3f2a1d]',
};

export function Gradient({
  token,
  className,
  children,
}: {
  token: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-gradient-to-br',
        TOKENS[token] ?? TOKENS.gift,
        className,
      )}
    >
      {children}
    </div>
  );
}
