import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Flame, KeyRound, ShieldCheck, UserRound } from 'lucide-react';
import { CONFIG } from '../../contract/config';
import { R } from '../../contract/routes';
import { Button, Card, Field, Input, PageHeader } from '../../design/ui';
import { api } from '../../mock/api';

export function Login() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [username, setUsername] = useState<string>(CONFIG.DEMO_USERNAME);
  const [password, setPassword] = useState<string>(CONFIG.DEMO_ACCOUNTS[0].password);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signIn(u: string, p: string) {
    setBusy(true);
    setError(null);
    try {
      await api.auth.login(u, p);
      await qc.invalidateQueries();
      navigate(R.app);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ورود ناموفق بود.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <PageHeader
        title="ورود به مشعل‌مهر"
        desc="حساب‌های نمایشی آماده‌اند؛ نیازی به ثبت‌نام نیست."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          {CONFIG.DEMO_ACCOUNTS.map((account) => (
            <Card key={account.username} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold">{account.name}</p>
                <span className="rounded-full bg-oil-cream px-2 py-1 text-[11px] text-oil-amber">
                  دمو
                </span>
              </div>
              <p className="text-xs text-muted">{account.hint}</p>
              <p dir="ltr" className="text-[11px] text-muted">
                {account.username}
              </p>
              <Button
                size="sm"
                block
                variant={account.username === CONFIG.DEMO_USERNAME ? 'primary' : 'secondary'}
                loading={busy}
                onClick={() => {
                  setUsername(account.username);
                  setPassword(account.password);
                  void signIn(account.username, account.password);
                }}
              >
                ورود سریع
              </Button>
            </Card>
          ))}
        </div>

        <Card>
          <p className="flex items-center gap-2 font-bold">
            <KeyRound className="size-4 text-oil-amber" /> ورود دستی
          </p>
          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              void signIn(username, password);
            }}
          >
            <Field label="نام کاربری">
              <Input
                dir="ltr"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </Field>
            <Field label="گذرواژه">
              <Input
                dir="ltr"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </Field>
            {error ? <p className="text-xs text-err">{error}</p> : null}
            <Button type="submit" block loading={busy} icon={<UserRound className="size-4" />}>
              ورود
            </Button>
          </form>
          <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-5 text-muted">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-oil-amber" />
            داده‌ها فقط در همین مرورگر ذخیره می‌شوند و به هیچ سروری ارسال نمی‌شوند.
          </p>
          <button
            type="button"
            onClick={() => navigate(R.home)}
            className="mt-3 inline-flex items-center gap-1 text-xs text-muted"
          >
            <ArrowLeft className="size-3.5" /> بازگشت به صفحه اصلی
          </button>
        </Card>
      </div>
      <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <Flame className="size-4 text-oil-amber" /> {CONFIG.DEMO_BADGE}
      </p>
    </div>
  );
}
