import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CalendarDays, MapPin, Star, Users } from 'lucide-react';
import { R } from '../../contract/routes';
import type { Booking } from '../../contract/types';
import {
  Async,
  Badge,
  Button,
  Card,
  Chip,
  EmptyState,
  Field,
  PageHeader,
} from '../../design/ui';
import { fmtDate, fmtMoney, faDigits } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';

const KIND_LABEL: Record<string, string> = {
  hotel: 'هتل',
  guesthouse: 'مهمانسرا',
  camp: 'کمپ',
  villa: 'ویلا',
  sports: 'ورزشی',
  hall: 'سالن',
};

export const BOOKING_STATUS: Record<Booking['status'], { label: string; tone: 'ok' | 'warn' | 'info' | 'err' }> = {
  confirmed: { label: 'تأیید شده', tone: 'ok' },
  pending: { label: 'در انتظار', tone: 'warn' },
  waitlist: { label: 'لیست انتظار', tone: 'info' },
  cancelled: { label: 'لغو شده', tone: 'err' },
};

export function Welfare() {
  const [city, setCity] = useState('');
  const [kind, setKind] = useState('');
  const all = useApi(['welfare', 'centers', 'all'], () => api.welfare.centers());

  const data = all.data ?? [];
  const cities = Array.from(new Set(data.map((c) => c.city)));
  const list = data.filter(
    (c) => (city === '' || c.city === city) && (kind === '' || c.kind === kind),
  );

  return (
    <Page>
      <PageHeader
        title="رفاه و سفر"
        desc="اقامتگاه‌های سازمانی، تورها، مسکن و خدمات منزل."
        action={
          <div className="flex gap-2">
            <Link to={R.bookings}>
              <Button variant="secondary">رزروهای من</Button>
            </Link>
            <Link to={R.tours}>
              <Button variant="secondary">تورها</Button>
            </Link>
          </div>
        }
      />

      <div className="mb-3 flex flex-wrap gap-2">
        <Chip active={kind === ''} onClick={() => setKind('')}>
          همه
        </Chip>
        {Object.entries(KIND_LABEL).map(([k, label]) => (
          <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
            {label}
          </Chip>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        <Chip active={city === ''} onClick={() => setCity('')}>
          همه شهرها
        </Chip>
        {cities.map((c) => (
          <Chip key={c} active={city === c} onClick={() => setCity(c)}>
            {c}
          </Chip>
        ))}
      </div>

      <Async loading={all.isLoading} error={all.error}>
        {list.length === 0 ? (
          <EmptyState title="مرکزی یافت نشد" desc="فیلترها را تغییر دهید." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => (
              <Link key={c.id} to={R.center(c.id)} className="card-surface p-4 transition hover:bg-oil-cream">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold">{c.name}</p>
                    <p className="flex items-center gap-1 text-xs text-muted">
                      <MapPin className="size-3" /> {c.city} · {KIND_LABEL[c.kind] ?? c.kind}
                    </p>
                  </div>
                  <Badge tone="oil">
                    <Star className="size-3" /> {c.rating.toFixed(1)}
                  </Badge>
                </div>
                <p className="mt-2 line-clamp-2 text-xs text-muted">{c.desc}</p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-muted">
                    <Users className="size-3" /> ظرفیت {faDigits(c.capacity)} نفر
                  </span>
                  <span className="font-bold">{fmtMoney(c.price)} / شب</span>
                </div>
                {c.subsidized > 0 ? (
                  <p className="mt-1 text-[11px] text-ok">
                    {faDigits(c.subsidized)}٪ یارانه باشگاه
                  </p>
                ) : null}
                {c.lotteryOnly ? <Badge className="mt-2">فقط قرعه‌کشی</Badge> : null}
              </Link>
            ))}
          </div>
        )}
      </Async>
    </Page>
  );
}

export function Center() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const [offset, setOffset] = useState(0);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [guests, setGuests] = useState('2');

  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() + offset);
  const monthISO = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
  const monthLabel = fmtDate(monthISO, 'long').replace(/^\S+\s/, '');

  const center = useApi(['welfare', 'center', id], () => api.welfare.center(id), {
    enabled: id !== '',
  });
  const days = useApi(
    ['welfare', 'availability', id, monthISO],
    () => api.welfare.availability(id, monthISO),
    { enabled: id !== '' },
  );
  const book = useMut(
    (p: { centerId: string; from: string; to: string; guests: number }) => api.welfare.book(p),
    {
      invalidate: [['welfare', 'bookings']],
      success: 'درخواست رزرو ثبت شد.',
      onDone: () => nav(R.bookings),
    },
  );

  return (
    <Page className="max-w-4xl">
      <PageHeader
        title={center.data?.name ?? 'مرکز رفاهی'}
        desc={center.data ? `${center.data.city} · ${KIND_LABEL[center.data.kind]}` : undefined}
      />
      <Async loading={center.isLoading} error={center.error}>
        {center.data ? (
          <div className="grid gap-4 md:grid-cols-[1fr_320px]">
            <div className="space-y-3">
              <Card>
                <p className="text-sm leading-6">{center.data.desc}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {center.data.amenities.map((a) => (
                    <Badge key={a}>{a}</Badge>
                  ))}
                </div>
                <p className="mt-3 text-sm font-bold">
                  {fmtMoney(center.data.price)} برای هر شب · ظرفیت {faDigits(center.data.capacity)} نفر
                </p>
              </Card>

              <Card>
                <div className="mb-3 flex items-center justify-between">
                  <p className="flex items-center gap-2 text-sm font-bold">
                    <CalendarDays className="size-4" /> تقویم ظرفیت
                  </p>
                  <div className="flex gap-1">
                    <Button size="sm" variant="secondary" onClick={() => setOffset(offset - 1)}>
                      ماه قبل
                    </Button>
                    <Button size="sm" variant="secondary" onClick={() => setOffset(offset + 1)}>
                      ماه بعد
                    </Button>
                  </div>
                </div>
                <p className="mb-2 text-xs text-muted">{monthLabel}</p>
                <Async loading={days.isLoading} error={days.error} rows={2}>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {(days.data ?? []).map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        disabled={day.left <= 0}
                        onClick={() => setFrom(day.date)}
                        className={`rounded-xl border px-2 py-2 text-xs transition ${
                          from === day.date
                            ? 'border-oil-amber bg-oil-yellow/20 font-bold'
                            : day.left <= 0
                              ? 'border-black/5 bg-black/5 text-muted'
                              : 'border-black/10 bg-white hover:bg-oil-cream'
                        }`}
                      >
                        {fmtDate(day.date)}
                        <span className="mt-0.5 block text-[11px] text-muted">
                          {day.left > 0 ? `${faDigits(day.left)} ظرفیت` : 'تکمیل'}
                        </span>
                      </button>
                    ))}
                  </div>
                </Async>
              </Card>
            </div>

            <Card className="h-fit space-y-3">
              <p className="font-bold">رزرو اقامت</p>
              <Field label="از تاریخ">
                <input
                  type="date"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="h-11 w-full rounded-xl border border-black/10 px-3 text-sm"
                />
              </Field>
              <Field label="تا تاریخ">
                <input
                  type="date"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="h-11 w-full rounded-xl border border-black/10 px-3 text-sm"
                />
              </Field>
              <Field label="تعداد نفرات">
                <input
                  type="number"
                  min={1}
                  max={center.data.capacity}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="h-11 w-full rounded-xl border border-black/10 px-3 text-sm"
                />
              </Field>
              <Button
                block
                disabled={!from || !to}
                loading={book.isPending}
                onClick={() =>
                  book.mutate({ centerId: id, from, to, guests: Number(guests) || 1 })
                }
              >
                درخواست رزرو
              </Button>
              <p className="text-[11px] text-muted">
                ظرفیت‌ها نمایشی است؛ تأیید نهایی پس از بررسی انجام می‌شود.
              </p>
            </Card>
          </div>
        ) : null}
      </Async>
    </Page>
  );
}

