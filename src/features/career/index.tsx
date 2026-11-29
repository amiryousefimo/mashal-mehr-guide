import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Async, Badge, Button, Card, PageHeader } from '../../design/ui';
import { faDigits, fmtMoney } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';

function Career() {
  const jobs = useApi(['community', 'jobs'], () => api.community.jobs());
  const mentors = useApi(['community', 'mentors'], () => api.community.mentors());
  const book = useMut((id: string) => api.community.bookMentor(id), {
    invalidate: [['services', 'requests']],
    success: 'درخواست جلسه منتورینگ ثبت شد.',
  });
  return (
    <Page>
      <PageHeader title="اشتغال و منتورینگ" />
      <h2 className="mb-2 font-bold">منتورها</h2>
      <Async loading={mentors.isLoading} error={mentors.error}>
        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          {(mentors.data ?? []).map((m) => (
            <Card key={m.id} className="space-y-1">
              <p className="font-bold">{m.name}</p>
              <p className="text-xs text-muted">{m.expertise.join('، ')} · {faDigits(m.yearsInOil)} سال سابقه · {fmtMoney(m.hourly)}/ساعت</p>
              <Button size="sm" loading={book.isPending} onClick={() => book.mutate(m.id)}>درخواست جلسه</Button>
            </Card>
          ))}
        </div>
      </Async>
      <h2 className="mb-2 font-bold">فرصت‌های شغلی</h2>
      <Async loading={jobs.isLoading} error={jobs.error}>
        <div className="space-y-2">
          {(jobs.data ?? []).map((j) => (
            <Card key={j.id} className="flex items-center justify-between gap-2">
              <div>
                <p className="font-bold">{j.title}</p>
                <p className="text-xs text-muted">{j.company} · {j.city}</p>
              </div>
              <Badge>{j.kind}</Badge>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export const careerRoutes: RouteObject[] = [
  { path: R.career.replace(`${R.app}/`, ''), element: <Career /> },
];
