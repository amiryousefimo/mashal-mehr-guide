import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Async, Badge, Card, PageHeader } from '../../design/ui';
import { fmtDate } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';

const RUMOR = {
  true: { label: 'شایعه درست است', tone: 'ok' },
  false: { label: 'شایعه نادرست است', tone: 'err' },
  partly: { label: 'تا حدی درست', tone: 'warn' },
} as const;

function NewsPage() {
  const q = useApi(['community', 'news'], () => api.community.news());
  return (
    <Page className="max-w-3xl">
      <PageHeader title="اخبار و راستی‌آزمایی" />
      <Async loading={q.isLoading} error={q.error}>
        <div className="space-y-3">
          {(q.data ?? []).map((n) => (
            <Card key={n.id} className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-bold">{n.title}</p>
                {n.verified ? <Badge tone="ok">تأیید شده</Badge> : null}
                {n.rumorCheck ? <Badge tone={RUMOR[n.rumorCheck].tone}>{RUMOR[n.rumorCheck].label}</Badge> : null}
              </div>
              <p className="text-xs text-muted">{n.category} · {fmtDate(n.date, 'long')}</p>
              <p className="text-sm">{n.summary}</p>
              <p className="text-sm leading-6 text-muted">{n.body}</p>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export const newsRoutes: RouteObject[] = [
  { path: R.news.replace(`${R.app}/`, ''), element: <NewsPage /> },
];