export function Bookings() {
  const q = useApi(['welfare', 'bookings'], () => api.welfare.bookings());
  const cancel = useMut((id: string) => api.welfare.cancel(id), {
    invalidate: [['welfare', 'bookings']],
    success: 'رزرو لغو شد.',
  });

  return (
    <Page className="max-w-3xl">
      <PageHeader
        title="رزروهای من"
        action={
          <Link to={R.welfare}>
            <Button variant="secondary">مراکز رفاهی</Button>
          </Link>
        }
      />
      <Async loading={q.isLoading} error={q.error}>
        {(q.data ?? []).length === 0 ? (
          <EmptyState title="رزروی ثبت نشده" desc="از فهرست مراکز، اقامتگاه انتخاب کنید." />
        ) : (
          <div className="space-y-3">
            {(q.data ?? []).map((b) => {
              const st = BOOKING_STATUS[b.status];
              return (
                <Card key={b.id} className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-bold">
                      کد رزرو <span dir="ltr">{b.code}</span>
                    </p>
                    <p className="text-xs text-muted">
                      {fmtDate(b.from, 'long')} تا {fmtDate(b.to, 'long')} · {faDigits(b.guests)} نفر
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">{fmtMoney(b.price)}</span>
                    <Badge tone={st.tone}>{st.label}</Badge>
                    {b.status === 'pending' || b.status === 'confirmed' ? (
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => cancel.mutate(b.id)}
                        loading={cancel.isPending}
                      >
                        لغو
                      </Button>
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
