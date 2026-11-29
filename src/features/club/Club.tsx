import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Reward } from '../../contract/types';
import { R } from '../../contract/routes';
import { AXIS_LABELS } from '../../contract/nav';
import { Async, Badge, Button, Card, EmptyState, PageHeader, Progress, StatCard } from '../../design/ui';
import { faDigits, fmtDate, fmtNumber } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { useCurrentUser } from '../../app/useCurrentUser';
import { api } from '../../mock/api';

export function Club() {
  const { user } = useCurrentUser();
  const levels = useApi(['club', 'levels'], () => api.club.levels());
  const ledger = useApi(['club', 'ledger'], () => api.club.ledger());
  const [prize, setPrize] = useState('');
  const spin = useMut(() => api.club.spinWheel(), {
    invalidate: [['club', 'ledger']],
    onDone: (r) => setPrize(`${r.prize} (${faDigits(r.points)} امتیاز)`),
  });
  const points = user?.points ?? 0;
  const list = levels.data ?? [];
  const current = [...list].reverse().find((l) => points >= l.min) ?? list[0];
  const next = list.find((l) => l.min > points);
  const pct = next && current ? ((points - current.min) / (next.min - current.min)) * 100 : 100;

  return (
    <Page>
      <PageHeader
        title="باشگاه مشتریان"
        action={
          <div className="flex gap-2">
            <Link to={R.missions}><Button variant="secondary">ماموریت‌ها</Button></Link>
            <Link to={R.rewards}><Button>پاداش‌ها</Button></Link>
          </div>
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard title="امتیاز شما" value={fmtNumber(points)} />
        <StatCard title="سطح" value={current?.title ?? '—'} />
        <StatCard title="روز پیاپی" value={faDigits(user?.streak ?? 0)} />
      </div>
      <Card className="mt-4 space-y-2">
        <Async loading={levels.isLoading} error={levels.error} rows={1}>
          <Progress value={pct} />
          <p className="text-xs text-muted">
            {next ? `${fmtNumber(next.min - points)} امتیاز تا سطح «${next.title}»` : 'بالاترین سطح'}
          </p>
          {current ? <p className="text-xs">{current.perks.join(' · ')}</p> : null}
        </Async>
      </Card>
      <Card className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bold">گردونه شانس</p>
          <p className="text-xs text-muted">{prize || 'یک بار بچرخانید و امتیاز بگیرید.'}</p>
        </div>
        <Button loading={spin.isPending} onClick={() => spin.mutate()}>بچرخان</Button>
      </Card>
      <h2 className="mb-2 mt-5 text-base font-bold">آخرین امتیازها</h2>
      <Async loading={ledger.isLoading} error={ledger.error}>
        {(ledger.data ?? []).length === 0 ? (
          <EmptyState title="هنوز امتیازی ثبت نشده" />
        ) : (
          <div className="space-y-2">
            {(ledger.data ?? []).slice(0, 8).map((t) => (
              <Card key={t.id} className="flex items-center justify-between gap-2 p-3">
                <div>
                  <p className="text-sm">{t.reason}</p>
                  <p className="text-xs text-muted">{AXIS_LABELS[t.axis]} · {fmtDate(t.date)}</p>
                </div>
                <Badge tone={t.points >= 0 ? 'ok' : 'err'}>{t.points >= 0 ? '+' : '−'}{fmtNumber(Math.abs(t.points))}</Badge>
              </Card>
            ))}
          </div>
        )}
      </Async>
    </Page>
  );
}

export function Missions() {
  const q = useApi(['club', 'missions'], () => api.club.missions());
  const done = useMut((id: string) => api.club.completeMission(id), {
    invalidate: [['club', 'missions'], ['club', 'ledger']],
    success: 'ماموریت انجام شد.',
  });
  return (
    <Page className="max-w-3xl">
      <PageHeader title="ماموریت‌ها" desc="کارهای کوچک، امتیازهای بزرگ." />
      <Async loading={q.isLoading} error={q.error}>
        <div className="space-y-2">
          {(q.data ?? []).map((m) => (
            <Card key={m.id} className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="font-bold">{m.title}</p>
                <Badge tone="oil">+{fmtNumber(m.reward)}</Badge>
              </div>
              <Progress value={(m.progress / m.target) * 100} />
              <div className="flex items-center justify-between text-xs text-muted">
                <span>{AXIS_LABELS[m.axis]} · تا {fmtDate(m.deadline)}</span>
                {m.done ? (
                  <Badge tone="ok">انجام شد</Badge>
                ) : (
                  <Button size="sm" loading={done.isPending} onClick={() => done.mutate(m.id)}>ثبت انجام</Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export function Badges() {
  const q = useApi(['club', 'badges'], () => api.club.badges());
  return (
    <Page>
      <PageHeader title="نشان‌ها" />
      <Async loading={q.isLoading} error={q.error}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(q.data ?? []).map((b) => (
            <Card key={b.id} className={b.earnedAt ? '' : 'opacity-60'}>
              <p className="font-bold">{b.title}</p>
              <p className="text-xs text-muted">{b.desc}</p>
              <p className="mt-2 text-xs">{b.earnedAt ? `کسب شده ${fmtDate(b.earnedAt)}` : 'هنوز کسب نشده'}</p>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export function Leaderboard() {
  const q = useApi(['club', 'leaderboard'], () => api.club.leaderboard());
  return (
    <Page className="max-w-3xl">
      <PageHeader title="لیگ مناطق" />
      <Async loading={q.isLoading} error={q.error}>
        <h2 className="mb-2 font-bold">مناطق</h2>
        <div className="mb-5 space-y-2">
          {(q.data?.teams ?? []).map((t, i) => (
            <Card key={t.region} className="flex items-center justify-between p-3">
              <span>{faDigits(i + 1)}. {t.region} <span className="text-xs text-muted">({fmtNumber(t.members)} عضو)</span></span>
              <b>{fmtNumber(t.points)}</b>
            </Card>
          ))}
        </div>
        <h2 className="mb-2 font-bold">برترین‌ها</h2>
        <div className="space-y-2">
          {(q.data?.top ?? []).map((t, i) => (
            <Card key={t.name} className="flex items-center justify-between p-3">
              <span>{faDigits(i + 1)}. {t.name}</span>
              <b>{fmtNumber(t.points)}</b>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export function Rewards() {
  const q = useApi(['club', 'rewards'], () => api.club.rewards());
  const redeem = useMut((reward: Reward) => api.club.redeem(reward.id), {
    invalidate: [['club', 'rewards'], ['club', 'ledger']],
    success: (r) => `«${r.reward.title}» دریافت شد.`,
  });
  return (
    <Page>
      <PageHeader title="کاتالوگ پاداش" />
      <Async loading={q.isLoading} error={q.error}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(q.data ?? []).map((r) => (
            <Card key={r.id} className="space-y-2">
              <p className="font-bold">{r.title}</p>
              <p className="text-xs text-muted">{fmtNumber(r.cost)} امتیاز · موجودی {faDigits(r.stock)}</p>
              <Button block disabled={r.stock <= 0} loading={redeem.isPending} onClick={() => redeem.mutate(r)}>
                دریافت
              </Button>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}
