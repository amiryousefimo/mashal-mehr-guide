import { Link } from 'react-router-dom';
import { BellRing, CheckCheck } from 'lucide-react';
import { Async, Badge, Button, Card, EmptyState, PageHeader } from '../../design/ui';
import { Page } from '../../design/layout/Page';
import { relTime } from '../../design/lib/format';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';
import type { NotificationKind } from '../../contract/types';

const KIND: Record<NotificationKind, { label: string; tone: 'ok' | 'warn' | 'info' | 'oil' | 'neutral' }> = {
  health: { label: 'سلامت', tone: 'ok' },
  insurance: { label: 'بیمه', tone: 'info' },
  welfare: { label: 'رفاه', tone: 'oil' },
  finance: { label: 'مالی', tone: 'neutral' },
  club: { label: 'باشگاه', tone: 'oil' },
  system: { label: 'سیستم', tone: 'neutral' },
};

export function Notifications() {
  const notes = useApi(['user', 'notifications'], () => api.user.notifications());
  const read = useMut((id: string) => api.user.markRead(id), {
    invalidate: [['user', 'notifications']],
  });

  return (
    <Page>
      <PageHeader
        title="اعلان‌ها"
        desc="رویدادهای مهم بیمه، سلامت، رفاه و باشگاه."
        action={
          <Button
            size="sm"
            variant="secondary"
            icon={<CheckCheck className="size-4" />}
            onClick={() => (notes.data ?? []).filter((n) => !n.read).forEach((n) => read.mutate(n.id))}
          >
            خوانده شدن همه
          </Button>
        }
      />
      <Async loading={notes.isLoading} error={notes.error}>
        {(notes.data ?? []).length === 0 ? (
          <EmptyState title="اعلانی نیست" desc="هر رویداد مهم اینجا نمایش داده می‌شود." icon={<BellRing />} />
        ) : (
          <div className="space-y-2">
            {(notes.data ?? []).map((n) => {
              const meta = KIND[n.kind];
              return (
                <Card
                  key={n.id}
                  className={n.read ? 'opacity-70' : 'border-r-4 border-r-oil-yellow'}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge tone={meta.tone}>{meta.label}</Badge>
                      <p className="text-sm font-bold">{n.title}</p>
                    </div>
                    <span className="text-[11px] text-muted">{relTime(n.date)}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-muted">{n.body}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs">
                    {n.link ? (
                      <Link to={n.link} className="font-medium text-oil-amber">
                        مشاهده
                      </Link>
                    ) : null}
                    {!n.read ? (
                      <button
                        type="button"
                        className="text-muted"
                        onClick={() => read.mutate(n.id)}
                      >
                        علامت‌گذاری به‌عنوان خوانده‌شده
                      </button>
                    ) : null}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </Async>
    </Page>
  );
}
