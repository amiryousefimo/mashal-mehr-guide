import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../design/lib/cn';
import { useApi } from '../app/hooks';
import { api } from '../mock/api';

export interface TabItem {
  key: string;
  label: string;
  to: string;
}

/** Route-backed pill tabs — each tab is a real URL so the back button works. */
export function Tabs({ items, active }: { items: TabItem[]; active: string }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <Link
          key={item.key}
          to={item.to}
          aria-current={item.key === active ? 'page' : undefined}
          className={cn(
            'inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm transition-colors',
            item.key === active
              ? 'bg-oil-black font-medium text-white'
              : 'bg-white text-ink hairline hover:bg-oil-cream',
          )}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export function KV({ label, value }: { label: ReactNode; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-black/5 py-2 text-sm last:border-0">
      <span className="text-muted">{label}</span>
      <span className="text-left font-medium">{value}</span>
    </div>
  );
}

/** Family members of the acting user, with a fast id → name lookup. */
export function useMembers() {
  const query = useApi(['user', 'members'], () => api.user.members());
  const list = query.data ?? [];
  const names = new Map(list.map((m) => [m.id, m.fullName]));
  return {
    members: list,
    loading: query.isLoading,
    name: (id: string) => names.get(id) ?? '—',
  };
}

export function LinkTile({
  to,
  title,
  desc,
  icon,
}: {
  to: string;
  title: string;
  desc?: string;
  icon?: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="flex min-h-[64px] items-center gap-3 rounded-2xl bg-white p-3.5 shadow-soft transition hover:bg-oil-cream"
    >
      {icon ? (
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-oil-cream text-oil-amber">
          {icon}
        </span>
      ) : null}
      <span className="min-w-0">
        <span className="block text-sm font-bold">{title}</span>
        {desc ? <span className="block truncate text-xs text-muted">{desc}</span> : null}
      </span>
    </Link>
  );
}
