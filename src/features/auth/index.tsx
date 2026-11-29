import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Login } from './Login';

export const routes: RouteObject[] = [
  { path: R.login, element: <Login /> },
];

export const authRoutes = routes;
