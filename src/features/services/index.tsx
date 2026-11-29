import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Services, RequestDetail, Certificates } from './Services';
import { Legal } from './Legal';

const rel = (p: string) => p.replace(`${R.app}/`, '');

export const servicesRoutes: RouteObject[] = [
  { path: rel(R.services), element: <Services /> },
  { path: rel(R.request(':id')), element: <RequestDetail /> },
  { path: rel(R.certificates), element: <Certificates /> },
  { path: rel(R.legal), element: <Legal /> },
];

export const routes = servicesRoutes;
