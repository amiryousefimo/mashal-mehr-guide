import type { ReactNode } from 'react';
import { PageHeader } from '../design/ui';

export function Placeholder({ title, desc, children }: { title: string; desc?: string; children?: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6">
      <PageHeader title={title} desc={desc ?? 'این بخش در حال ساخت است.'} />
      <div className="card-surface p-6 text-sm text-muted">
        {children ?? 'به‌زودی در همین نسخه نمایشی فعال می‌شود.'}
      </div>
    </div>
  );
}
