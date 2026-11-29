import type { ReactNode } from 'react';
import { cn } from '../lib/cn';

export function EmptyState({
  title,
  desc,
  icon,
  action,
  className,
}: {
  title: string;
  desc?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-black/10 bg-white/60 px-6 py-10 text-center',
        className,
      )}
    >
      {icon ? <span className="text-oil-amber">{icon}</span> : null}
      <p className="font-bold">{title}</p>
      {desc ? <p className="max-w-sm text-sm text-muted">{desc}</p> : null}
      {action}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-xl bg-black/[.07]', className)} />;
}

export function SkeletonCard() {
  return (
    <div className="card-surface space-y-3 p-5">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-7 w-40" />
      <Skeleton className="h-3 w-full" />
    </div>
  );
}
