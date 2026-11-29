import type { ReactNode } from 'react';
import { Skeleton } from './States';

export function Async({
  loading,
  error,
  rows = 3,
  children,
}: {
  loading: boolean;
  error?: Error | null;
  rows?: number;
  children: ReactNode;
}) {
  if (loading) {
    return (
      <div className="space-y-3" aria-busy>
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <div className="rounded-2xl border border-err/30 bg-err/5 p-4 text-sm text-err">
        {error.message || 'خطا در دریافت داده.'}
      </div>
    );
  }
  return <>{children}</>;
}
