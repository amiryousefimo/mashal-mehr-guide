import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Video } from 'lucide-react';
import type { VisitMode } from '../../contract/types';
import { R } from '../../contract/routes';
import {
  Async,
  Badge,
  Button,
  Card,
  Chip,
  EmptyState,
  Field,
  PageHeader,
  Select,
} from '../../design/ui';
import { fmtDate, fmtMoney, fmtTime } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';
import { useMembers } from '../kit';

const MODES: { key: VisitMode; label: string }[] = [
  { key: 'inperson', label: 'حضوری' },
  { key: 'video', label: 'ویدیویی' },
  { key: 'phone', label: 'تلفنی' },
];

export function HealthBook() {
  const nav = useNavigate();
  const { members } = useMembers();
  const [spec, setSpec] = useState('');
  const [city, setCity] = useState('');
  const [onlyVideo, setOnlyVideo] = useState(false);
  const [doctorId, setDoctorId] = useState('');
  const [slotId, setSlotId] = useState('');
  const [memberId, setMemberId] = useState('');
  const [mode, setMode] = useState<VisitMode>('inperson');

  const doctors = useApi(['health', 'doctors', 'all'], () => api.health.doctors());
  const slots = useApi(['health', 'slots', doctorId], () => api.health.slots(doctorId), {
    enabled: doctorId !== '',
  });
  const book = useMut(
    (d: { slotId: string; memberId: string; mode: VisitMode }) => api.health.book(d),
    {
      invalidate: [['health', 'appointments']],
      success: 'نوبت شما ثبت شد.',
      onDone: () => nav(R.healthTab('appointments')),
    },
  );

  const all = doctors.data ?? [];
  const specialties = Array.from(new Set(all.map((d) => d.specialty)));
  const cities = Array.from(new Set(all.map((d) => d.city)));
  const list = all.filter(
    (d) =>
      (spec === '' || d.specialty === spec) &&
      (city === '' || d.city === city) &&
      (!onlyVideo || d.videoVisit),
  );
  const active = all.find((d) => d.id === doctorId);
  const freeSlots = (slots.data ?? []).filter((s) => s.free);

  return (
    <Page>
      <PageHeader
        title="نوبت‌گیری"
        desc="پزشک، زمان و نوع ویزیت را انتخاب کنید."
        action={
          <Button variant="secondary" onClick={() => nav(R.healthTab('appointments'))}>
            نوبت‌های من
          </Button>
        }
      />

      <div className="mb-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          <Chip active={spec === ''} onClick={() => setSpec('')}>
            همه تخصص‌ها
          </Chip>
          {specialties.map((s) => (
            <Chip key={s} active={spec === s} onClick={() => setSpec(s)}>
              {s}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Chip active={city === ''} onClick={() => setCity('')}>
            همه شهرها
          </Chip>
          {cities.map((c) => (
            <Chip key={c} active={city === c} onClick={() => setCity(c)}>
              {c}
            </Chip>
          ))}
          <Chip active={onlyVideo} onClick={() => setOnlyVideo(!onlyVideo)}>
            <Video className="size-4" /> ویدیویی
          </Chip>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Async loading={doctors.isLoading} error={doctors.error}>
          {list.length === 0 ? (
            <EmptyState title="پزشکی با این فیلترها پیدا نشد" desc="فیلترها را تغییر دهید." />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setDoctorId(d.id);
                    setSlotId('');
                  }}
                  className={`card-surface p-4 text-right transition ${
                    d.id === doctorId ? 'ring-2 ring-oil-amber' : 'hover:bg-oil-cream'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold">{d.name}</p>
                      <p className="text-xs text-muted">{d.specialty}</p>
                    </div>
                    <Badge tone="oil">
                      <Star className="size-3" /> {d.rating.toFixed(1)}
                    </Badge>
                  </div>
                  <p className="mt-2 flex items-center gap-1 text-xs text-muted">
                    <MapPin className="size-3" /> {d.city}
                    {d.videoVisit ? ' · ویزیت ویدیویی' : ''}
                  </p>
                  <p className="mt-2 text-sm font-medium">{fmtMoney(d.fee)}</p>
                </button>
              ))}
            </div>
          )}
        </Async>

        <Card className="h-fit space-y-4 lg:sticky lg:top-20">
          {!active ? (
            <EmptyState title="یک پزشک انتخاب کنید" desc="سپس زمان‌های آزاد نمایش داده می‌شود." />
          ) : (
            <>
              <div>
                <p className="font-bold">{active.name}</p>
                <p className="text-xs text-muted">
                  {active.specialty} · {active.city}
                </p>
              </div>
              <Async loading={slots.isLoading} error={slots.error} rows={2}>
                {freeSlots.length === 0 ? (
                  <p className="text-sm text-muted">زمان آزادی برای این پزشک ثبت نشده است.</p>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {freeSlots.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlotId(s.id)}
                        className={`rounded-xl border px-2 py-2 text-xs transition ${
                          s.id === slotId
                            ? 'border-oil-amber bg-oil-yellow/20 font-bold'
                            : 'border-black/10 bg-white hover:bg-oil-cream'
                        }`}
                      >
                        {fmtDate(s.start)}
                        <span className="block text-[11px] text-muted">{fmtTime(s.start)}</span>
                      </button>
                    ))}
                  </div>
                )}
              </Async>

              <Field label="برای چه کسی؟">
                <Select value={memberId} onChange={(e) => setMemberId(e.target.value)}>
                  <option value="">انتخاب کنید…</option>
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.fullName}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field label="نوع ویزیت">
                <div className="flex gap-2">
                  {MODES.map((m) => (
                    <Chip
                      key={m.key}
                      active={mode === m.key}
                      onClick={() => setMode(m.key)}
                    >
                      {m.label}
                    </Chip>
                  ))}
                </div>
              </Field>

              <Button
                block
                disabled={!slotId || !memberId}
                loading={book.isPending}
                onClick={() => book.mutate({ slotId, memberId, mode })}
              >
                ثبت نوبت
              </Button>
            </>
          )}
        </Card>
      </div>
    </Page>
  );
}
