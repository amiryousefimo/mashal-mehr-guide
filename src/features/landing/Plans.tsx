import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, CreditCard, ShieldCheck } from 'lucide-react';
import { R } from '../../contract/routes';
import { Async, Badge, Button, Card, PageHeader } from '../../design/ui';
import { fmtNumber } from '../../design/lib/format';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';
import type { Plan, PlanId } from '../../contract/types';

export function Plans() {
  const [period, setPeriod] = useState<'m' | 'y'>('m');
  const plans = useApi(['content', 'plans'], () => api.content.plans());

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <PageHeader
        title="اشتراک‌ها"
        desc="پلن رایگان همیشه فعال است. ارتقا در نسخه نمایشی پرداخت واقعی ندارد."
        action={
          <div className="flex rounded-xl bg-white p-1 hairline">
            {(['m', 'y'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`h-9 rounded-lg px-3 text-sm ${
                  period === p ? 'bg-oil-yellow font-bold' : 'text-muted'
                }`}
              >
                {p === 'm' ? 'ماهانه' : 'سالانه (۲ ماه هدیه)'}
              </button>
            ))}
          </div>
        }
      />
      <Async loading={plans.isLoading} error={plans.error}>
        <div className="grid gap-4 md:grid-cols-3">
          {(plans.data ?? []).map((plan) => (
            <PlanCard key={plan.id} plan={plan} period={period} />
          ))}
        </div>
      </Async>
      <div className="mt-6 rounded-2xl bg-white p-4 text-xs leading-6 text-muted hairline">
        <p className="flex items-center gap-1.5 font-bold text-ink">
          <ShieldCheck className="size-4 text-oil-amber" /> یادآوری مهم
        </p>
        مشعل‌مهر مکمل سامانه سما و صندوق بیمه اجتماعی است، نه جایگزین آن. همه داده‌های این صفحه
        ساختگی است و هیچ پرداخت واقعی انجام نمی‌شود.
      </div>
    </div>
  );
}

function PlanCard({ plan, period }: { plan: Plan; period: 'm' | 'y' }) {
  const price = period === 'm' ? plan.priceMonthly : plan.priceYearly;
  return (
    <Card className={plan.highlight ? 'ring-2 ring-oil-yellow' : undefined}>
      <div className="flex items-center justify-between">
        <p className="font-bold">{plan.title}</p>
        {plan.highlight ? <Badge tone="oil">پیشنهاد ما</Badge> : null}
      </div>
      <p className="mt-3 text-2xl font-black">
        {price === 0 ? 'رایگان' : fmtNumber(price)}
        {price > 0 ? (
          <span className="text-xs font-normal text-muted">
            {' '}
            تومان / {period === 'm' ? 'ماه' : 'سال'}
          </span>
        ) : null}
      </p>
      <ul className="mt-4 space-y-2 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-muted">
            <Check className="mt-0.5 size-4 shrink-0 text-ok" /> {f}
          </li>
        ))}
      </ul>
      {price > 0 ? (
        <Link to={R.checkout(plan.id)} className="mt-5 block">
          <Button block variant={plan.highlight ? 'primary' : 'dark'}>
            انتخاب {plan.title}
          </Button>
        </Link>
      ) : (
        <Link to={R.login} className="mt-5 block">
          <Button block variant="secondary">
            شروع رایگان
          </Button>
        </Link>
      )}
    </Card>
  );
}

export function Checkout() {
  const { planId } = useParams();
  const navigate = useNavigate();
  const plans = useApi(['content', 'plans'], () => api.content.plans());
  const plan = (plans.data ?? []).find((p) => p.id === planId);
  const [period, setPeriod] = useState<'m' | 'y'>('m');
  const [done, setDone] = useState<string | null>(null);

  const pay = useMut(
    (id: PlanId, p: 'm' | 'y') => api.billing.checkout(id, p),
    {
      success: 'پرداخت نمایشی با موفقیت انجام شد.',
      invalidate: [['content', 'plans'], ['auth']],
      onDone: (r) => setDone(r.ref),
    },
  );

  if (!plan && !plans.isLoading) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="font-bold">این اشتراک پیدا نشد.</p>
        <Link to={R.plans} className="mt-3 inline-block text-sm text-oil-amber">
          بازگشت به فهرست اشتراک‌ها
        </Link>
      </div>
    );
  }

  const price = plan ? (period === 'm' ? plan.priceMonthly : plan.priceYearly) : 0;

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <PageHeader title="پرداخت نمایشی" desc="هیچ کارت بانکی واقعی شارژ نمی‌شود." />
      {done ? (
        <Card className="text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-ok/10 text-ok">
            <Check className="size-7" />
          </span>
          <p className="mt-3 text-lg font-black">اشتراک فعال شد</p>
          <p className="mt-1 text-sm text-muted">کد پیگیری نمایشی: {done}</p>
          <Button className="mt-5" block onClick={() => navigate(R.app)}>
            ورود به باشگاه
          </Button>
        </Card>
      ) : (
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted">اشتراک</span>
            <span className="font-bold">{plan?.title}</span>
          </div>
          <div className="flex gap-2">
            {(['m', 'y'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`h-10 flex-1 rounded-xl text-sm hairline ${
                  period === p ? 'bg-oil-yellow font-bold' : 'bg-white'
                }`}
              >
                {p === 'm' ? 'ماهانه' : 'سالانه'}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between border-t pt-3">
            <span className="text-sm text-muted">مبلغ قابل پرداخت</span>
            <span className="text-xl font-black">{fmtNumber(price)} تومان</span>
          </div>
          <Button
            block
            loading={pay.isPending}
            icon={<CreditCard className="size-4" />}
            onClick={() => plan && pay.mutate(plan.id, period)}
          >
            پرداخت نمایشی
          </Button>
          <Link to={R.plans} className="flex items-center justify-center gap-1 text-xs text-muted">
            <ArrowLeft className="size-3.5" /> بازگشت
          </Link>
        </Card>
      )}
    </div>
  );
}

