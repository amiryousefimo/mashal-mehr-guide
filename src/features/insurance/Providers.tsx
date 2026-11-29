import { useState } from 'react';
import { MapPin, Phone, Star } from 'lucide-react';
import type { Provider } from '../../contract/types';
import { Async, Badge, Card, Chip, EmptyState, PageHeader, Select } from '../../design/ui';
import { faDigits } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';

const KIND: Record<Provider['kind'], string> = {
  hospital: 'بیمارستان',
  clinic: 'درمانگاه',
  pharmacy: 'داروخانه',
  lab: 'آزمایشگاه',
  imaging: 'تصویربرداری',
  dentist: 'دندان‌پزشکی',
  physio: 'فیزیوتراپی',
};

export function Providers() {
  const [kind, setKind] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const query = useApi(['insurance', 'providers', kind, city], () =>
    api.insurance.providers({ kind: kind || undefined, city: city || undefined }),
  );
  const all = useApi(['insurance', 'providers', 'all'], () => api.insurance.providers());
  const cities = Array.from(new Set((all.data ?? []).map((p) => p.city)));

  return (
    <Page>
      <PageHeader title="مراکز طرف قرارداد" desc="بیمارستان، درمانگاه، آزمایشگاه و داروخانه‌های همکار." />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip active={!kind} onClick={() => setKind('')}>
          همه
        </Chip>
        {(Object.keys(KIND) as Provider['kind'][]).map((k) => (
          <Chip key={k} active={kind === k} onClick={() => setKind(kind === k ? '' : k)}>
            {KIND[k]}
          </Chip>
        ))}
        <Select
          className="mr-auto w-40"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          aria-label="شهر"
        >
          <option value="">همه شهرها</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </div>

      <Async loading={query.isLoading} error={query.error}>
        {(query.data ?? []).length === 0 ? (
          <EmptyState title="مرکزی پیدا نشد" desc="فیلترها را تغییر دهید." />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {(query.data ?? []).map((p) => (
              <Card key={p.id}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold">{p.name}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {KIND[p.kind]} · {p.city}
                    </p>
                  </div>
                  <span className="flex items-center gap-1 rounded-full bg-oil-cream px-2 py-1 text-xs text-[#8a5a00]">
                    <Star className="size-3.5" /> {faDigits(p.rating.toFixed(1))}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.oilOwned ? <Badge tone="oil">زیرمجموعه نفت</Badge> : null}
                  {p.acceptsSupplementary ? <Badge tone="ok">تکمیلی</Badge> : null}
                </div>
                <p className="mt-2 flex items-start gap-1.5 text-xs text-muted">
                  <MapPin className="mt-0.5 size-3.5 shrink-0" /> {p.address}
                </p>
                <a dir="ltr" href={`tel:${p.phone}`} className="mt-1.5 flex items-center gap-1.5 text-xs text-info">
                  <Phone className="size-3.5" /> {faDigits(p.phone)}
                </a>
              </Card>
            ))}
          </div>
        )}
      </Async>
    </Page>
  );
}
