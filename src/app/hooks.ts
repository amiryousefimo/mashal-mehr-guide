import { useMutation, useQuery, useQueryClient, type UseQueryResult } from '@tanstack/react-query';
import { toast } from 'sonner';

export function useApi<T>(
  key: readonly unknown[],
  fn: () => Promise<T>,
  opts?: { enabled?: boolean },
): UseQueryResult<T, Error> {
  return useQuery({ queryKey: key, queryFn: fn, enabled: opts?.enabled ?? true });
}

export interface MutOptions<TResult> {
  invalidate?: readonly (readonly unknown[])[];
  success?: string | ((result: TResult) => string);
  onDone?: (result: TResult) => void;
}

export function useMut<TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => Promise<TResult>,
  opts: MutOptions<TResult> = {},
) {
  const qc = useQueryClient();
  const mutation = useMutation<TResult, Error, TArgs>({
    mutationFn: (args: TArgs) => fn(...args),
    onSuccess: async (result) => {
      const message =
        typeof opts.success === 'function' ? opts.success(result) : opts.success;
      if (message) toast.success(message);
      if (opts.invalidate?.length) {
        await Promise.all(opts.invalidate.map((key) => qc.invalidateQueries({ queryKey: key })));
      }
      await qc.invalidateQueries({ queryKey: ['auth'] });
      opts.onDone?.(result);
    },
    onError: (error: Error) => {
      toast.error(error.message || 'خطایی رخ داد.');
    },
  });

  return {
    ...mutation,
    mutate: (...args: TArgs) => mutation.mutate(args),
    mutateAsync: (...args: TArgs) => mutation.mutateAsync(args),
  };
}
