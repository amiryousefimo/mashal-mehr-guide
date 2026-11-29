import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn';

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('card-surface p-4 sm:p-5', className)} {...rest} />;
}

export interface StatCardProps {
  title: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  tone?: 'default' | 'warn' | 'ok' | 'err';
  className?: string;
}

const tones = {
  default: 'text-ink',
  warn: 'text-warn',
  ok: 'text-ok',
  err: 'text-err',
};

export function StatCard({ title, value, hint, icon, tone = 'default', className }: StatCardProps) {
  return (
    <Card className={cn('flex items-start justify-between gap-3', className)}>
      <div className="min-w-0">
        <p className="text-xs text-muted">{title}</p>
        <p className={cn('mt-2 text-xl font-bold tracking-tight', tones[tone])}>{value}</p>
        {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
      </div>
      {icon ? (
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-oil-cream text-oil-amber">
          {icon}
        </span>
      ) : null}
    </Card>
  );
}

export function SectionTitle({
  children,
  action,
  className,
}: {
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mb-3 flex items-center justify-between gap-3', className)}>
      <h2 className="text-base font-bold">{children}</h2>
      {action}
    </div>
  );
}

export function PageHeader({
  title,
  desc,
  action,
  className,
}: {
  title: ReactNode;
  desc?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn('mb-5 flex flex-wrap items-end justify-between gap-3', className)}>
      <div>
        <h1 className="text-xl font-black sm:text-2xl">{title}</h1>
        {desc ? <p className="mt-1 text-sm text-muted">{desc}</p> : null}
      </div>
      {action}
    </header>
  );
}
