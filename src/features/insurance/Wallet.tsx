import { Link } from 'react-router-dom';
import { Calculator, ChevronLeft, FilePlus2, ShieldCheck, ShoppingBag, Users } from 'lucide-react';
import type { Policy } from '../../contract/types';
import { R } from '../../contract/routes';
import { Async, Badge, Card, EmptyState, PageHeader, Progress } from '../../design/ui';
import { fmtDate, fmtMoney, faDigits } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';
import { LinkTile } from '../kit';

const KIND: Record<Policy['kind'], string> = {
  basic: 'بیمه پایه',
  supplementary: 'تکمیلی',
  life: 'عمر و سرمایه‌گذاری',
  accident: 'حوادث',
  travel: 'سفر',
  car: 'خودرو',
  home: 'منزل',
  ltc: 'مراقبت بلندمدت',
};

const STATUS: Record<Policy['status'], { label: string; tone: 'ok' | 'warn' | 'err' }> = {
  active: { label: 'فعال', tone: 'ok' },
  expiring: { label: 'نزدیک انقضا', tone: 'warn' },
  expired: { label: 'منقضی', tone: 'err' },
};

export function InsuranceWallet() {
  const policies = useApi(['insurance', 'policies'], () => api.insurance.policies());
  const list = policies.data ?? [];
  const ceiling = list.reduce((sum, p) => sum + p.ceiling, 0);
  const used = list.reduce((sum, p) => sum + p.used, 0);

  return (
    <Page>
      <PageHeader
        title="کیف بیمه"
        desc="همه بیمه‌نامه‌های شما و خانواده، در یک نگاه."
        action={
          <Link to={R.claimNew}>
            <Badge tone="oil">
              <FilePlus2 className="size-3.5" /> ثبت خسارت
            </Badge>
          </Link>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <Card>
          <p className="text-xs text-muted">سقف کل</p>
          <p className="mt-1.5 text-lg font-bold">{fmtMoney(ceiling)}</p>
        </Card>
        <Card>
          <p className="text-xs text-muted">مصرف‌شده</p>
          <p className="mt-1.5 text-lg font-bold text-warn">{fmtMoney(used)}</p>
        </Card>
        <Card>
          <p className="text-xs text-muted">مانده قابل استفاده</p>
          <p className="mt-1.5 text-lg font-bold text-ok">{fmtMoney(ceiling - used)}</p>
        </Card>
      </div>

      <Async loading={policies.isLoading} error={policies.error}>
        {list.length === 0 ? (
          <EmptyState
            title="بیمه‌نامه‌ای ثبت نشده"
            desc="با فعال‌سازی اشتراک، بیمه پایه و تکمیلی صندوق نفت برای شما صادر می‌شود."
            icon={<ShieldCheck />}
            action={
              <Link to={R.shop} className="mt-2 text-sm font-medium text-oil-amber">
                مشاهده محصولات بیمه
              </Link>
            }
          />
        ) : (
          <div className="space-y-3">
            {list.map((pol) => {
              const status = STATUS[pol.status];
              const pct = Math.round((pol.used / Math.max(1, pol.ceiling)) * 100);
              return (
                <Card key={pol.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="size-5 text-oil-amber" />
                      <p className="font-bold">{KIND[pol.kind]}</p>
                      <Badge tone={status.tone}>{status.label}</Badge>
                    </div>
                    <span className="text-xs text-muted">{pol.insurer}</span>
                  </div>
                  <p dir="ltr" className="mt-1 text-xs text-muted">
                    {pol.number} · {faDigits(pol.memberIds.length)} نفر
                  </p>
                  <Progress className="mt-3" value={pct} tone={pct > 85 ? 'warn' : 'oil'} />
                  <div className="mt-2 flex items-center justify-between text-xs text-muted">
                    <span>مصرف {fmtMoney(pol.used)}</span>
                    <span>سقف {fmtMoney(pol.ceiling)}</span>
                  </div>
                  <p className="mt-2 text-[11px] text-muted">
                    اعتبار تا {fmtDate(pol.end, 'long')} · قسط ماهانه {fmtMoney(pol.premiumMonthly)}
                  </p>
                </Card>
              );
            })}
          </div>
        )}
      </Async>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <LinkTile to={R.claims} title="خسارت‌ها" desc="پیگیری پرونده‌های باز و پرداخت‌شده" icon={<FilePlus2 className="size-4" />} />
        <LinkTile to={R.dependents} title="افراد تحت تکفل" desc="پوشش همسر، فرزند و والدین" icon={<Users className="size-4" />} />
        <LinkTile to={R.providers} title="مراکز طرف قرارداد" desc="بیمارستان، آزمایشگاه و داروخانه" icon={<ShieldCheck className="size-4" />} />
        <LinkTile to={R.calculator} title="ماشین‌حساب پوشش" desc="سهم بیمه و بیمار را پیش از مراجعه بدانید" icon={<Calculator className="size-4" />} />
        <LinkTile to={R.shop} title="فروشگاه بیمه" desc="محصولات تکمیلی با تخفیف گروهی" icon={<ShoppingBag className="size-4" />} />
        <Link to={R.claimNew} className="flex min-h-[64px] items-center gap-3 rounded-2xl bg-oil-black p-3.5 text-white">
          <span className="grid size-10 place-items-center rounded-xl bg-white/10">
            <FilePlus2 className="size-4" />
          </span>
          <span>
            <span className="block text-sm font-bold">ثبت خسارت تازه</span>
            <span className="block text-xs text-white/70">مدارک را بارگذاری کنید</span>
          </span>
          <ChevronLeft className="mr-auto size-4" />
        </Link>
      </div>
    </Page>
  );
}
