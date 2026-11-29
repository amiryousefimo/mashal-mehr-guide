import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Bell,
  Bot,
  Flame,
  HeartPulse,
  Home,
  LogOut,
  Menu,
  Palmtree,
  Search,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BOTTOM_NAV, NAV_GROUPS } from '../../contract/nav';
import { CONFIG } from '../../contract/config';
import { R } from '../../contract/routes';
import { useCurrentUser } from '../../app/useCurrentUser';
import { cn } from '../lib/cn';
import { faDigits } from '../lib/format';

const ICONS = {
  'heart-pulse': HeartPulse,
  'shield-check': ShieldCheck,
  palmtree: Palmtree,
  flame: Flame,
  home: Home,
  bot: Bot,
} as const;

function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = ICONS[name as keyof typeof ICONS] ?? Flame;
  return <Cmp className={className} aria-hidden />;
}

export function AppShell() {
  const { user } = useCurrentUser();
  const [drawer, setDrawer] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <header className="sticky top-0 z-30 border-b border-black/5 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-3 sm:px-5">
          <button
            type="button"
            onClick={() => setDrawer(true)}
            className="grid size-11 place-items-center rounded-xl hover:bg-black/5 md:hidden"
            aria-label="منو"
          >
            <Menu className="size-5" />
          </button>

          <Link to={R.app} className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-oil-gradient text-oil-black">
              <Flame className="size-5" />
            </span>
            <span className="text-sm font-black sm:text-base">{CONFIG.APP_NAME}</span>
          </Link>

          <div className="mx-auto hidden w-full max-w-md items-center gap-2 rounded-xl bg-black/5 px-3 sm:flex">
            <Search className="size-4 text-muted" />
            <input
              className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted"
              placeholder="جستجوی خدمت، پزشک، مرکز…"
              aria-label="جستجو"
            />
          </div>

          <Link
            to={R.notifications}
            className="relative grid size-11 place-items-center rounded-xl hover:bg-black/5"
            aria-label="اعلان‌ها"
          >
            <Bell className="size-5" />
          </Link>

          <Link
            to={R.profile}
            className="hidden items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-black/5 sm:flex"
          >
            <span className="grid size-9 place-items-center rounded-full bg-oil-cream text-sm font-bold text-oil-amber">
              {user ? user.fullName.charAt(0) : 'م'}
            </span>
            <span className="text-xs font-medium">{user?.fullName ?? 'مهمان'}</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-6 px-0 sm:px-5">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 overflow-y-auto py-5 md:block">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="mb-5">
              <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wide text-muted">
                {group.title}
              </p>
              <nav className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.key}
                    to={item.to}
                    end={item.to === R.app}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-[40px] items-center gap-2.5 rounded-xl px-3 text-sm transition-colors',
                        isActive
                          ? 'bg-oil-yellow/25 font-bold text-oil-black'
                          : 'text-ink hover:bg-black/5',
                      )
                    }
                  >
                    <Icon name={item.icon} className="size-4 text-oil-amber" />
                    {item.title}
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}
        </aside>

        <main className="min-w-0 flex-1" key={location.pathname}>
          <Outlet />
        </main>
      </div>

      <footer className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-muted">
        <span className="rounded-full bg-white px-3 py-1.5 hairline">{CONFIG.DEMO_BADGE}</span>
      </footer>

      {drawer ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setDrawer(false)}
            role="presentation"
          />
          <div className="absolute inset-y-0 right-0 w-72 overflow-y-auto bg-white p-4 shadow-lift">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-black">{CONFIG.APP_NAME}</span>
              <button
                type="button"
                onClick={() => setDrawer(false)}
                className="grid size-11 place-items-center rounded-xl hover:bg-black/5"
                aria-label="بستن"
              >
                <X className="size-5" />
              </button>
            </div>
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="mb-4">
                <p className="mb-1 px-2 text-[11px] font-bold text-muted">{group.title}</p>
                {group.items.map((item) => (
                  <NavLink
                    key={item.key}
                    to={item.to}
                    onClick={() => setDrawer(false)}
                    className="flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm hover:bg-black/5"
                  >
                    <Icon name={item.icon} className="size-4 text-oil-amber" />
                    {item.title}
                  </NavLink>
                ))}
              </div>
            ))}
            <div className="mt-6 flex items-center justify-between border-t pt-4 text-sm">
              <Link to={R.settings} className="flex items-center gap-2" onClick={() => setDrawer(false)}>
                <Settings className="size-4" /> تنظیمات
              </Link>
              <Link to={R.login} className="flex items-center gap-2 text-muted" onClick={() => setDrawer(false)}>
                <LogOut className="size-4" /> خروج
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <ul className="grid grid-cols-5">
          {BOTTOM_NAV.map((item) => (
            <li key={item.key}>
              <NavLink
                to={item.to}
                end={item.to === R.app}
                className={({ isActive }) =>
                  cn(
                    'flex h-16 flex-col items-center justify-center gap-1 text-[11px]',
                    isActive ? 'font-bold text-oil-amber' : 'text-muted',
                  )
                }
              >
                <Icon name={item.icon} className="size-5" />
                {item.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <span className="sr-only">{faDigits(new Date().getFullYear())}</span>
    </div>
  );
}
