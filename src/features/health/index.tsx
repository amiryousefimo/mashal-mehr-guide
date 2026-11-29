import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Health } from './Health';
import { HealthBook } from './Book';
import { HealthSos } from './Sos';

const rel = (p: string) => p.replace(`${R.app}/`, '');

export const healthRoutes: RouteObject[] = [
  { path: rel(R.health), element: <Health /> },
  { path: rel(R.healthBook), element: <HealthBook /> },
  { path: rel(R.healthSos), element: <HealthSos /> },
  { path: rel(R.healthTab(':tab')), element: <Health /> },
];

export const routes = healthRoutes;
