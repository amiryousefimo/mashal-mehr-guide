import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Async, Badge, Button, Card, EmptyState, Field, Input, PageHeader, Textarea } from '../../design/ui';
import { faDigits, fmtDate } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';

export function Community() {
  const q = useApi(['community', 'groups'], () => api.community.groups());
  return (
    <Page>
      <PageHeader
        title="همراهان"
        action={
          <div className="flex gap-2">
            <Link to={R.events}><Button variant="secondary">رویدادها</Button></Link>
            <Link to={R.veterans}><Button variant="secondary">پیشکسوتان</Button></Link>
          </div>
        }
      />
      <Async loading={q.isLoading} error={q.error}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(q.data ?? []).map((g) => (
            <Link key={g.id} to={R.group(g.id)} className="card-surface p-4 transition hover:bg-oil-cream">
              <p className="font-bold">{g.title}</p>
              <p className="text-xs text-muted">{g.city} · {g.category} · {faDigits(g.members)} عضو</p>
            </Link>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export function GroupPage() {
  const { id = '' } = useParams();
  const [text, setText] = useState('');
  const q = useApi(['community', 'group', id], () => api.community.group(id), { enabled: id !== '' });
  const post = useMut((value: string) => api.community.post(id, value), {
    invalidate: [['community', 'group', id]],
    success: 'پست ارسال شد.',
    onDone: () => setText(''),
  });
  const like = useMut((postId: string) => api.community.like(postId), {
    invalidate: [['community', 'group', id]],
  });
  return (
    <Page className="max-w-2xl">
      <PageHeader title={q.data?.group.title ?? 'گروه'} action={<Link to={R.community}><Button variant="secondary">همه گروه‌ها</Button></Link>} />
      <Card className="mb-4 space-y-2">
        <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="چیزی بنویسید…" />
        <Button disabled={text.trim().length < 2} loading={post.isPending} onClick={() => post.mutate(text)}>ارسال</Button>
      </Card>
      <Async loading={q.isLoading} error={q.error}>
        {(q.data?.posts ?? []).length === 0 ? (
          <EmptyState title="هنوز پستی نیست" />
        ) : (
          <div className="space-y-2">
            {(q.data?.posts ?? []).map((p) => (
              <Card key={p.id} className="space-y-1">
                <p className="text-xs text-muted">{p.author} · {fmtDate(p.date)}</p>
                <p className="text-sm">{p.text}</p>
                <Button size="sm" variant="ghost" onClick={() => like.mutate(p.id)}>♥ {faDigits(p.likes)}</Button>
              </Card>
            ))}
          </div>
        )}
      </Async>
    </Page>
  );
}

export function Events() {
  const q = useApi(['community', 'events'], () => api.community.events());
  const join = useMut((id: string) => api.community.joinEvent(id), {
    invalidate: [['community', 'events']],
    success: 'ثبت‌نام انجام شد.',
  });
  return (
    <Page className="max-w-3xl">
      <PageHeader title="رویدادها" />
      <Async loading={q.isLoading} error={q.error}>
        <div className="space-y-2">
          {(q.data ?? []).map((e) => (
            <Card key={e.id} className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-bold">{e.title}</p>
                <p className="text-xs text-muted">{fmtDate(e.date, 'long')} · {e.city}، {e.place} · {faDigits(e.registered)}/{faDigits(e.capacity)}</p>
              </div>
              {e.joined ? <Badge tone="ok">ثبت‌نام شده</Badge> : (
                <Button size="sm" disabled={e.registered >= e.capacity} loading={join.isPending} onClick={() => join.mutate(e.id)}>ثبت‌نام</Button>
              )}
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}

export function Veterans() {
  const q = useApi(['community', 'stories'], () => api.community.stories());
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('1350');
  const [body, setBody] = useState('');
  const add = useMut((d: { title: string; year: number; body: string }) => api.community.addStory(d), {
    invalidate: [['community', 'stories']],
    success: 'خاطره ثبت شد.',
    onDone: () => { setTitle(''); setBody(''); },
  });
  return (
    <Page className="max-w-3xl">
      <PageHeader title="کانون پیشکسوتان" desc="خاطرات خانواده بزرگ نفت." />
      <Card className="mb-4 space-y-2">
        <Field label="عنوان"><Input value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <Field label="سال"><Input type="number" value={year} onChange={(e) => setYear(e.target.value)} /></Field>
        <Field label="خاطره"><Textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4} /></Field>
        <Button disabled={!title || !body} loading={add.isPending} onClick={() => add.mutate({ title, year: Number(year), body })}>ثبت خاطره</Button>
      </Card>
      <Async loading={q.isLoading} error={q.error}>
        <div className="space-y-2">
          {(q.data ?? []).map((s) => (
            <Card key={s.id}>
              <p className="font-bold">{s.title} <span className="text-xs font-normal text-muted">({faDigits(s.year)})</span></p>
              <p className="text-xs text-muted">{s.author}</p>
              <p className="mt-1 text-sm leading-6">{s.body}</p>
            </Card>
          ))}
        </div>
      </Async>
    </Page>
  );
}
