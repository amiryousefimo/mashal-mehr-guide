import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, FilePlus2, Inbox } from 'lucide-react';
import type { Claim, ClaimStatus } from '../../contract/types';
import { R } from '../../contract/routes';
import { Async, Badge, Card, Chip, EmptyState, PageHeader } from '../../design/ui';
import { fmtDate, fmtMoney } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';
import { useMembers } from '../kit';

const STATUS: Record<ClaimStatus, { label: string; tone: 'ok' | 'warn' | 'err' | 'info' | 'neutral' | 'oil' }> = {
  submitted: { label: 'ثبت‌شده', tone: 'info' },
  reviewing: { label: 'در بررسی', tone: 'oil' },
  needs_docs: { label: 'نیاز به مدرک', tone: 'warn' },
  approved: { label: 'تأییدشده', tone: 'ok' },
  paid: { label: 'پرداخت‌شده', tone: 'ok' },
  rejected: { label: 'رد‌شده', tone: 'err' },
  appealed: { label: 'اعتراض ثبت‌شده', tone: 'info' },
};

const OPEN: ClaimStatus[] = ['submitted', 'reviewing', 'needs_docs', 'appealed'];

export function Claims() {
  const claims = useApi(['insurance', 'claims'], () => api.insurance.claims());
  const { name } = useMembers();
  const [filter, setFilter] = useState<'all' | 'open' | 'done'>('all');

  const list = (claims.data ?? []).filter((c) =>
    filter === 'all' ? true : filter === 'open' ? OPEN.includes(c.status) : !OPEN.includes(c.status),
  );

  return (
    <Page>
      <PageHeader
        title="خسارت‌ها"
        desc="از ثبت تا پرداخت، مسیر هر پرونده را ببینید."
        action={
          <Link to={R.claimNew}>
            <Badge tone="oil">
              <FilePlus2 className="size-3.5" /> ثبت خسارت
            </Badge>
          </Link>
        }
      />

      <div className="mb-4 flex gap-2">
        {(
          [
            ['all', 'همه'],
            ['open', 'باز'],
            ['done', 'بسته‌شده'],
          ] as const
        ).map(([key, label]) => (
          <Chip key={key} active={filter === key} onClick={() => setFilter(key)}>
            {label}
          </Chip>
        ))}
      </div>

      <Async loading={claims.isLoading} error={claims.error}>
        {list.length === 0 ? (
          <EmptyState title="پرونده‌ای نیست" desc="در این دسته خسارتی ثبت نشده است." icon={<Inbox />} />
        ) : (
          <div className="space-y-2">
            {list.map((c: Claim) => {
              const s = STATUS[c.status];
              return (
                <Link key={c.id} to={R.claim(c.id)} className="block">
                  <Card className="transition hover:bg-oil-cream/40">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold">{c.title}</p>
                      <Badge tone={s.tone}>{s.label}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {c.id} · {name(c.memberId)} · {fmtDate(c.steps[0]?.date ?? '', 'long')}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-sm">
                      <span>درخواستی: {fmtMoney(c.requested)}</span>
                      {c.approved ? (
                        <span className="text-ok">تأیید: {fmtMoney(c.approved)}</span>
                      ) : (
                        <ChevronLeft className="size-4 text-muted" />
                      )}
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </Async>
    </Page>
  );
}
