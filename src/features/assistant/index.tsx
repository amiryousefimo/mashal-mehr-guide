import { useState } from 'react';
import type { RouteObject } from 'react-router-dom';
import { CONFIG } from '../../contract/config';
import { R } from '../../contract/routes';
import { Button, Card, Input, PageHeader } from '../../design/ui';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';

interface Msg {
  from: 'me' | 'bot';
  text: string;
}

function Assistant() {
  const faqs = useApi(['content', 'faqs'], () => api.content.faqs());
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: 'سلام! من مهریار هستم. درباره بیمه، رفاه، امتیاز و خدمات بپرسید.' },
  ]);
  const [input, setInput] = useState('');
  const ticket = useMut(
    (transcript: string) => api.support.createTicket({ topic: 'دستیار مهریار', transcript }),
    {
      success: 'درخواست تماس ثبت شد.',
      onDone: (t) => setMsgs((m) => [...m, { from: 'bot', text: `کد پیگیری شما: ${t.tracking}` }]),
    },
  );

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const hit = (faqs.data ?? []).find((f) => f.keywords.some((k) => text.includes(k)));
    const reply = hit
      ? hit.a
      : `پاسخ دقیقی نداشتم. با ${CONFIG.SUPPORT_PHONE} تماس بگیرید (${CONFIG.SUPPORT_HOURS}) یا درخواست تماس ثبت کنید.`;
    setMsgs((m) => [...m, { from: 'me', text }, { from: 'bot', text: reply }]);
    setInput('');
  };

  return (
    <Page className="max-w-2xl">
      <PageHeader title="دستیار مهریار" desc="پاسخ‌ها نمایشی و بر پایه پرسش‌های متداول است." />
      <Card className="space-y-2">
        {msgs.map((m, i) => (
          <p key={i} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.from === 'me' ? 'mr-auto bg-oil-yellow/30' : 'bg-oil-cream'}`}>
            {m.text}
          </p>
        ))}
      </Card>
      <div className="mt-3 flex gap-2">
        <Input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="پرسش خود را بنویسید…" />
        <Button onClick={send}>ارسال</Button>
      </div>
      <Button className="mt-3" variant="secondary" loading={ticket.isPending} onClick={() => ticket.mutate(msgs.map((m) => m.text).join('\n'))}>
        درخواست تماس کارشناس
      </Button>
    </Page>
  );
}

export const assistantRoutes: RouteObject[] = [
  { path: R.assistant.replace(`${R.app}/`, ''), element: <Assistant /> },
];
