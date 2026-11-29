/**
 * The single mock gateway. Every feature reads through `api` only.
 * Data is seeded in-browser and persists per device via localStorage.
 */
import type { Api } from '../../contract/api';
import { delay, resetDb } from '../db';
import { authApi } from './auth';
import { billingApi } from './billing';
import { clubApi } from './club';
import { communityApi } from './community';
import { contentApi } from './content';
import { financeApi } from './finance';
import { healthApi } from './health';
import { insuranceApi } from './insurance';
import { servicesApi } from './services';
import { supportApi } from './support';
import { userApi } from './user';
import { welfareApi } from './welfare';

export const api: Api = {
  auth: authApi,
  user: userApi,
  health: healthApi,
  insurance: insuranceApi,
  welfare: welfareApi,
  finance: financeApi,
  services: servicesApi,
  club: clubApi,
  community: communityApi,
  content: contentApi,
  billing: billingApi,
  support: supportApi,
  dev: {
    async reset() {
      await delay(200);
      resetDb();
    },
  },
};
