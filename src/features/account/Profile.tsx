import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { IdCard, Save, Sparkles } from 'lucide-react';
import { R } from '../../contract/routes';
import { AXIS_LABELS } from '../../contract/nav';
import { Async, Badge, Button, Card, Field, Input, PageHeader, Progress } from '../../design/ui';
import { Page } from '../../design/layout/Page';
import { fmtDate, fmtNumber } from '../../design/lib/format';
import { useApi, useMut } from '../../app/hooks';
import { levelOf } from '../../app/level';
import { useCurrentUser } from '../../app/useCurrentUser';
import { api } from '../../mock/api';

export function Profile() {
  const { user } = useCurrentUser();
  const levels = useApi(['club', 'levels'], () => api.club.levels());
  const proxies = useApi(['user', 'proxies'], () => api.user.proxies());
  const [mobile, setMobile] = useState('');
  const [city, setCity] = useState('');

  useEffect(() => {
    if (user) {
      setMobile(user.mobile);
      setCity(user.city);
    }
  }, [user]);

  const save = useMut((patch: { mobile: string; city: string }) => api.user.update(patch), {
    success: 'پروفایل به‌روزرسانی شد.',
    invalidate: [['auth', 'me']],
  });

  const level = user && levels.data ? levelOf(user.points, levels.data) : null;

  return (
    <Page>
      <PageHeader title="پروفایل من" desc="اطلاعات پایه و سطح باشگاه." />
      <Async loading={!user} rows={2}>
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid size-14 place-items-center rounded-2xl bg-oil-gradient text-xl font-black text-oil-black">
                {user?.avatar}
              </span>
              <div>
                <p className="text-lg font-black">{user?.fullName}</p>
                <p className="text-xs text-muted">{user?.company}</p>
              </div>
            </div>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              {[
                ['کد ملی', user?.nationalId],
                ['شماره پرسنلی', user?.personnelNo],
                ['نقش', user?.role === 'retiree' ? 'بازنشسته' : user?.role === 'survivor' ? 'بازمانده' : 'کارمند'],
                ['منطقه', user?.region],
                ['تاریخ استخدام', user ? fmtDate(user.hireDate, 'long') : ''],
                ['تاریخ تولد', user ? fmtDate(user.birthDate, 'long') : ''],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-oil-cream/60 px-3 py-2">
                  <dt className="text-[11px] text-muted">{label}</dt>
                  <dd className="mt-0.5 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <form
              className="mt-4 grid gap-3 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                save.mutate({ mobile, city });
              }}
            >
              <Field label="موبایل">
                <Input dir="ltr" value={mobile} onChange={(e) => setMobile(e.target.value)} />
              </Field>
              <Field label="شهر">
                <Input value={city} onChange={(e) => setCity(e.target.value)} />
              </Field>
              <div className="sm:col-span-2">
                <Button type="submit" loading={save.isPending} icon={<Save className="size-4" />}>
                  ذخیره تغییرات
                </Button>
              </div>
            </form>
          </Card>

          <div className="space-y-4">
            <Card>
              <div className="flex items-center justify-between">
                <p className="font-bold">سطح باشگاه</p>
                <Badge tone="oil">{level?.current.title ?? '—'}</Badge>
              </div>
              <p className="mt-2 text-2xl font-black">{user ? fmtNumber(user.points) : '—'}</p>
              <p className="text-xs text-muted">امتیاز کل</p>
              {level ? (
                <>
                  <Progress className="mt-3" value={level.pct} />
                  <p className="mt-1.5 text-[11px] text-muted">
                    {level.next
                      ? `${fmtNumber(level.next.min - (user?.points ?? 0))} امتیاز تا ${level.next.title}`
                      : 'بالاترین سطح باشگاه'}
                  </p>
                </>
              ) : null}
              <Link to={R.club} className="mt-3 block">
                <Button size="sm" variant="secondary" block icon={<Sparkles className="size-4" />}>
                  مشاهده باشگاه
                </Button>
              </Link>
            </Card>

            <Card>
              <p className="font-bold">امتیاز به تفکیک محور</p>
              <div className="mt-3 space-y-2.5">
                {user
                  ? (Object.keys(AXIS_LABELS) as (keyof typeof AXIS_LABELS)[]).map((axis) => (
                      <div key={axis}>
                        <div className="flex justify-between text-xs">
                          <span>{AXIS_LABELS[axis]}</span>
                          <span className="text-muted">{fmtNumber(user.axisPoints[axis])}</span>
                        </div>
                        <Progress
                          className="mt-1"
                          value={(user.axisPoints[axis] / Math.max(1, user.points)) * 100}
                        />
                      </div>
                    ))
                  : null}
              </div>
            </Card>
          </div>
        </div>

        <Card className="mt-4">
          <p className="flex items-center gap-2 font-bold">
            <IdCard className="size-4 text-oil-amber" /> نمایندگی
          </p>
          <p className="mt-1 text-xs text-muted">
            می‌توانید از طرف افراد تحت نمایندگی خود وارد بخش‌های خدماتی شوید.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(proxies.data ?? []).length === 0 ? (
              <p className="text-sm text-muted">نمایندگی فعالی ثبت نشده است.</p>
            ) : (
              (proxies.data ?? []).map((p) => (
                <Link key={p.id} to={R.family}>
                  <Badge tone="info">{p.fullName} — {p.city}</Badge>
                </Link>
              ))
            )}
          </div>
        </Card>
      </Async>
    </Page>
  );
}
