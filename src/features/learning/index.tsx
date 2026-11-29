import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Async, Button, Card, PageHeader, Progress } from '../../design/ui';
import { faDigits } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';

function Learning() {
  const q = useApi(['community', 'courses'], () => api.community.courses());
  const step = useMut((args: [string, number]) => api.community.progressCourse(...args), {
    invalidate: [['community', 'courses']],
  });
  return (
    <Page>
      <PageHeader title="آموزش" desc="دوره‌های کوتاه برای همه سنین." />
      <Async loading={q.isLoading} error={q.error}>
        <div className="grid gap-3 sm:grid-cols-2">
          {(q.data ?? []).map((c) => (
            <Card key={c.id} className="space-y-2">
              <p className="font-bold">{c.title}</p>
              <p className="text-xs text-muted">{faDigits(c.lessons.length)} درس · {faDigits(c.minutes)} دقیقه</p>
              <Progress value={c.progress} />
              <Button size="sm" disabled={c.progress >= 100} loading={step.isPending} onClick={() => step.mutate([c.id, Math.min(100, c.progress + 25)])}>
                {c.progress >= 100 ? 'تکمیل شد' : c.progress > 0 ? 'ادامه' : 'شروع'}
              </Button>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export const learningRoutes: RouteObject[] = [
  { path: R.learning.replace(`${R.app}/`, ''), element: <Learning /> },
];
