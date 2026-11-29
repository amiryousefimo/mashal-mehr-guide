import { useState } from 'react';
import { ChevronDown, Scale } from 'lucide-react';
import { Async, Card, EmptyState, PageHeader } from '../../design/ui';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';

export function Legal() {
  const q = useApi(['services', 'legal'], () => api.services.legal());
  const [open, setOpen] = useState('');
  const [faq, setFaq] = useState('');

  return (
    <Page className="max-w-3xl">
      <PageHeader
        title="مشاوره حقوقی"
        desc="راهنمای حقوقی کارکنان و بازنشستگان صنعت نفت."
      />
      <Async loading={q.isLoading} error={q.error}>
        {(q.data ?? []).length === 0 ? (
          <EmptyState title="مقاله‌ای ثبت نشده" />
        ) : (
          <div className="space-y-3">
            {(q.data ?? []).map((a) => (
              <Card key={a.id} className="space-y-2">
                <button
                  type="button"
                  onClick={() => setOpen(open === a.id ? '' : a.id)}
                  className="flex w-full items-center justify-between gap-2 text-right"
                >
                  <span className="flex items-center gap-2 font-bold">
                    <Scale className="size-4 text-oil-amber" /> {a.title}
                  </span>
                  <ChevronDown
                    className={`size-4 shrink-0 transition ${open === a.id ? 'rotate-180' : ''}`}
                  />
                </button>
                <p className="text-xs text-muted">{a.category}</p>
                {open === a.id ? (
                  <p className="border-t border-black/5 pt-3 text-sm leading-6">{a.body}</p>
                ) : null}
              </Card>
            ))}
          </div>
        )}
      </Async>

      <div className="mt-4 space-y-2">
        {(q.data ?? []).flatMap((a) =>
          a.faq.map((f) => (
            <Card key={`${a.id}-${f.q}`} className="p-3">
              <button
                type="button"
                onClick={() => setFaq(faq === f.q ? '' : f.q)}
                className="flex w-full items-center justify-between gap-2 text-right text-sm font-medium"
              >
                {f.q}
                <ChevronDown className={`size-4 shrink-0 ${faq === f.q ? 'rotate-180' : ''}`} />
              </button>
              {faq === f.q ? <p className="mt-2 text-sm text-muted">{f.a}</p> : null}
            </Card>
          )),
        )}
      </div>
      <p className="mt-4 text-xs text-muted">
        این مطالب راهنمای عمومی است و جایگزین مشاوره حقوقی تخصصی نیست.
      </p>
    </Page>
  );
}
