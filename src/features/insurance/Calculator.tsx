import { useEffect, useState } from 'react';
import { Calculator as CalcIcon } from 'lucide-react';
import type { ClaimCategory } from '../../contract/types';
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

export function CoverageCalculator() {
  const policies = useApi(['insurance', 'policies'], () => api.insurance.policies());
  const [policyId, setPolicyId] = useState('');
  const [category, setCategory] = useState<ClaimCategory>('hospital');
  const [amount, setAmount] = useState('5000000');

  useEffect(() => {
    if (!policyId && policies.data?.length) setPolicyId(policies.data[0].id);
  }, [policyId, policies.data]);

  const estimate = useMut((input: { category: ClaimCategory; amount: number; policyId: string }) =>
    api.insurance.estimate(input),
  );
  const value = Number(amount.replace(/\D/g, '')) || 0;

  return (
    <Page className="max-w-3xl">
      <PageHeader title="ماشین‌حساب پوشش" desc="قبل از مراجعه بدانید بیمه چقدر و شما چقدر پرداخت می‌کنید." />
      <Async loading={policies.isLoading} error={policies.error}>
        <Card className="space-y-3">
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
            <Field label="نوع خدمت">
              <Select value={category} onChange={(e) => setCategory(e.target.value as ClaimCategory)}>
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <Field label="مبلغ فاکتور (تومان)" hint={value ? fmtMoney(value) : undefined}>
            <Input dir="ltr" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </Field>
          <Button
            block
            icon={<CalcIcon className="size-4" />}
            loading={estimate.isPending}
            disabled={!policyId || value <= 0}
            onClick={() => estimate.mutate({ category, amount: value, policyId })}
          >
            محاسبه
          </Button>
        </Card>

        {estimate.data ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Card className="bg-ok/5">
              <p className="text-xs text-muted">سهم بیمه</p>
              <p className="mt-1 text-xl font-black text-ok">{fmtMoney(estimate.data.covered)}</p>
              <p className="mt-1 text-xs text-muted">
                {faDigits(Math.round((estimate.data.covered / Math.max(1, value)) * 100))}٪ از فاکتور
              </p>
            </Card>
            <Card className="bg-warn/5">
              <p className="text-xs text-muted">سهم شما</p>
              <p className="mt-1 text-xl font-black text-[#8a5a00]">{fmtMoney(estimate.data.patient)}</p>
              <p className="mt-1 text-xs text-muted">{estimate.data.note}</p>
            </Card>
          </div>
        ) : null}
      </Async>
    </Page>
  );
}
