import { useState } from 'react';
import { Headphones, MessageSquare, PhoneCall, Send } from 'lucide-react';
import { CONFIG } from '../../contract/config';
import { Button, Card, Field, Input, PageHeader, Select, Textarea } from '../../design/ui';
import { useMut } from '../../app/hooks';
import { api } from '../../mock/api';

export function Support() {
  const [topic, setTopic] = useState('');
  const [mobile, setMobile] = useState('');
  const [time, setTime] = useState('صبح');
  const [transcript, setTranscript] = useState('');
  const [tracking, setTracking] = useState<string | null>(null);

  const submit = useMut(
    (input: { topic: string; transcript: string; mobile?: string; preferredTime?: string }) =>
      api.support.createTicket(input),
    { onDone: (t) => setTracking(t.tracking) },
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <PageHeader title="پشتیبانی" desc={`پاسخ انسانی، شنبه تا چهارشنبه ${CONFIG.SUPPORT_HOURS}.`} />
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <span className="grid size-11 place-items-center rounded-xl bg-oil-cream text-oil-amber">
            <PhoneCall className="size-5" />
          </span>
          <p className="mt-3 font-bold">تلفن</p>
          <p className="mt-1 text-sm text-muted">{CONFIG.SUPPORT_PHONE}</p>
        </Card>
        <Card>
          <span className="grid size-11 place-items-center rounded-xl bg-oil-cream text-oil-amber">
            <MessageSquare className="size-5" />
          </span>
          <p className="mt-3 font-bold">دستیار مهریار</p>
          <p className="mt-1 text-sm text-muted">پاسخ فوری به پرسش‌های پرتکرار، ۲۴ ساعته.</p>
        </Card>
        <Card>
          <span className="grid size-11 place-items-center rounded-xl bg-oil-cream text-oil-amber">
            <Headphones className="size-5" />
          </span>
          <p className="mt-3 font-bold">تماس از ما</p>
          <p className="mt-1 text-sm text-muted">درخواست تماس ثبت کنید؛ کارشناس زنگ می‌زند.</p>
        </Card>
      </div>

      <Card className="mt-5">
        <p className="font-bold">ثبت درخواست تماس</p>
        {tracking ? (
          <div className="mt-3 rounded-xl bg-ok/10 p-4 text-sm text-ok">
            درخواست شما ثبت شد. کد پیگیری: <span className="font-bold">{tracking}</span>
            <div className="mt-2 text-xs text-muted">
              این یک درخواست نمایشی است و هیچ تماسی برقرار نمی‌شود.
            </div>
          </div>
        ) : (
          <form
            className="mt-4 grid gap-3 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              submit.mutate({ topic, transcript, mobile, preferredTime: time });
            }}
          >
            <Field label="موضوع">
              <Input
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="مثلاً ابهام در سقف بیمه"
              />
            </Field>
            <Field label="شماره تماس">
              <Input
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="09xxxxxxxxx"
                inputMode="tel"
              />
            </Field>
            <Field label="زمان مناسب">
              <Select value={time} onChange={(e) => setTime(e.target.value)}>
                <option>صبح</option>
                <option>بعدازظهر</option>
                <option>عصر</option>
              </Select>
            </Field>
            <div className="sm:col-span-2">
              <Field label="توضیح">
                <Textarea
                  required
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="چه چیزی را باید بدانیم؟"
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" loading={submit.isPending} icon={<Send className="size-4" />}>
                ارسال درخواست
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}
