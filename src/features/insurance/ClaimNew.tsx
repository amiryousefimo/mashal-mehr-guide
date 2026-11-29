import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, FilePlus2 } from 'lucide-react';
import type { ClaimCategory } from '../../contract/types';
import type { Api } from '../../contract/api';
import { R } from '../../contract/routes';
import { Async, Button, Card, Field, Input, PageHeader, Select } from '../../design/ui';
import { fmtMoney, faDigits } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';

const CATEGORIES: { value: ClaimCategory; label: string }[] = [
  { value: 'hospital', label: 'بستری' },
  { value: 'outpatient', label: 'سرپایی' },
  { value: 'dental', label: 'دندان‌پزشکی' },
  { value: 'optic', label: 'اپتیک' },
  { value: 'drug', label: 'دارو' },
  { value: 'lab', label: 'آزمایشگاه' },
  { value: 'physio', label: 'فیزیوتراپی' },
];

const DOCS = ['تصویر فاکتور', 'گزارش پزشک', 'تصویر کارت بیمه'];

export function ClaimNew() {
  const navigate = useNavigate();
  const policies = useApi(['insurance', 'policies'], () => api.insurance.policies());
  const members = useApi(['user', 'members'], () => api.user.members());

  const [policyId, setPolicyId] = useState('');
  const [memberId, setMemberId] = useState('');
  const [category, setCategory] = useState<ClaimCategory>('hospital');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [docs, setDocs] = useState<string[]>([DOCS[0]]);

  useEffect(() => {
    if (!policyId && policies.data?.length) setPolicyId(policies.data[0].id);
  }, [policyId, policies.data]);
  useEffect(() => {
    if (!memberId && members.data?.length) setMemberId(members.data[0].id);
  }, [memberId, members.data]);

  const estimate = useMut((input: { category: ClaimCategory; amount: number; policyId: string }) =>
    api.insurance.estimate(input),
  );
  const submit = useMut(
    (input: Parameters<Api['insurance']['submitClaim']>[0]) => api.insurance.submitClaim(input),
    {
      invalidate: [['insurance', 'claims']],
      success: 'خسارت ثبت شد.',
      onDone: (claim) => navigate(R.claim(claim.id)),
    },
  );

  const amountValue = Number(amount.replace(/\D/g, '')) || 0;
  const ready = Boolean(policyId && memberId && title.trim() && amountValue > 0);

  return (
    <Page>
      <PageHeader title="ثبت خسارت" desc="فرم را کامل کنید؛ سهم بیمه پیش از ارسال محاسبه می‌شود." />
      <Async loading={policies.isLoading || members.isLoading} error={policies.error ?? members.error}>
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="space-y-3 lg:col-span-2">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="بیمه‌نامه">
                <Select value={policyId} onChange={(e) => setPolicyId(e.target.value)}>
                  {(policies.data ?? []).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.insurer} — {p.number}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="بیمه‌شده">
                <Select value={memberId} onChange={(e) => setMemberId(e.target.value)}>
                  {(members.data ?? []).map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.fullName}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="نوع خدمت">
                <Select value={category} onChange={(e) => setCategory(e.target.value as ClaimCategory)}>
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="تاریخ خدمت">
                <Input dir="ltr" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </Field>
            </div>
            <Field label="عنوان / شرح خدمت">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثلاً: آندوسکوپی — بیمارستان نفت اهواز"
              />
            </Field>
            <Field label="مبلغ فاکتور (تومان)" hint={amountValue ? fmtMoney(amountValue) : undefined}>
              <Input
                dir="ltr"
                inputMode="numeric"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="4500000"
              />
            </Field>
            <div>
              <p className="mb-1.5 text-xs font-medium">مدارک همراه</p>
              <div className="flex flex-wrap gap-2">
                {DOCS.map((doc) => {
                  const on = docs.includes(doc);
                  return (
                    <button
                      key={doc}
                      type="button"
                      onClick={() => setDocs(on ? docs.filter((d) => d !== doc) : [...docs, doc])}
                      className={
                        on
                          ? 'rounded-full bg-oil-yellow/30 px-3 py-2 text-xs font-medium text-[#8a5a00]'
                          : 'rounded-full bg-white px-3 py-2 text-xs text-ink hairline'
                      }
                    >
                      {doc}
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>

          <div className="space-y-3">
            <Card>
              <p className="flex items-center gap-2 font-bold">
                <Calculator className="size-4 text-oil-amber" /> برآورد پوشش
              </p>
              <Button
                className="mt-3"
                size="sm"
                variant="secondary"
                block
                loading={estimate.isPending}
                disabled={!policyId || amountValue <= 0}
                onClick={() => estimate.mutate({ category, amount: amountValue, policyId })}
              >
                محاسبه سهم
              </Button>
              {estimate.data ? (
                <div className="mt-3 space-y-1 text-sm">
                  <p className="flex justify-between">
                    <span className="text-muted">سهم بیمه</span>
                    <span className="font-bold text-ok">{fmtMoney(estimate.data.covered)}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-muted">سهم شما</span>
                    <span className="font-bold">{fmtMoney(estimate.data.patient)}</span>
                  </p>
                  <p className="mt-2 text-[11px] leading-5 text-muted">{estimate.data.note}</p>
                </div>
              ) : null}
            </Card>
            <Button
              block
              size="lg"
              icon={<FilePlus2 className="size-4" />}
              disabled={!ready}
              loading={submit.isPending}
              onClick={() =>
                submit.mutate({
                  policyId,
                  memberId,
                  category,
                  title: title.trim(),
                  amount: amountValue,
                  date: new Date(date).toISOString(),
                  docs,
                })
              }
            >
              ارسال درخواست
            </Button>
            <p className="text-center text-[11px] leading-5 text-muted">
              {faDigits(docs.length)} مدرک انتخاب شده است. این فرم نمایشی است و سند واقعی بارگذاری نمی‌شود.
            </p>
          </div>
        </div>
      </Async>
    </Page>
  );
}
