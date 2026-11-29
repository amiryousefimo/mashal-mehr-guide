import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, Plus, UserRound } from 'lucide-react';
import { Async, Badge, Button, Card, Field, Input, PageHeader, Select } from '../../design/ui';
import { Page } from '../../design/layout/Page';
import { fmtDate } from '../../design/lib/format';
import { useApi, useMut } from '../../app/hooks';
import { api } from '../../mock/api';
import type { Member } from '../../contract/types';

const RELATION: Record<Member['relation'], string> = {
  self: 'خودم',
  spouse: 'همسر',
  child: 'فرزند',
  parent: 'والد',
};

export function Family() {
  const qc = useQueryClient();
  const members = useApi(['user', 'members'], () => api.user.members());
  const proxies = useApi(['user', 'proxies'], () => api.user.proxies());
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [relation, setRelation] = useState<'spouse' | 'child' | 'parent'>('child');
  const [birthDate, setBirthDate] = useState('2015-01-01');
  const [nationalId, setNationalId] = useState('');

  const add = useMut(
    (input: { fullName: string; relation: 'spouse' | 'child' | 'parent'; birthDate: string; nationalId: string }) =>
      api.user.addMember(input),
    {
      success: 'عضو خانواده اضافه شد.',
      invalidate: [['user', 'members']],
      onDone: () => {
        setOpen(false);
        setFullName('');
        setNationalId('');
      },
    },
  );

  const switchTo = useMut((id: string) => api.auth.switchActing(id), {
    success: 'حساب فعال تغییر کرد.',
    invalidate: [['auth']],
    onDone: () => void qc.invalidateQueries(),
  });

  return (
    <Page>
      <PageHeader
        title="خانواده و نیابت"
        desc="اعضای تحت تکفل، مدارک ناقص و نمایندگی."
        action={
          <Button size="sm" icon={<Plus className="size-4" />} onClick={() => setOpen((v) => !v)}>
            افزودن عضو
          </Button>
        }
      />

      {open ? (
        <Card className="mb-4">
          <form
            className="grid gap-3 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              add.mutate({ fullName, relation, birthDate, nationalId });
            }}
          >
            <Field label="نام و نام خانوادگی">
              <Input required value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </Field>
            <Field label="نسبت">
              <Select value={relation} onChange={(e) => setRelation(e.target.value as typeof relation)}>
                <option value="spouse">همسر</option>
                <option value="child">فرزند</option>
                <option value="parent">والد</option>
              </Select>
            </Field>
            <Field label="کد ملی">
              <Input
                dir="ltr"
                required
                value={nationalId}
                onChange={(e) => setNationalId(e.target.value)}
              />
            </Field>
            <Field label="تاریخ تولد (میلادی)">
              <Input dir="ltr" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
            </Field>
            <div className="sm:col-span-2">
              <Button type="submit" loading={add.isPending}>
                ثبت عضو جدید
              </Button>
            </div>
          </form>
        </Card>
      ) : null}

      <Async loading={members.isLoading} error={members.error}>
        <div className="grid gap-3 md:grid-cols-2">
          {(members.data ?? []).map((m) => (
            <Card key={m.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-oil-cream text-oil-amber">
                    <UserRound className="size-5" />
                  </span>
                  <div>
                    <p className="font-bold">{m.fullName}</p>
                    <p className="text-xs text-muted">
                      {RELATION[m.relation]} · {fmtDate(m.birthDate, 'long')}
                    </p>
                  </div>
                </div>
                <Badge tone={m.insured ? 'ok' : 'warn'}>{m.insured ? 'بیمه‌شده' : 'بدون بیمه'}</Badge>
              </div>
              {m.coverageEnd ? (
                <p className="mt-2 text-[11px] text-muted">
                  پوشش تا {fmtDate(m.coverageEnd, 'long')}
                </p>
              ) : null}
              {m.missingDocs.length > 0 ? (
                <div className="mt-3 rounded-xl bg-warn/10 p-2.5">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#8a5a00]">
                    <AlertTriangle className="size-3.5" /> مدارک ناقص
                  </p>
                  {m.missingDocs.map((d) => (
                    <p key={d.title} className="mt-1 text-[11px] text-muted">
                      {d.title} — مهلت {fmtDate(d.deadline, 'short')}
                    </p>
                  ))}
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      </Async>

      <Card className="mt-4">
        <p className="font-bold">ورود به حساب تحت نمایندگی</p>
        <p className="mt-1 text-xs text-muted">
          با فعال‌سازی هر فرد، داده‌های همان حساب نمایش داده می‌شود.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(proxies.data ?? []).map((p) => (
            <Button
              key={p.id}
              size="sm"
              variant="secondary"
              loading={switchTo.isPending}
              onClick={() =>
                switchTo.mutate(p.id)
              }
            >
              {p.fullName}
            </Button>
          ))}
          {(proxies.data ?? []).length === 0 ? (
            <p className="text-sm text-muted">فردی برای نمایندگی ثبت نشده است.</p>
          ) : null}
        </div>
      </Card>
    </Page>
  );
}


