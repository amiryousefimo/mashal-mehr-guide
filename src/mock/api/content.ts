import type { Api } from '../../contract/api';
import { delay, getDb } from '../db';

export const contentApi: Api['content'] = {
  async plans() {
    await delay(130);
    return getDb().plans;
  },

  async faqs() {
    await delay(140);
    return getDb().faqs;
  },

  async kpis() {
    await delay(160);
    return getDb().kpis;
  },

  async stats() {
    await delay(120);
    return getDb().stats;
  },
};
