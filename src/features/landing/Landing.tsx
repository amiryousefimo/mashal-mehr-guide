import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Flame,
  HeartPulse,
  Palmtree,
  ShieldCheck,
  Sparkles,
  Wallet,
  Users,
} from 'lucide-react';
import { CONFIG } from '../../contract/config';
import { R } from '../../contract/routes';
import { Badge, Button, Card } from '../../design/ui';
import { faDigits, fmtNumber } from '../../design/lib/format';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';

const PILLARS = [
  { icon: ShieldCheck, title: 'بیمه تکمیلی شفاف', desc: 'سقف، مصرف و خسارت را لحظه‌ای ببینید.', to: R.insurance },
  { icon: HeartPulse, title: 'سلامت خانواده', desc: 'نسخه، آزمایش، نوبت و یادآور دارو.', to: R.health },
  { icon: Palmtree, title: 'رفاه و سفر', desc: 'اقامتگاه، تور و خدمات منزل با نرخ یارانه‌ای.', to: R.welfare },
  { icon: Wallet, title: 'مالی و خدمات اداری', desc: 'فیش حقوقی، وام، کیف پول و گواهی.', to: R.finance },
  { icon: Flame, title: 'باشگاه و امتیاز', desc: 'ماموریت، نشان و پاداش برای هر عضو خانواده.', to: R.club },
] as const;

export function Landing() {
  const stats = useApi(['content', 'stats'], () => api.content.stats());
  const plans = useApi(['content', 'plans'], () => api.content.plans());
  const faqs = useApi(['content', 'faqs'], () => api.content.faqs());

  return (
    <div>
      <section className="oil-bg">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-xs font-medium">
            <ShieldCheck className="size-4" /> {CONFIG.APP_TITLE}
          </span>
          <h1 className="mt-5 text-3xl font-black leading-tight text-oil-black sm:text-5xl">
            {CONFIG.APP_NAME}؛ {CONFIG.SLOGAN}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-oil-black/80 sm:text-base">
            بیمه تکمیلی شفاف، سلامت خانواده، رفاه و سفر، خدمات اداری و امتیاز — همه در یک اپ فارسی.
            مکمل سامانه سما و صندوق، نه جایگزین آن‌ها.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to={R.login}>
              <Button size="lg" icon={<Flame className="size-4" />}>
                ورود به نسخه نمایشی
              </Button>
            </Link>
            <Link to={R.plans}>
              <Button size="lg" variant="dark" icon={<ArrowLeft className="size-4" />}>
                مشاهده اشتراک‌ها
              </Button>
            </Link>
          </div>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'عضو باشگاه', value: stats.data?.members },
              { label: 'مرکز درمانی', value: stats.data?.providers },
              { label: 'اقامتگاه رفاهی', value: stats.data?.centers },
              { label: 'فروشگاه همکار', value: stats.data?.partners },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/80 px-3 py-3 backdrop-blur">
                <p className="text-lg font-black text-oil-black">
                  {item.value === undefined ? '—' : fmtNumber(item.value)}
                </p>
                <p className="text-[11px] text-oil-black/70">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-lg font-black sm:text-xl">پنج محور، یک همراه</h2>
        <p className="mt-1 text-sm text-muted">هر خدمت یک مسیر روشن دارد؛ بدون تماس تلفنی و بدون کاغذبازی.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <Link key={p.title} to={p.to} className="group">
              <Card className="h-full transition group-hover:shadow-lift">
                <span className="grid size-11 place-items-center rounded-xl bg-oil-cream text-oil-amber">
                  <p.icon className="size-5" />
                </span>
                <p className="mt-3 font-bold">{p.title}</p>
                <p className="mt-1 text-sm text-muted">{p.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-oil-amber">
                  ورود به بخش <ArrowLeft className="size-3.5" />
                </span>
              </Card>
            </Link>
          ))}
          <Card className="flex flex-col justify-between bg-oil-black text-white">
            <div>
              <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-oil-yellow">
                <Sparkles className="size-5" />
              </span>
              <p className="mt-3 font-bold">دستیار مهریار</p>
              <p className="mt-1 text-sm text-white/70">
                به زبان خودت بپرس؛ مهریار راهنمایی می‌کند و در صورت نیاز تیکت انسانی می‌سازد.
              </p>
            </div>
            <Link to={R.assistant} className="mt-4">
              <Button variant="primary" size="sm" block>
                گفتگو با مهریار
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-black sm:text-xl">اشتراک‌ها</h2>
              <p className="mt-1 text-sm text-muted">رایگان شروع کنید؛ خانواده بزرگ‌تر، مزایای بیشتر.</p>
            </div>
            <Link to={R.plans} className="text-sm font-medium text-oil-amber">
              مقایسه کامل
            </Link>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {(plans.data ?? []).map((plan) => (
              <Card key={plan.id} className={plan.highlight ? 'ring-2 ring-oil-yellow' : undefined}>
                <div className="flex items-center justify-between">
                  <p className="font-bold">{plan.title}</p>
                  {plan.highlight ? <Badge tone="oil">پیشنهاد ما</Badge> : null}
                </div>
                <p className="mt-3 text-2xl font-black">
                  {plan.priceMonthly === 0 ? 'رایگان' : fmtNumber(plan.priceMonthly)}
                  {plan.priceMonthly > 0 ? (
                    <span className="text-xs font-normal text-muted"> تومان / ماه</span>
                  ) : null}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {plan.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-ok">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12">
        <h2 className="text-lg font-black sm:text-xl">پرسش‌های پرتکرار</h2>
        <div className="mt-4 space-y-2">
          {(faqs.data ?? []).slice(0, 6).map((f) => (
            <details key={f.id} className="card-surface px-4 py-3">
              <summary className="cursor-pointer list-none text-sm font-bold marker:hidden">
                {f.q}
              </summary>
              <p className="mt-2 text-sm leading-6 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="grid gap-4 rounded-3xl bg-oil-black p-6 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
          <div>
            <p className="text-lg font-black sm:text-xl">
              {faDigits(18_000)} خانواده نفت، یک باشگاه
            </p>
            <p className="mt-1 text-sm text-white/70">
              کارکنان، بازنشستگان و خانواده‌ها؛ با یک حساب، همه خدمات.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to={R.login}>
              <Button icon={<Users className="size-4" />}>شروع کنید</Button>
            </Link>
            <Link to={R.support}>
              <Button variant="secondary" icon={<Building2 className="size-4" />}>
                پشتیبانی
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
