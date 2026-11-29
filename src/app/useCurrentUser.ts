import { useQuery } from '@tanstack/react-query';
import { api } from '../mock/api';
import type { User } from '../contract/types';

/** Tolerant current-user hook: the shell must render even when the API is incomplete. */
export function useCurrentUser(): { user: User | null; loading: boolean } {
  const q = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => api.auth.me(),
    retry: false,
    staleTime: 30_000,
  });
  return { user: q.data ?? null, loading: q.isLoading };
}
