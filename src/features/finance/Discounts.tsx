import { useState } from 'react';
import { toast } from 'sonner';
import { Async, Badge, Card, Chip, EmptyState, PageHeader } from '../../design/ui';
import { faDigits } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';

const CATS = [
  { key: '', label: 'همه' },
  { key: 'grocery', label: 'خرید روزانه' },
  { key: 'pharmacy', label: 'داروخانه' },
  { key: 'clothing', label: 'پوشاک' },
  { key: 'travel', label: 'سفر' },
  { key: 'electronics', label: 'دیجیتال' },
  { key: 'restaurant', label: 'رستوران' },
  { key: 'education', label: 'آموزش' },
  { key: 'fuel', label: 'سوخت' },
];

export function Discounts() {
  const [cat, setCat] = useState('');
  const q = useApi(['finance', 'partners', cat], () =>
    api.finance.partners(cat ? { category: cat } : undefined),
  );
  return (
    <Page>
      <PageHeader title="تخفیف و کش‌بک" desc="همکاران طرف قرارداد باشگاه، با کد اختصاصی." />
      <div className="mb-4 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <Chip key={c.key} active={cat === c.key} onClick={() => setCat(c.key)}>
            {c.label}
          </Chip>
        ))}
      </div>
      <Async loading={q.isLoading} error={q.error}>
        {(q.data ?? []).length === 0 ? (
          <EmptyState title="همکاری در این دسته نیست" />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(q.data ?? []).map((p) => (
              <Card key={p.id} className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-bold">{p.brand}</p>
                  <Badge tone="oil">سطح {faDigits(p.minLevel)}</Badge>
                </div>
                <p className="text-xs text-muted">
                  {faDigits(p.discountPct)}٪ تخفیف · {faDigits(p.cashbackPct)}٪ کش‌بک · {p.city}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(p.code);
                    toast.success('کد کپی شد.');
                  }}
                  className="flex w-full items-center justify-between rounded-xl bg-oil-cream px-3 py-2 text-sm"
                >
                  <span className="text-xs text-muted">کد (کپی)</span>
                  <span className="font-bold" dir="ltr">
                    {p.code}
                  </span>
                </button>
              </Card>
            ))}
          </div>
        )}
      </Async>
    </Page>
  );
}
