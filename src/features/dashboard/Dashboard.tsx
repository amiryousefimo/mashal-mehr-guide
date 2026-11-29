import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Bell,
  CalendarClock,
  ChevronLeft,
  FileText,
  Flame,
  HeartPulse,
  Palmtree,
  Target,
  Wallet,
} from 'lucide-react';
import { R } from '../../contract/routes';
import { Badge, Button, Card, PageHeader, Progress, StatCard } from '../../design/ui';
import { fmtDate, fmtMoney, fmtNumber, fmtTime, faDigits } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { levelOf } from '../../app/level';
import { useCurrentUser } from '../../app/useCurrentUser';
import { api } from '../../mock/api';

export function Dashboard() {
  const { user } = useCurrentUser();
  const levels = useApi(['club', 'levels'], () => api.club.levels());
  const policies = useApi(['insurance', 'policies'], () => api.insurance.policies());
  const claims = useApi(['insurance', 'claims'], () => api.insurance.claims());
  const appts = useApi(['health', 'appointments'], () => api.health.appointments());
  const wallet = useApi(['finance', 'wallet'], () => api.finance.wallet());
  const missions = useApi(['club', 'missions'], () => api.club.missions());
  const notes = useApi(['user', 'notifications'], () => api.user.notifications());
  const members = useApi(['user', 'members'], () => api.user.members());

  const level = user && levels.data ? levelOf(user.points, levels.data) : null;
  const policy = policies.data?.[0];
  const openClaim = claims.data?.find(
    (c) => c.status !== 'paid' && c.status !== 'rejected',
  );
  const nextAppt = appts.data?.find((a) => a.status === 'booked');
  const unread = notes.data?.filter((n) => !n.read).length ?? 0;
  const pendingMissions = (missions.data ?? []).filter((m) => !m.done).slice(0, 3);
  const missing = (members.data ?? []).filter((m) => m.missingDocs.length > 0);

  return (
    <Page>
      <PageHeader
        title={`سلام ${user?.fullName.split(' ')[0] ?? 'همراه'} 👋`}
        desc={`${user?.company ?? ''} · ${user?.city ?? ''}`}
        action={
          <Link to={R.notifications}>
            <Button variant="secondary" size="sm" icon={<Bell className="size-4" />}>
              {faDigits(unread)} اعلان تازه
            </Button>
          </Link>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="امتیاز باشگاه"
          value={user ? fmtNumber(user.points) : '—'}
          hint={level ? `سطح ${level.current.title}` : undefined}
          icon={<Flame className="size-5" />}
        />
        <StatCard
          title="موجودی کیف پول"
          value={wallet.data ? fmtMoney(wallet.data.balance) : '—'}
          hint="شارژ و پرداخت قبض"
          icon={<Wallet className="size-5" />}
        />
        <StatCard
          title="سقف بیمه باقی‌مانده"
          value={policy ? fmtMoney(policy.ceiling - policy.used) : '—'}
          hint={policy ? policy.insurer : undefined}
          icon={<HeartPulse className="size-5" />}
          tone="ok"
        />
        <StatCard
          title="استریک روزانه"
          value={user ? `${faDigits(user.streak)} روز` : '—'}
          hint="با فعالیت روزانه بیشتر می‌شود"
          icon={<Target className="size-5" />}
          tone="warn"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <p className="font-bold">کیف بیمه</p>
            <Link to={R.insurance} className="text-xs text-oil-amber">
              جزئیات
            </Link>
          </div>
          {policy ? (
            <div className="mt-3 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="oil">{policy.insurer}</Badge>
                <Badge tone={policy.status === 'active' ? 'ok' : 'warn'}>
                  {policy.status === 'active' ? 'فعال' : 'نزدیک انقضا'}
                </Badge>
                <span className="text-xs text-muted">تا {fmtDate(policy.end, 'long')}</span>
              </div>
              <Progress value={(policy.used / policy.ceiling) * 100} />
              <div className="flex justify-between text-xs text-muted">
                <span>مصرف: {fmtMoney(policy.used)}</span>
                <span>سقف: {fmtMoney(policy.ceiling)}</span>
              </div>
              {openClaim ? (
                <Link
                  to={R.claim(openClaim.id)}
                  className="flex items-center justify-between rounded-xl bg-oil-cream px-3 py-2.5 text-sm"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="size-4 text-oil-amber" />
                    {openClaim.title}
                  </span>
                  <ChevronLeft className="size-4 text-muted" />
                </Link>
              ) : null}
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted">بیمه‌نامه‌ای ثبت نشده است.</p>
          )}
        </Card>

        <Card>
          <p className="font-bold">نوبت بعدی</p>
          {nextAppt ? (
            <div className="mt-3">
              <p className="text-sm">{fmtDate(nextAppt.start, 'long')}</p>
              <p className="mt-1 text-2xl font-black text-oil-amber">{fmtTime(nextAppt.start)}</p>
              <p className="mt-1 text-xs text-muted">
                {nextAppt.mode === 'video' ? 'ویزیت تصویری' : nextAppt.mode === 'phone' ? 'تلفنی' : 'حضوری'}
              </p>
              <Link to={R.healthTab('appointments')} className="mt-3 block">
                <Button size="sm" variant="secondary" block icon={<CalendarClock className="size-4" />}>
                  مدیریت نوبت‌ها
                </Button>
              </Link>
            </div>
          ) : (
            <div className="mt-3">
              <p className="text-sm text-muted">نوبت فعالی ندارید.</p>
              <Link to={R.healthBook} className="mt-3 block">
                <Button size="sm" block>
                  نوبت جدید
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>

      {missing.length > 0 ? (
        <Card className="mt-4 border border-warn/40 bg-warn/5">
          <p className="flex items-center gap-2 text-sm font-bold text-[#8a5a00]">
            <AlertTriangle className="size-4" /> مدارک ناقص خانواده
          </p>
          <ul className="mt-2 space-y-1 text-sm text-muted">
            {missing.map((m) => (
              <li key={m.id}>
                {m.fullName}: {m.missingDocs.map((d) => d.title).join('، ')}
              </li>
            ))}
          </ul>
          <Link to={R.family} className="mt-2 inline-block text-xs font-medium text-oil-amber">
            تکمیل مدارک
          </Link>
        </Card>
      ) : null}

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between">
            <p className="font-bold">ماموریت‌های نزدیک</p>
            <Link to={R.missions} className="text-xs text-oil-amber">
              همه
            </Link>
          </div>
          <div className="mt-3 space-y-3">
            {pendingMissions.map((m) => (
              <div key={m.id}>
                <div className="flex items-center justify-between text-sm">
                  <span>{m.title}</span>
                  <span className="text-xs text-oil-amber">+{faDigits(m.reward)}</span>
                </div>
                <Progress className="mt-1.5" value={(m.progress / m.target) * 100} />
              </div>
            ))}
            {pendingMissions.length === 0 ? (
              <p className="text-sm text-muted">همه ماموریت‌ها انجام شده‌اند.</p>
            ) : null}
          </div>
        </Card>

        <Card>
          <p className="font-bold">دسترسی سریع</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { to: R.claimNew, title: 'ثبت خسارت', icon: FileText },
              { to: R.welfare, title: 'رزرو اقامتگاه', icon: Palmtree },
              { to: R.financeTab('wallet'), title: 'کیف پول', icon: Wallet },
              { to: R.certificates, title: 'گواهی اداری', icon: FileText },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="flex min-h-[56px] items-center gap-2 rounded-xl bg-oil-cream px-3 text-sm hover:bg-oil-yellow/25"
              >
                <item.icon className="size-4 text-oil-amber" />
                {item.title}
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </Page>
  );
}
