import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Welfare, Center, Bookings } from './Welfare';
import { Lottery, Tours, Housing, HomeServices } from './Extras';

const rel = (p: string) => p.replace(`${R.app}/`, '');

export const welfareRoutes: RouteObject[] = [
  { path: rel(R.welfare), element: <Welfare /> },
  { path: rel(R.center(':id')), element: <Center /> },
  { path: rel(R.bookings), element: <Bookings /> },
  { path: rel(R.lottery), element: <Lottery /> },
  { path: rel(R.tours), element: <Tours /> },
  { path: rel(R.housing), element: <Housing /> },
  { path: rel(R.homeServices), element: <HomeServices /> },
];

export const routes = welfareRoutes;
