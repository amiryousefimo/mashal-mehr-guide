import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, Clock, FileText } from 'lucide-react';
import type { ServiceRequest } from '../../contract/types';
import { R } from '../../contract/routes';
import {
  Async,
  Badge,
  Button,
  Card,
  EmptyState,
  Field,
  Input,
  PageHeader,
  Select,
  Textarea,
} from '../../design/ui';
import { faDigits, fmtDate } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';

const STATUS: Record<ServiceRequest['status'], { label: string; tone: 'ok' | 'warn' | 'info' | 'err' }> = {
  open: { label: 'ثبت شده', tone: 'info' },
  in_progress: { label: 'در حال بررسی', tone: 'warn' },
  done: { label: 'انجام شد', tone: 'ok' },
  rejected: { label: 'رد شد', tone: 'err' },
};

const KINDS = [
  { key: 'letter', label: 'نامه اداری' },
  { key: 'insurance', label: 'امور بیمه' },
  { key: 'housing', label: 'مسکن و وام' },
  { key: 'welfare', label: 'رفاهی' },
  { key: 'other', label: 'سایر' },
];

export function Services() {
  const nav = useNavigate();
  const q = useApi(['services', 'requests'], () => api.services.requests());
  const [kind, setKind] = useState(KINDS[0].key);
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const create = useMut(
    (d: { kind: string; title: string; fields: Record<string, string> }) =>
      api.services.createRequest(d),
    {
      invalidate: [['services', 'requests']],
      success: 'درخواست ثبت شد.',
      onDone: (r) => nav(R.request(r.id)),
    },
  );

  return (
    <Page>
      <PageHeader
        title="خدمات اداری"
        desc="درخواست‌ها را ثبت و مرحله به مرحله پیگیری کنید."
        action={
          <Link to={R.certificates}>
            <Button variant="secondary">گواهی‌ها</Button>
          </Link>
        }
      />
      <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
        <Async loading={q.isLoading} error={q.error}>
          {(q.data ?? []).length === 0 ? (
            <EmptyState title="درخواستی ندارید" desc="از فرم روبه‌رو درخواست جدید ثبت کنید." />
          ) : (
            <div className="space-y-3">
              {(q.data ?? []).map((r) => (
                <Link
                  key={r.id}
                  to={R.request(r.id)}
                  className="card-surface flex items-center justify-between gap-3 p-4 transition hover:bg-oil-cream"
                >
                  <div className="min-w-0">
                    <p className="truncate font-bold">{r.title}</p>
                    <p className="text-xs text-muted">
                      {fmtDate(r.createdAt, 'long')} · کد رهگیری <span dir="ltr">{r.tracking}</span>
                    </p>
                  </div>
                  <Badge tone={STATUS[r.status].tone}>{STATUS[r.status].label}</Badge>
                </Link>
              ))}
            </div>
          )}
        </Async>

        <Card className="h-fit space-y-3">
          <p className="flex items-center gap-2 font-bold">
            <FileText className="size-4 text-oil-amber" /> درخواست جدید
          </p>
          <Field label="نوع درخواست">
            <Select value={kind} onChange={(e) => setKind(e.target.value)}>
              {KINDS.map((k) => (
                <option key={k.key} value={k.key}>
                  {k.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="موضوع">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="مثلاً گواهی اشتغال برای سفارت" />
          </Field>
          <Field label="توضیح">
            <Textarea value={detail} onChange={(e) => setDetail(e.target.value)} rows={4} />
          </Field>
          <Button
            block
            disabled={title.trim().length < 3}
            loading={create.isPending}
            onClick={() => create.mutate({ kind, title, fields: { detail } })}
          >
            ارسال درخواست
          </Button>
        </Card>
      </div>
    </Page>
  );
}

export function RequestDetail() {
  const { id = '' } = useParams();
  const q = useApi(['services', 'request', id], () => api.services.request(id), {
    enabled: id !== '',
  });
  const r = q.data;

  return (
    <Page className="max-w-2xl">
      <PageHeader
        title={r?.title ?? 'پیگیری درخواست'}
        desc={r ? `کد رهگیری: ${r.tracking}` : undefined}
        action={
          <Link to={R.services}>
            <Button variant="secondary">همه درخواست‌ها</Button>
          </Link>
        }
      />
      <Async loading={q.isLoading} error={q.error}>
        {r ? (
          <Card className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <Badge tone={STATUS[r.status].tone}>{STATUS[r.status].label}</Badge>
              <span className="text-xs text-muted">ثبت: {fmtDate(r.createdAt, 'long')}</span>
            </div>
            <ol className="space-y-4">
              {r.steps.map((s, i) => (
                <li key={`${s.title}-${i}`} className="flex gap-3">
                  <span
                    className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full ${
                      s.done ? 'bg-ok/15 text-ok' : 'bg-black/5 text-muted'
                    }`}
                  >
                    {s.done ? <Check className="size-4" /> : <Clock className="size-4" />}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{s.title}</p>
                    <p className="text-xs text-muted">
                      {s.date ? fmtDate(s.date, 'long') : `مرحله ${faDigits(i + 1)}`}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="rounded-xl bg-oil-cream p-3 text-xs text-muted">
              این پیگیری نمایشی است؛ در سامانه واقعی هر مرحله توسط کارشناس ثبت می‌شود.
            </p>
          </Card>
        ) : null}
      </Async>
    </Page>
  );
}

const CERT_KINDS = [
  { key: 'employment', label: 'گواهی اشتغال به کار' },
  { key: 'income', label: 'گواهی حقوق' },
  { key: 'insurance', label: 'گواهی بیمه' },
  { key: 'residence', label: 'گواهی محل سکونت' },
];

export function Certificates() {
  const q = useApi(['services', 'certificates'], () => api.services.certificates());
  const issue = useMut((kind: string) => api.services.issueCertificate(kind), {
    invalidate: [['services', 'certificates']],
    success: 'گواهی صادر شد.',
  });

  return (
    <Page className="max-w-2xl">
      <PageHeader title="گواهی‌ها" desc="صدور آنی گواهی‌های اداری با کد اعتبارسنجی." />
      <div className="mb-4 grid gap-2 sm:grid-cols-2">
        {CERT_KINDS.map((k) => (
          <Button
            key={k.key}
            variant="secondary"
            block
            loading={issue.isPending && issue.variables?.[0] === k.key}
            onClick={() => issue.mutate(k.key)}
          >
            {k.label}
          </Button>
        ))}
      </div>
      <Async loading={q.isLoading} error={q.error}>
        <div className="space-y-2">
          {(q.data ?? []).map((c) => (
            <Card key={c.id} className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-bold">{c.title}</p>
                <p className="text-xs text-muted">
                  {fmtDate(c.issuedAt, 'long')} · کد اعتبار <span dir="ltr">{c.verifyCode}</span>
                </p>
              </div>
              <Badge tone="ok">صادر شده</Badge>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

