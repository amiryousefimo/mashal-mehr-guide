import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Gift, HomeIcon, Sparkles } from 'lucide-react';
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
import { faDigits, fmtDate, fmtMoney } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';

export function Lottery() {
  const q = useApi(['welfare', 'lotteries'], () => api.welfare.lotteries());
  const join = useMut((id: string) => api.welfare.joinLottery(id), {
    invalidate: [['welfare', 'lotteries']],
    success: 'در قرعه‌کشی ثبت شدید.',
  });

  return (
    <Page className="max-w-3xl">
      <PageHeader title="قرعه‌کشی‌ها" desc="برای مراکز پرتقاضا، ثبت‌نام و قرعه‌کشی شفاف." />
      <Async loading={q.isLoading} error={q.error}>
        {(q.data ?? []).length === 0 ? (
          <EmptyState title="قرعه‌کشی فعالی نیست" />
        ) : (
          <div className="space-y-3">
            {(q.data ?? []).map((l) => (
              <Card key={l.id} className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="flex items-center gap-2 font-bold">
                    <Gift className="size-4 text-oil-amber" /> {l.period}
                  </p>
                  <p className="text-xs text-muted">
                    سهمیه {faDigits(l.quota)} · متقاضی {faDigits(l.applicants)} · قرعه‌کشی{' '}
                    {fmtDate(l.drawDate, 'long')}
                  </p>
                  {l.winnersMasked?.length ? (
                    <p className="mt-1 text-xs text-ok">
                      برندگان: {l.winnersMasked.join('، ')}
                    </p>
                  ) : null}
                </div>
                {l.status === 'drawn' ? (
                  <Badge tone="info">قرعه‌کشی شده</Badge>
                ) : l.joined ? (
                  <Badge tone="ok">ثبت‌نام شده</Badge>
                ) : (
                  <Button loading={join.isPending} onClick={() => join.mutate(l.id)}>
                    شرکت می‌کنم
                  </Button>
                )}
              </Card>
            ))}
          </div>
        )}
      </Async>
    </Page>
  );
}

export function Tours() {
  const q = useApi(['welfare', 'tours'], () => api.welfare.tours());
  const reserve = useMut((id: string) => api.welfare.reserveTour(id), {
    invalidate: [['welfare', 'tours'], ['welfare', 'bookings']],
    success: 'تور رزرو شد.',
  });

  return (
    <Page className="max-w-4xl">
      <PageHeader title="تورها" desc="سفرهای گروهی زیارتی، تفریحی و طبیعت‌گردی." />
      <Async loading={q.isLoading} error={q.error}>
        <div className="grid gap-3 sm:grid-cols-2">
          {(q.data ?? []).map((t) => (
            <Card key={t.id} className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="font-bold">{t.title}</p>
                <Badge tone={t.left > 0 ? 'ok' : 'err'}>
                  {t.left > 0 ? `${faDigits(t.left)} جا` : 'تکمیل'}
                </Badge>
              </div>
              <p className="text-xs text-muted">
                {t.dest} · {fmtDate(t.start, 'long')} · {faDigits(t.nights)} شب
              </p>
              <p className="text-sm font-bold">{fmtMoney(t.price)}</p>
              <Button
                block
                disabled={t.left <= 0}
                loading={reserve.isPending}
                onClick={() => reserve.mutate(t.id)}
              >
                رزرو
              </Button>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export function Housing() {
  const q = useApi(['welfare', 'housing'], () => api.welfare.housing());
  const [ticket, setTicket] = useState('');
  const register = useMut((id: string) => api.welfare.registerHousing(id), {
    invalidate: [['services', 'requests']],
    success: 'درخواست مسکن ثبت شد.',
    onDone: (r) => setTicket(r.id),
  });

  return (
    <Page className="max-w-3xl">
      <PageHeader title="طرح مسکن" desc="واحدهای سازمانی در شهرهای صنعتی." />
      <Async loading={q.isLoading} error={q.error}>
        <div className="space-y-3">
          {(q.data ?? []).map((h) => (
            <Card key={h.id} className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-bold">
                  <HomeIcon className="size-4 text-oil-amber" /> {h.title}
                </p>
                <p className="text-xs text-muted">
                  {h.city} · {h.kind} · {faDigits(h.units)} واحد · {h.status}
                </p>
                <p className="mt-1 text-sm">{h.desc}</p>
              </div>
              <Button loading={register.isPending} onClick={() => register.mutate(h.id)}>
                ثبت درخواست
              </Button>
            </Card>
          ))}
        </div>
        {ticket ? (
          <p className="mt-3 text-sm text-ok">
            درخواست ثبت شد.{' '}
            <Link to={R.request(ticket)} className="font-bold text-oil-amber">
              پیگیری درخواست
            </Link>
          </p>
        ) : null}
      </Async>
    </Page>
  );
}

export function HomeServices() {
  const q = useApi(['welfare', 'home-services'], () => api.welfare.homeServices());
  const [serviceId, setServiceId] = useState('');
  const [date, setDate] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [ticket, setTicket] = useState('');
  const request = useMut(
    (d: { serviceId: string; date: string; address: string; note?: string }) =>
      api.welfare.requestHomeService(d),
    {
      invalidate: [['services', 'requests']],
      success: 'درخواست خدمت منزل ثبت شد.',
      onDone: (r) => setTicket(r.id),
    },
  );

  return (
    <Page className="max-w-3xl">
      <PageHeader title="خدمات منزل" desc="تعمیرات، نظافت و تأسیسات با نرخ توافقی همکاران." />
      <Async loading={q.isLoading} error={q.error}>
        <div className="mb-4 grid gap-2 sm:grid-cols-2">
          {(q.data ?? []).map((s) => (
            <Card key={s.id} className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold">{s.title}</p>
                <p className="text-xs text-muted">
                  از {fmtMoney(s.priceFrom)} · امتیاز {faDigits(s.rating)}
                </p>
              </div>
              <Button size="sm" variant="secondary" onClick={() => setServiceId(s.id)}>
                انتخاب
              </Button>
            </Card>
          ))}
        </div>
        <Card className="space-y-3">
          <p className="flex items-center gap-2 font-bold">
            <Sparkles className="size-4 text-oil-amber" /> ثبت درخواست
          </p>
          <Field label="خدمت">
            <Select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
              <option value="">انتخاب کنید…</option>
              {(q.data ?? []).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="تاریخ">
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </Field>
          <Field label="آدرس">
            <Input value={address} onChange={(e) => setAddress(e.target.value)} />
          </Field>
          <Field label="توضیح (اختیاری)">
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
          <Button
            block
            disabled={!serviceId || !date || !address}
            loading={request.isPending}
            onClick={() => request.mutate({ serviceId, date, address, note })}
          >
            ثبت درخواست
          </Button>
          {ticket ? (
            <p className="text-sm text-ok">
              ثبت شد.{' '}
              <Link to={R.request(ticket)} className="font-bold text-oil-amber">
                پیگیری
              </Link>
            </p>
          ) : null}
          <p className="flex items-center gap-1 text-[11px] text-muted">
            <CalendarDays className="size-3" /> زمان‌ها نمایشی است و پس از تماس تأیید می‌شود.
          </p>
        </Card>
      </Async>
    </Page>
  );
}
