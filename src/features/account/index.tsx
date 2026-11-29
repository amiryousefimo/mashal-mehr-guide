import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { Profile } from './Profile';
import { Family } from './Family';
import { Notifications } from './Notifications';
import { Settings } from './Settings';

export const accountRoutes: RouteObject[] = [
  { path: R.profile.replace(R.app + '/', ''), element: <Profile /> },
  { path: R.family.replace(R.app + '/', ''), element: <Family /> },
  { path: R.notifications.replace(R.app + '/', ''), element: <Notifications /> },
  { path: R.settings.replace(R.app + '/', ''), element: <Settings /> },
];
