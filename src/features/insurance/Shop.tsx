import { Check, ShoppingBag } from 'lucide-react';
import { Async, Badge, Card, PageHeader } from '../../design/ui';
import { fmtMoney, faDigits } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';

export function InsuranceShop() {
  const products = useApi(['insurance', 'products'], () => api.insurance.products());

  return (
    <Page>
      <PageHeader
        title="فروشگاه بیمه"
        desc="محصولات تکمیلی با تخفیف گروهی خانواده نفت."
        action={<Badge tone="oil">پرداخت نمایشی</Badge>}
      />
      <Async loading={products.isLoading} error={products.error}>
        <div className="grid gap-3 md:grid-cols-2">
          {(products.data ?? []).map((p) => (
            <Card key={p.id} className="flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold">{p.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{p.insurer}</p>
                </div>
                <ShoppingBag className="size-5 text-oil-amber" />
              </div>
              <ul className="mt-3 flex-1 space-y-1.5 text-sm">
                {p.coverage.map((c) => (
                  <li key={c} className="flex items-start gap-1.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-ok" /> {c}
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-end justify-between border-t border-black/5 pt-3">
                <div>
                  <p className="text-lg font-black">{fmtMoney(p.priceMonthly)}</p>
                  <p className="text-[11px] text-muted">در ماه</p>
                </div>
                {p.groupDiscountPct > 0 ? (
                  <Badge tone="ok">{faDigits(p.groupDiscountPct)}٪ تخفیف گروهی</Badge>
                ) : null}
              </div>
            </Card>
          ))}
        </div>
      </Async>
      <p className="mt-4 text-center text-[11px] leading-5 text-muted">
        برای فعال‌سازی، با شماره ۱۴۹۰ تماس بگیرید. این فروشگاه در نسخه نمایشی پرداخت واقعی ندارد.
      </p>
    </Page>
  );
}
