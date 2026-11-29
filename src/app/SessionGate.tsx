import { useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Flame } from 'lucide-react';
import { CONFIG } from '../contract/config';
import { Skeleton } from '../design/ui';
import { api } from '../mock/api';

/**
 * Deep links must work without a manual login. When no session exists we sign
 * the visitor in with the primary demo account; an existing session is kept.
 */
export function SessionGate({ children }: { children: ReactNode }) {
  const qc = useQueryClient();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    void (async () => {
      try {
        const session = await api.auth.session();
        if (!session) {
          const demo = CONFIG.DEMO_ACCOUNTS[0];
          await api.auth.login(demo.username, demo.password);
        }
      } catch {
        /* stay on the guest shell rather than blocking the app */
      }
      await qc.invalidateQueries();
      if (alive) setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, [qc]);

  if (!ready) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-16" aria-busy>
        <div className="mb-8 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-oil-gradient text-oil-black">
            <Flame className="size-6" />
          </span>
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
        <Skeleton className="mt-4 h-56 w-full" />
      </div>
    );
  }

  return <>{children}</>;
}
