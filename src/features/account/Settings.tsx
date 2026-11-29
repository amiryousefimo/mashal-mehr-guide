import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { LogOut, RotateCcw, Type } from 'lucide-react';
import { R } from '../../contract/routes';
import { Button, Card, PageHeader } from '../../design/ui';
import { Page } from '../../design/layout/Page';
import { api } from '../../mock/api';

const KEY = 'mm:prefs:v1';

interface Prefs {
  scale: '100' | '115' | '130';
  contrast: boolean;
  motion: boolean;
}

const DEFAULTS: Prefs = { scale: '100', contrast: false, motion: false };

function readPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...(JSON.parse(raw) as Partial<Prefs>) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

function applyPrefs(p: Prefs) {
  const html = document.documentElement;
  html.dataset.fontScale = p.scale;
  html.classList.toggle('high-contrast', p.contrast);
  html.classList.toggle('reduce-motion', p.motion);
}

export function Settings() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const stored = readPrefs();
    setPrefs(stored);
    applyPrefs(stored);
  }, []);

  function update(next: Prefs) {
    setPrefs(next);
    applyPrefs(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  async function reset() {
    setBusy(true);
    await api.dev.reset();
    await qc.invalidateQueries();
    setBusy(false);
    navigate(R.home);
  }

  async function logout() {
    await api.auth.logout();
    await qc.invalidateQueries();
    navigate(R.home);
  }

  return (
    <Page>
      <PageHeader title="تنظیمات و دسترس‌پذیری" desc="اندازه متن، کنتراست و کاهش انیمیشن." />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <p className="flex items-center gap-2 font-bold">
            <Type className="size-4 text-oil-amber" /> اندازه متن
          </p>
          <div className="mt-3 flex gap-2">
            {(['100', '115', '130'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => update({ ...prefs, scale: s })}
                className={`h-10 flex-1 rounded-xl text-sm hairline ${
                  prefs.scale === s ? 'bg-oil-yellow font-bold' : 'bg-white'
                }`}
              >
                {s}٪
              </button>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            <Toggle
              label="کنتراست بالا"
              checked={prefs.contrast}
              onChange={(v) => update({ ...prefs, contrast: v })}
            />
            <Toggle
              label="کاهش انیمیشن"
              checked={prefs.motion}
              onChange={(v) => update({ ...prefs, motion: v })}
            />
          </div>
        </Card>

        <Card>
          <p className="font-bold">داده نمایشی</p>
          <p className="mt-1 text-xs leading-6 text-muted">
            با بازنشانی، همه تغییرات (خسارت، رزرو، امتیاز) پاک و داده اولیه بازگردانی می‌شود.
          </p>
          <Button
            className="mt-3"
            variant="secondary"
            block
            loading={busy}
            icon={<RotateCcw className="size-4" />}
            onClick={() => void reset()}
          >
            بازنشانی داده نمایشی
          </Button>
          <Button
            className="mt-2"
            variant="ghost"
            block
            icon={<LogOut className="size-4" />}
            onClick={() => void logout()}
          >
            خروج از حساب
          </Button>
        </Card>
      </div>
    </Page>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-xl bg-oil-cream/60 px-3 py-2.5 text-sm"
    >
      <span>{label}</span>
      <span
        className={`relative h-6 w-11 rounded-full transition ${
          checked ? 'bg-oil-yellow' : 'bg-black/15'
        }`}
      >
        <span
          className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all ${
            checked ? 'right-0.5' : 'right-5.5'
          }`}
          style={{ right: checked ? 2 : 22 }}
        />
      </span>
    </button>
  );
}
