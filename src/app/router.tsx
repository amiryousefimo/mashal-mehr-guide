import { createBrowserRouter, createHashRouter, Link, RouterProvider } from 'react-router-dom';
import { CONFIG } from '../contract/config';
import { R } from '../contract/routes';
import { AppShell } from '../design/layout/AppShell';
import { PublicShell } from '../design/layout/PublicShell';
import { Button } from '../design/ui';
import { SessionGate } from './SessionGate';
import { dashboardRoutes } from '../features/dashboard';
import { accountRoutes } from '../features/account';
import { financeRoutes } from '../features/finance';
import { learningRoutes } from '../features/learning';
import { careerRoutes } from '../features/career';
import { newsRoutes } from '../features/news';
import { adminRoutes } from '../features/admin';
import { landingRoutes } from '../features/landing';
import { authRoutes } from '../features/auth';
import { healthRoutes } from '../features/health';
import { insuranceRoutes } from '../features/insurance';
import { welfareRoutes } from '../features/welfare';
import { servicesRoutes } from '../features/services';
import { clubRoutes } from '../features/club';
import { communityRoutes } from '../features/community';
import { assistantRoutes } from '../features/assistant';

function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-4 text-center">
      <div>
        <p className="text-5xl font-black text-oil-amber">۴۰۴</p>
        <h1 className="mt-3 text-lg font-bold">این صفحه پیدا نشد</h1>
        <p className="mt-1 text-sm text-muted">ممکن است نشانی را اشتباه وارد کرده باشید.</p>
        <Link to={R.app} className="mt-5 inline-block">
          <Button>بازگشت به داشبورد</Button>
        </Link>
      </div>
    </div>
  );
}

const appChildren = [
  ...dashboardRoutes,
  ...accountRoutes,
  ...healthRoutes,
  ...insuranceRoutes,
  ...welfareRoutes,
  ...servicesRoutes,
  ...financeRoutes,
  ...clubRoutes,
  ...communityRoutes,
  ...learningRoutes,
  ...careerRoutes,
  ...newsRoutes,
  ...adminRoutes,
  ...assistantRoutes,
  { path: '*', element: <NotFound /> },
];

const routes = [
  {
    element: <PublicShell />,
    children: [
      ...landingRoutes,
      ...authRoutes,
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    path: R.app,
    element: (
      <SessionGate>
        <AppShell />
      </SessionGate>
    ),
    children: appChildren,
  },
];

const router =
  CONFIG.ROUTER_MODE === 'hash'
    ? createHashRouter(routes)
    : createBrowserRouter(routes, { basename: CONFIG.BASENAME });

export function AppRouter() {
  return <RouterProvider router={router} />;
}

