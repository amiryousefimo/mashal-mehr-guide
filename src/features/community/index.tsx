import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Community, GroupPage, Events, Veterans } from './Community';

const rel = (p: string) => p.replace(`${R.app}/`, '');

export const communityRoutes: RouteObject[] = [
  { path: rel(R.community), element: <Community /> },
  { path: rel(R.group(':id')), element: <GroupPage /> },
  { path: rel(R.events), element: <Events /> },
  { path: rel(R.veterans), element: <Veterans /> },
];
