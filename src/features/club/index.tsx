import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Club, Missions, Badges, Leaderboard, Rewards } from './Club';

const rel = (p: string) => p.replace(`${R.app}/`, '');

export const clubRoutes: RouteObject[] = [
  { path: rel(R.club), element: <Club /> },
  { path: rel(R.missions), element: <Missions /> },
  { path: rel(R.badges), element: <Badges /> },
  { path: rel(R.leaderboard), element: <Leaderboard /> },
  { path: rel(R.rewards), element: <Rewards /> },
];
