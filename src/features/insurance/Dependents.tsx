import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, UserPlus, Users } from 'lucide-react';
import { R } from '../../contract/routes';
import { Async, Badge, Button, Card, PageHeader } from '../../design/ui';
import { fmtDate } from '../../design/lib/format';
import { Page } from '../../design/layout/Page';
import { useApi } from '../../app/hooks';
import { api } from '../../mock/api';

const RELATION: Record<string, string> = {
  self: 'خودم',
  spouse: 'همسر',
  child: 'فرزند',
  parent: 'والد',
};

export function Dependents() {
  const members = useApi(['user', 'members'], () => api.user.members());
  const list = members.data ?? [];

  return (
    <Page className="max-w-3xl">
      <PageHeader
        title="افراد تحت تکفل"
        desc="پوشش بیمه‌ای هر عضو خانواده و مدارک ناقص."
        action={
          <Link to={R.family}>
            <Button size="sm" variant="secondary" icon={<UserPlus className="size-4" />}>
              افزودن عضو
            </Button>
          </Link>
        }
      />
      <Async loading={members.isLoading} error={members.error}>
        <div className="space-y-2">
          {list.map((m) => (
            <Card key={m.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="grid size-10 place-items-center rounded-full bg-oil-cream text-oil-amber">
                    <Users className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{m.fullName}</p>
                    <p className="text-xs text-muted">
                      {RELATION[m.relation]} · متولد {fmtDate(m.birthDate, 'long')}
                    </p>
                  </div>
                </div>
                {m.insured ? (
                  <Badge tone="ok">
                    <CheckCircle2 className="size-3.5" /> تحت پوشش
                  </Badge>
                ) : (
                  <Badge tone="warn">بدون پوشش</Badge>
                )}
              </div>
              {m.coverageEnd ? (
                <p className="mt-2 text-[11px] text-muted">پایان پوشش: {fmtDate(m.coverageEnd, 'long')}</p>
              ) : null}
              {m.missingDocs.length > 0 ? (
                <div className="mt-2 rounded-xl bg-warn/10 p-2.5">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-[#8a5a00]">
                    <AlertTriangle className="size-3.5" /> مدارک ناقص
                  </p>
                  <ul className="mt-1 space-y-0.5 text-[11px] text-muted">
                    {m.missingDocs.map((d) => (
                      <li key={d.title}>
                        {d.title} — مهلت {fmtDate(d.deadline, 'long')}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      </Async>
      <p className="mt-4 text-center text-[11px] leading-5 text-muted">
        پوشش درمانی مکمل سما و صندوق نفت است، نه جایگزین تعهدات قانونی کارفرما.
      </p>
    </Page>
  );
}
