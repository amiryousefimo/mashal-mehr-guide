import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Landing } from './Landing';
import { Checkout, Plans } from './Plans';
import { Support } from './Support';

export const routes: RouteObject[] = [
  { path: R.home, element: <Landing /> },
  { path: R.plans, element: <Plans /> },
  { path: '/checkout/:planId', element: <Checkout /> },
  { path: R.support, element: <Support /> },
];

export const landingRoutes = routes;
