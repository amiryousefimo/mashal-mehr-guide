import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Paperclip, ShieldAlert, Upload } from 'lucide-react';
import type { ClaimStatus } from '../../contract/types';
import { R } from '../../contract/routes';
import { Async, Badge, Button, Card, PageHeader, Textarea } from '../../design/ui';
import { fmtDate, fmtMoney } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';
import { KV, useMembers } from '../kit';

const STATUS: Record<ClaimStatus, { label: string; tone: 'ok' | 'warn' | 'err' | 'info' | 'neutral' | 'oil' }> = {
  submitted: { label: 'ثبت‌شده', tone: 'info' },
  reviewing: { label: 'در بررسی', tone: 'oil' },
  needs_docs: { label: 'نیاز به مدرک', tone: 'warn' },
  approved: { label: 'تأییدشده', tone: 'ok' },
  paid: { label: 'پرداخت‌شده', tone: 'ok' },
  rejected: { label: 'رد‌شده', tone: 'err' },
  appealed: { label: 'اعتراض ثبت‌شده', tone: 'info' },
};

const CATEGORY: Record<string, string> = {
  hospital: 'بستری',
  outpatient: 'سرپایی',
  dental: 'دندان‌پزشکی',
  optic: 'اپتیک',
  drug: 'دارو',
  lab: 'آزمایشگاه',
  physio: 'فیزیوتراپی',
};

export function ClaimDetail() {
  const { id = '' } = useParams();
  const claim = useApi(['insurance', 'claim', id], () => api.insurance.claim(id), { enabled: Boolean(id) });
  const { name } = useMembers();
  const [appeal, setAppeal] = useState('');

  const upload = useMut((name: string) => api.insurance.uploadDoc(id, name), {
    invalidate: [['insurance', 'claim', id], ['insurance', 'claims']],
    success: 'مدرک بارگذاری شد.',
  });
  const sendAppeal = useMut((text: string) => api.insurance.appeal(id, text), {
    invalidate: [['insurance', 'claim', id], ['insurance', 'claims']],
    success: 'اعتراض شما ثبت شد.',
    onDone: () => setAppeal(''),
  });

  const c = claim.data;

  return (
    <Page>
      <PageHeader
        title={c?.title ?? 'پیگیری خسارت'}
        desc={c ? `${c.id} · کد رهگیری ${c.tracking}` : undefined}
        action={
          <Link to={R.claims} className="inline-flex items-center gap-1 text-sm text-oil-amber">
            <ArrowRight className="size-4" /> همه خسارت‌ها
          </Link>
        }
      />
      <Async loading={claim.isLoading} error={claim.error}>
        {c ? (
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="space-y-3 lg:col-span-2">
              <Card>
                <div className="flex items-center justify-between">
                  <p className="font-bold">وضعیت پرونده</p>
                  <Badge tone={STATUS[c.status].tone}>{STATUS[c.status].label}</Badge>
                </div>
                <ol className="mt-4 space-y-4">
                  {c.steps.map((step, index) => (
                    <li key={`${step.status}-${index}`} className="flex gap-3">
                      <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-oil-yellow/30 text-[11px] font-bold text-[#8a5a00]">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{STATUS[step.status].label}</p>
                        <p className="text-xs text-muted">{step.note}</p>
                        <p className="mt-0.5 text-[11px] text-muted">{fmtDate(step.date, 'long')}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Card>

              {c.status === 'rejected' ? (
                <Card className="border border-err/30 bg-err/5">
                  <p className="flex items-center gap-2 text-sm font-bold text-err">
                    <ShieldAlert className="size-4" /> دلیل رد شدن
                  </p>
                  <p className="mt-1.5 text-sm text-muted">{c.rejectReason ?? 'دلیل ثبت نشده است.'}</p>
                  <div className="mt-3 space-y-2">
                    <Textarea
                      value={appeal}
                      onChange={(e) => setAppeal(e.target.value)}
                      placeholder="توضیح دهید چرا این تصمیم را نمی‌پذیرید…"
                    />
                    <Button
                      size="sm"
                      variant="dark"
                      loading={sendAppeal.isPending}
                      disabled={appeal.trim().length < 5}
                      onClick={() => sendAppeal.mutate(appeal.trim())}
                    >
                      ثبت اعتراض
                    </Button>
                  </div>
                </Card>
              ) : null}
            </div>

            <div className="space-y-3">
              <Card>
                <p className="font-bold">جزئیات</p>
                <div className="mt-2">
                  <KV label="بیمه‌شده" value={name(c.memberId)} />
                  <KV label="نوع خدمت" value={CATEGORY[c.category]} />
                  <KV label="مبلغ درخواستی" value={fmtMoney(c.requested)} />
                  <KV label="مبلغ تأییدشده" value={c.approved ? fmtMoney(c.approved) : 'در انتظار'} />
                </div>
              </Card>
              <Card>
                <p className="flex items-center gap-2 font-bold">
                  <Paperclip className="size-4 text-oil-amber" /> مدارک
                </p>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {c.docs.map((doc) => (
                    <li key={doc} className="flex items-center gap-1.5">
                      <Paperclip className="size-3.5" /> {doc}
                    </li>
                  ))}
                  {c.docs.length === 0 ? <li>مدرکی بارگذاری نشده است.</li> : null}
                </ul>
                <Button
                  className="mt-3"
                  size="sm"
                  variant="secondary"
                  block
                  icon={<Upload className="size-4" />}
                  loading={upload.isPending}
                  onClick={() => upload.mutate(`تصویر-${c.docs.length + 1}.jpg`)}
                >
                  افزودن مدرک نمونه
                </Button>
              </Card>
            </div>
          </div>
        ) : null}
      </Async>
    </Page>
  );
}
