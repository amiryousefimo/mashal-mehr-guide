import { Link, Outlet } from 'react-router-dom';
import { Flame } from 'lucide-react';
import { CONFIG } from '../../contract/config';
import { R } from '../../contract/routes';
import { Button } from '../ui';

export function PublicShell() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-black/5 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <Link to={R.home} className="flex items-center gap-2">
            <span className="grid size-10 place-items-center rounded-xl bg-oil-gradient">
              <Flame className="size-5 text-oil-black" />
            </span>
            <span className="text-base font-black">{CONFIG.APP_NAME}</span>
          </Link>
          <nav className="hidden items-center gap-5 text-sm sm:flex">
            <Link to={R.home} className="hover:text-oil-amber">خانه</Link>
            <Link to={R.plans} className="hover:text-oil-amber">اشتراک</Link>
            <Link to={R.support} className="hover:text-oil-amber">پشتیبانی</Link>
          </nav>
          <Link to={R.login}>
            <Button size="sm">ورود</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-black/5 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {CONFIG.APP_NAME} — {CONFIG.SLOGAN} · پشتیبانی {CONFIG.SUPPORT_PHONE} ({CONFIG.SUPPORT_HOURS})
          </p>
          <p className="rounded-full bg-oil-cream px-3 py-1.5">{CONFIG.DEMO_BADGE}</p>
        </div>
      </footer>
    </div>
  );
}
