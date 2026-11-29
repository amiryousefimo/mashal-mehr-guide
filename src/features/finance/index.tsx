import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Finance } from './Finance';
import { Discounts } from './Discounts';

const rel = (p: string) => p.replace(`${R.app}/`, '');

export const financeRoutes: RouteObject[] = [
  { path: rel(R.finance), element: <Finance /> },
  { path: rel(R.discounts), element: <Discounts /> },
  { path: rel(R.financeTab(':tab')), element: <Finance /> },
];
