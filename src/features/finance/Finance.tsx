import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Bill, Benefit } from '../../contract/types';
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
  StatCard,
} from '../../design/ui';
import { faDigits, fmtDate, fmtMoney } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';
import { Tabs } from '../kit';

const TABS = [
  { key: 'payslips', label: 'فیش حقوقی', to: R.financeTab('payslips') },
  { key: 'benefits', label: 'مزایا', to: R.financeTab('benefits') },
  { key: 'loans', label: 'وام', to: R.financeTab('loans') },
  { key: 'wallet', label: 'کیف پول', to: R.financeTab('wallet') },
  { key: 'bills', label: 'قبض‌ها', to: R.financeTab('bills') },
];

const BENEFIT: Record<Benefit['status'], { label: string; tone: 'ok' | 'warn' | 'err' }> = {
  paid: { label: 'پرداخت شده', tone: 'ok' },
  pending: { label: 'در انتظار', tone: 'warn' },
  overdue: { label: 'معوق', tone: 'err' },
};

const BILL_LABEL: Record<Bill['kind'], string> = {
  electric: 'برق',
  water: 'آب',
  gas: 'گاز',
  phone: 'تلفن',
};

function Payslips() {
  const q = useApi(['finance', 'payslips'], () => api.finance.payslips());
  const [open, setOpen] = useState('');
  return (
    <Async loading={q.isLoading} error={q.error}>
      <div className="space-y-3">
        {(q.data ?? []).map((p) => (
          <Card key={p.id}>
            <button
              type="button"
              onClick={() => setOpen(open === p.id ? '' : p.id)}
              className="flex w-full flex-wrap items-center justify-between gap-2 text-right"
            >
              <span className="font-bold">{fmtDate(p.month, 'long')}</span>
              <span className="text-sm">خالص: {fmtMoney(p.net)}</span>
            </button>
            {open === p.id ? (
              <div className="mt-3 grid gap-4 border-t border-black/5 pt-3 sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-xs font-bold text-ok">مزایا</p>
                  {p.items.map((i) => (
                    <div key={i.title} className="flex justify-between py-1 text-xs">
                      <span className="text-muted">{i.title}</span>
                      <span>{fmtMoney(i.amount)}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="mb-1 text-xs font-bold text-err">کسورات</p>
                  {p.deductions.map((i) => (
                    <div key={i.title} className="flex justify-between py-1 text-xs">
                      <span className="text-muted">{i.title}</span>
                      <span>{fmtMoney(i.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </Card>
        ))}
      </div>
    </Async>
  );
}

function Benefits() {
  const q = useApi(['finance', 'benefits'], () => api.finance.benefits());
  return (
    <Async loading={q.isLoading} error={q.error}>
      <div className="space-y-2">
        {(q.data ?? []).map((b) => (
          <Card key={b.id} className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-bold">{b.title}</p>
              <p className="text-xs text-muted">سررسید {fmtDate(b.due, 'long')}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold">{fmtMoney(b.amount)}</span>
              <Badge tone={BENEFIT[b.status].tone}>{BENEFIT[b.status].label}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </Async>
  );
}

function Loans() {
  const products = useApi(['finance', 'loan-products'], () => api.finance.loanProducts());
  const loans = useApi(['finance', 'loans'], () => api.finance.loans());
  const [productId, setProductId] = useState('');
  const [amount, setAmount] = useState('');
  const [months, setMonths] = useState('12');
  const active = (products.data ?? []).find((p) => p.id === productId);
  const request = useMut(
    (d: { productId: string; amount: number; months: number }) => api.finance.requestLoan(d),
    { invalidate: [['finance', 'loans']], success: 'درخواست وام ثبت شد.' },
  );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Async loading={loans.isLoading} error={loans.error}>
        {(loans.data ?? []).length === 0 ? (
          <EmptyState title="وامی ندارید" desc="از فرم روبه‌رو درخواست دهید." />
        ) : (
          <div className="space-y-2">
            {(loans.data ?? []).map((l) => (
              <Card key={l.id}>
                <div className="flex items-center justify-between">
                  <p className="font-bold">
                    {products.data?.find((p) => p.id === l.productId)?.title ?? 'وام'}
                  </p>
                  <Badge tone={l.status === 'active' ? 'ok' : 'info'}>
                    {l.status === 'active' ? 'جاری' : l.status === 'requested' ? 'در انتظار' : 'تسویه'}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-muted">
                  مبلغ {fmtMoney(l.amount)} · قسط {fmtMoney(l.installment)} · {faDigits(l.paidMonths)} از{' '}
                  {faDigits(l.months)} ماه
                </p>
              </Card>
            ))}
          </div>
        )}
      </Async>
      <Card className="space-y-3">
        <p className="font-bold">درخواست وام</p>
        <Field label="محصول">
          <Select value={productId} onChange={(e) => setProductId(e.target.value)}>
            <option value="">انتخاب کنید…</option>
            {(products.data ?? []).map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </Select>
        </Field>
        {active ? (
          <p className="rounded-xl bg-oil-cream p-2 text-xs text-muted">
            سقف {fmtMoney(active.max)} · نرخ {faDigits(active.rate)}٪ · تا {faDigits(active.months)} ماه
          </p>
        ) : null}
        <Field label="مبلغ (تومان)">
          <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </Field>
        <Field label="مدت (ماه)">
          <Input type="number" value={months} onChange={(e) => setMonths(e.target.value)} />
        </Field>
        <Button
          block
          disabled={!productId || !amount}
          loading={request.isPending}
          onClick={() => request.mutate({ productId, amount: Number(amount), months: Number(months) })}
        >
          ثبت درخواست
        </Button>
      </Card>
    </div>
  );
}

function WalletTab() {
  const q = useApi(['finance', 'wallet'], () => api.finance.wallet());
  const [amount, setAmount] = useState('500000');
  const topUp = useMut((value: number) => api.finance.topUp(value), {
    invalidate: [['finance', 'wallet']],
    success: 'کیف پول شارژ شد.',
  });
  return (
    <div className="space-y-4">
      <Async loading={q.isLoading} error={q.error} rows={1}>
        <StatCard title="موجودی کیف پول" value={fmtMoney(q.data?.balance ?? 0)} />
      </Async>
      <Card className="flex flex-wrap items-end gap-2">
        <Field label="مبلغ شارژ (تومان)">
          <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </Field>
        <Button loading={topUp.isPending} onClick={() => topUp.mutate(Number(amount) || 0)}>
          شارژ
        </Button>
      </Card>
      <div className="space-y-2">
        {(q.data?.txs ?? []).map((t) => (
          <Card key={t.id} className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">{t.title}</p>
              <p className="text-xs text-muted">{fmtDate(t.date, 'long')}</p>
            </div>
            <span className={`text-sm font-bold ${t.kind === 'out' ? 'text-err' : 'text-ok'}`}>
              {t.kind === 'out' ? '−' : '+'}
              {fmtMoney(t.amount)}
            </span>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Bills() {
  const q = useApi(['finance', 'bills'], () => api.finance.bills());
  const pay = useMut((id: string) => api.finance.payBill(id), {
    invalidate: [['finance', 'bills']],
    success: 'قبض پرداخت شد.',
  });
  return (
    <Async loading={q.isLoading} error={q.error}>
      <div className="space-y-2">
        {(q.data ?? []).map((b) => (
          <Card key={b.id} className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold">قبض {BILL_LABEL[b.kind]}</p>
              <p className="text-xs text-muted">مهلت {fmtDate(b.due, 'long')}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold">{fmtMoney(b.amount)}</span>
              {b.paid ? (
                <Badge tone="ok">پرداخت شده</Badge>
              ) : (
                <Button size="sm" loading={pay.isPending} onClick={() => pay.mutate(b.id)}>
                  پرداخت
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Async>
  );
}

export function Finance() {
  const { tab = 'payslips' } = useParams();
  return (
    <Page>
      <PageHeader
        title="مالی"
        desc="فیش حقوقی، مزایا، وام، کیف پول و قبض‌ها."
        action={
          <Link to={R.discounts}>
            <Button variant="secondary">تخفیف و کش‌بک</Button>
          </Link>
        }
      />
      <Tabs items={TABS} active={tab} />
      {tab === 'benefits' ? <Benefits /> : tab === 'loans' ? <Loans /> : tab === 'wallet' ? <WalletTab /> : tab === 'bills' ? <Bills /> : <Payslips />}
    </Page>
  );
}
