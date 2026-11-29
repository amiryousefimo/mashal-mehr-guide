import type { Api } from '../../contract/api';
import { delay, fail, write } from '../db';
import { actorId } from './ctx';

export const billingApi: Api['billing'] = {
  async checkout(planId, period) {
    await delay(700);
    const ref = `PAY-${Math.floor(100_000 + Math.random() * 899_999)}`;
    return write((db) => {
      const plan = db.plans.find((p) => p.id === planId);
      if (!plan) fail('اشتراک انتخاب‌شده معتبر نیست.');
      const user = db.users.find((u) => u.id === actorId());
      if (!user) fail('حساب پیدا نشد.');
      user.plan = planId;
      db.notifications.push({
        id: `n-plan-${Date.now()}`,
        userId: user.id,
        date: new Date().toISOString(),
        title: `اشتراک ${plan.title} فعال شد`,
        body: `دوره ${period === 'y' ? 'سالانه' : 'ماهانه'} با کد پیگیری ${ref} ثبت شد. این پرداخت نمایشی است.`,
        kind: 'system',
        read: false,
      });
      return { ok: true, ref };
    });
  },
};
