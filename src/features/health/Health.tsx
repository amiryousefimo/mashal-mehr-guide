import { Link, useParams } from 'react-router-dom';
import {
  Activity,
  CalendarClock,
  ClipboardList,
  FileHeart,
  Pill,
  Stethoscope,
} from 'lucide-react';
import type { VitalKind } from '../../contract/types';
import { R } from '../../contract/routes';
import { Async, Badge, Button, Card, EmptyState, PageHeader } from '../../design/ui';
import { fmtDate, fmtTime, faDigits } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';
import { Tabs, useMembers } from '../kit';

const TABS = [
  { key: 'overview', label: 'نمای کلی', to: R.health },
  { key: 'prescriptions', label: 'نسخه‌ها', to: R.healthTab('prescriptions') },
  { key: 'records', label: 'پرونده', to: R.healthTab('records') },
  { key: 'vitals', label: 'شاخص‌ها', to: R.healthTab('vitals') },
  { key: 'meds', label: 'داروها', to: R.healthTab('meds') },
  { key: 'appointments', label: 'نوبت‌ها', to: R.healthTab('appointments') },
];

const VITAL: Record<VitalKind, { label: string; unit: string }> = {
  bp_sys: { label: 'فشار سیستولیک', unit: 'mmHg' },
  bp_dia: { label: 'فشار دیاستولیک', unit: 'mmHg' },
  glucose: { label: 'قند خون', unit: 'mg/dL' },
  weight: { label: 'وزن', unit: 'kg' },
  steps: { label: 'قدم روزانه', unit: 'قدم' },
  hr: { label: 'ضربان قلب', unit: 'bpm' },
};

