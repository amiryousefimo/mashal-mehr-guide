import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Async, Badge, Card, PageHeader, Sparkline, StatCard } from '../../design/ui';
import { faDigits, fmtDate, fmtNumber } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';

function Admin() {
  const kpis = useApi(['content', 'kpis'], () => api.content.kpis());
  const stats = useApi(['content', 'stats'], () => api.content.stats());
  return (
    <Page>
      <PageHeader title="داشبورد مدیر" desc="شاخص‌های ستاد باشگاه (داده نمایشی)." />
      <Async loading={stats.isLoading} error={stats.error} rows={1}>
        <div className="mb-4 grid gap-3 sm:grid-cols-4">
          <StatCard title="اعضا" value={fmtNumber(stats.data?.members ?? 0)} />
          <StatCard title="مراکز درمانی" value={fmtNumber(stats.data?.providers ?? 0)} />
          <StatCard title="مراکز رفاهی" value={fmtNumber(stats.data?.centers ?? 0)} />
          <StatCard title="همکاران" value={fmtNumber(stats.data?.partners ?? 0)} />
        </div>
      </Async>
      <Async loading={kpis.isLoading} error={kpis.error}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(kpis.data ?? []).map((k) => (
            <Card key={k.key} className="space-y-2">
              <p className="text-xs text-muted">{k.title}</p>
              <p className="text-xl font-bold">{fmtNumber(k.value)} <span className="text-xs font-normal">{k.unit}</span></p>
              <Badge tone={k.delta >= 0 ? 'ok' : 'err'}>{k.delta >= 0 ? '▲' : '▼'} {faDigits(Math.abs(k.delta))}٪</Badge>
              <Sparkline series={k.series} />
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

function AdminAssistant() {
  const tickets = useApi(['support', 'tickets'], () => api.support.tickets());
  const faqs = useApi(['content', 'faqs'], () => api.content.faqs());
  return (
    <Page className="max-w-3xl">
      <PageHeader title="مدیریت دانش مهریار" />
      <h2 className="mb-2 font-bold">تیکت‌ها</h2>
      <Async loading={tickets.isLoading} error={tickets.error}>
        <div className="mb-5 space-y-2">
          {(tickets.data ?? []).length === 0 ? <p className="text-sm text-muted">تیکتی ثبت نشده.</p> : null}
          {(tickets.data ?? []).map((t) => (
            <Card key={t.id} className="p-3">
              <p className="text-sm font-bold">{t.topic} <span className="text-xs font-normal text-muted">({t.tracking} · {fmtDate(t.createdAt)})</span></p>
              <p className="line-clamp-2 text-xs text-muted">{t.transcript}</p>
            </Card>
          ))}
        </div>
      </Async>
      <h2 className="mb-2 font-bold">پرسش‌های متداول</h2>
      <Async loading={faqs.isLoading} error={faqs.error}>
        <div className="space-y-2">
          {(faqs.data ?? []).map((f) => (
            <Card key={f.id} className="p-3">
              <p className="text-sm font-bold">{f.q}</p>
              <p className="text-xs text-muted">{f.a}</p>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export const adminRoutes: RouteObject[] = [
  { path: R.admin.replace(`${R.app}/`, ''), element: <Admin /> },
  { path: R.adminAssistant.replace(`${R.app}/`, ''), element: <AdminAssistant /> },
];