export function Health() {
  const { tab = 'overview' } = useParams();
  const { name } = useMembers();
  const rx = useApi(['health', 'prescriptions'], () => api.health.prescriptions());
  const records = useApi(['health', 'records'], () => api.health.records());
  const vitals = useApi(['health', 'vitals'], () => api.health.vitals());
  const meds = useApi(['health', 'meds'], () => api.health.meds());
  const appts = useApi(['health', 'appointments'], () => api.health.appointments());
  const doctors = useApi(['health', 'doctors'], () => api.health.doctors());
  const pharmacy = useApi(['insurance', 'providers', 'pharmacy'], () =>
    api.insurance.providers({ kind: 'pharmacy' }),
  );

  const cancel = useMut((id: string) => api.health.cancel(id), {
    invalidate: [['health', 'appointments']],
    success: 'نوبت لغو شد.',
  });
  const sendRx = useMut((args: [string, string]) => api.health.sendToPharmacy(...args), {
    invalidate: [['health', 'prescriptions']],
    success: 'نسخه به داروخانه ارسال شد.',
  });

  const doctorName = (id: string) => doctors.data?.find((d) => d.id === id)?.name ?? 'پزشک';
  const live = (appts.data ?? []).filter((a) => a.status === 'booked');

  return (
    <Page>
      <PageHeader
        title="سلامت"
        desc="پرونده، نسخه، شاخص‌ها و نوبت‌های خانواده."
        action={
          <Link to={R.healthSos}>
            <Button size="sm" variant="danger" icon={<Activity className="size-4" />}>
              کمک اضطراری
            </Button>
          </Link>
        }
      />
      <Tabs items={TABS} active={tab} />

      {tab === 'overview' ? (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'نسخه فعال', value: (rx.data ?? []).filter((p) => p.status === 'active').length, icon: Pill },
              { title: 'پرونده ثبت‌شده', value: (records.data ?? []).length, icon: FileHeart },
              { title: 'نوبت پیش‌رو', value: live.length, icon: CalendarClock },
              { title: 'یادآور دارو', value: (meds.data ?? []).length, icon: ClipboardList },
            ].map((s) => (
              <Card key={s.title} className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted">{s.title}</p>
                  <p className="mt-1 text-xl font-black">{faDigits(s.value)}</p>
                </div>
                <s.icon className="size-6 text-oil-amber" />
              </Card>
            ))}
          </div>
          <Card>
            <div className="flex items-center justify-between">
              <p className="font-bold">نوبت‌های پیش‌رو</p>
              <Link to={R.healthBook} className="text-xs text-oil-amber">
                نوبت جدید
              </Link>
            </div>
            {live.length === 0 ? (
              <p className="mt-2 text-sm text-muted">نوبتی ثبت نشده است.</p>
            ) : (
              <div className="mt-2 space-y-2">
                {live.map((a) => (
                  <div key={a.id} className="flex items-center justify-between rounded-xl bg-oil-cream px-3 py-2 text-sm">
                    <span>
                      {doctorName(a.doctorId)} · {name(a.memberId)}
                    </span>
                    <span className="text-xs text-muted">
                      {fmtDate(a.start, 'long')} — {fmtTime(a.start)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
          <Card className="border border-info/20 bg-info/5">
            <p className="flex items-center gap-2 text-sm font-bold text-info">
              <Stethoscope className="size-4" /> یادآوری
            </p>
            <p className="mt-1 text-xs leading-5 text-muted">
              اطلاعات سلامت فقط برای مدیریت پرونده شخصی است و هیچ اثری بر امتیاز باشگاه یا پوشش بیمه ندارد.
            </p>
          </Card>
        </div>
      ) : null}

      {tab === 'prescriptions' ? (
        <Async loading={rx.isLoading} error={rx.error}>
          {(rx.data ?? []).length === 0 ? (
            <EmptyState title="نسخه‌ای نیست" desc="نسخه‌های صادرشده اینجا نمایش داده می‌شوند." />
          ) : (
            <div className="space-y-3">
              {(rx.data ?? []).map((p) => (
                <Card key={p.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold">{p.doctorName}</p>
                    <Badge tone={p.status === 'active' ? 'oil' : 'neutral'}>
                      {p.status === 'active' ? 'فعال' : p.status === 'dispensed' ? 'تحویل‌شده' : 'منقضی'}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    کد {p.code} · {name(p.memberId)} · {fmtDate(p.date, 'long')}
                  </p>
                  <ul className="mt-2 divide-y divide-black/5 text-sm">
                    {p.items.map((item) => (
                      <li key={item.drug} className="flex items-center justify-between py-1.5">
                        <span>
                          {item.drug} <span className="text-xs text-muted">({item.dose})</span>
                        </span>
                        <span className={item.covered ? 'text-ok' : 'text-muted'}>
                          {item.covered ? 'پوشش کامل' : `${faDigits(item.patientShare)}٪ سهم شما`}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {p.status === 'active' ? (
                    <Button
                      className="mt-2"
                      size="sm"
                      variant="secondary"
                      loading={sendRx.isPending}
                      disabled={!pharmacy.data?.length}
                      onClick={() => {
                        const ph = pharmacy.data?.[0];
                        if (ph) sendRx.mutate([p.id, ph.id]);
                      }}
                    >
                      ارسال به داروخانه
                    </Button>
                  ) : null}
                </Card>
              ))}
            </div>
          )}
        </Async>
      ) : null}

      {tab === 'records' ? (
        <Async loading={records.isLoading} error={records.error}>
          <div className="space-y-3">
            {(records.data ?? []).map((r) => (
              <Card key={r.id}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold">{r.title}</p>
                  <span className="text-xs text-muted">{fmtDate(r.date, 'long')}</span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {name(r.memberId)} ·{' '}
                  {r.kind === 'lab' ? 'آزمایش' : r.kind === 'imaging' ? 'تصویربرداری' : r.kind === 'visit' ? 'ویزیت' : 'واکسن'}
                </p>
                <p className="mt-2 text-sm leading-6">{r.summary}</p>
                {r.values?.length ? (
                  <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {r.values.map((v) => {
                      const out = v.value < v.min || v.value > v.max;
                      return (
                        <div key={v.name} className="flex items-center justify-between rounded-lg bg-black/[.03] px-2.5 py-1.5 text-xs">
                          <span>{v.name}</span>
                          <span className={out ? 'font-bold text-err' : 'font-medium text-ok'}>
                            {faDigits(v.value)} {v.unit}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </Card>
            ))}
            {(records.data ?? []).length === 0 ? <EmptyState title="پرونده‌ای نیست" /> : null}
          </div>
        </Async>
      ) : null}

      {tab === 'vitals' ? (
        <Async loading={vitals.isLoading} error={vitals.error}>
          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(VITAL) as VitalKind[]).map((kind) => {
              const series = (vitals.data ?? []).filter((v) => v.kind === kind);
              const last = series[series.length - 1];
              return (
                <Card key={kind}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold">{VITAL[kind].label}</p>
                    <span className="text-[11px] text-muted">{faDigits(series.length)} ثبت</span>
                  </div>
                  <p className="mt-1 text-2xl font-black text-oil-amber">
                    {last ? faDigits(last.value) : '—'}
                    <span className="mr-1 text-xs font-normal text-muted">{VITAL[kind].unit}</span>
                  </p>
                  {last ? <p className="text-[11px] text-muted">{fmtDate(last.date, 'long')}</p> : null}
                  {kind === 'steps' ? (
                    <Link to={R.missions} className="mt-2 inline-block text-[11px] text-oil-amber">
                      ماموریت پیاده‌روی را کامل کنید
                    </Link>
                  ) : null}
                </Card>
              );
            })}
          </div>
        </Async>
      ) : null}

      {tab === 'meds' ? (
        <Async loading={meds.isLoading} error={meds.error}>
          <div className="space-y-2">
            {(meds.data ?? []).map((m) => (
              <Card key={m.id} className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold">{m.drug}</p>
                  <p className="text-xs text-muted">
                    {name(m.memberId)} · {m.times.join('، ')}
                  </p>
                </div>
                <div className="text-left">
                  <p className={m.stock < 10 ? 'text-sm font-bold text-warn' : 'text-sm font-bold'}>
                    موجودی {faDigits(m.stock)}
                  </p>
                  <p className="text-[11px] text-muted">شارژ تا {fmtDate(m.refillDate, 'short')}</p>
                </div>
              </Card>
            ))}
            {(meds.data ?? []).length === 0 ? <EmptyState title="یادآوری دارویی نیست" /> : null}
          </div>
        </Async>
      ) : null}

      {tab === 'appointments' ? (
        <div>
          <div className="mb-3 flex justify-end">
            <Link to={R.healthBook}>
              <Button size="sm">نوبت جدید</Button>
            </Link>
          </div>
          <Async loading={appts.isLoading} error={appts.error}>
            <div className="space-y-2">
              {(appts.data ?? []).map((a) => (
                <Card key={a.id} className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold">
                      {doctorName(a.doctorId)} · {name(a.memberId)}
                    </p>
                    <p className="text-xs text-muted">
                      {fmtDate(a.start, 'long')} — {fmtTime(a.start)} ·{' '}
                      {a.mode === 'video' ? 'تصویری' : a.mode === 'phone' ? 'تلفنی' : 'حضوری'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone={a.status === 'booked' ? 'ok' : a.status === 'done' ? 'neutral' : 'err'}>
                      {a.status === 'booked' ? 'فعال' : a.status === 'done' ? 'انجام‌شده' : 'لغو‌شده'}
                    </Badge>
                    {a.status === 'booked' ? (
                      <Button size="sm" variant="ghost" onClick={() => cancel.mutate(a.id)}>
                        لغو
                      </Button>
                    ) : null}
                  </div>
                </Card>
              ))}
              {(appts.data ?? []).length === 0 ? <EmptyState title="نوبتی ثبت نشده" /> : null}
            </div>
          </Async>
        </div>
      ) : null}
    </Page>
  );
}
