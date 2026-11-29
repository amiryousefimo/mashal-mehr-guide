import type { Api } from '../../contract/api';
import type { User } from '../../contract/types';
import { delay, fail, getDb, readSession, writeSession } from '../db';
import { actor, findUser, getSession } from './ctx';

export const authApi: Api['auth'] = {
  async login(username, password) {
    await delay(320);
    const db = getDb();
    const key = username.trim().toLowerCase();
    const user = db.users.find((u) => u.username === key);
    if (!user || user.passwordHash !== `demo:${password}`) {
      fail('نام کاربری یا گذرواژه نادرست است.');
    }
    const session = { userId: user.id, actingAs: user.id, token: `demo-${Date.now()}` };
    writeSession(session);
    return session;
  },

  async logout() {
    await delay(120);
    writeSession(null);
  },

  async me() {
    await delay(80);
    const session = getSession();
    if (!session) return null;
    return findUser(session.userId) ?? null;
  },

  async actor(): Promise<User | null> {
    await delay(80);
    const session = getSession();
    if (!session) return null;
    return findUser(session.actingAs) ?? null;
  },

  async session() {
    await delay(40);
    return getSession();
  },

  async switchActing(userId) {
    await delay(200);
    const session = readSession();
    if (!session) fail('برای جابه‌جایی حساب باید وارد شوید.');
    if (userId !== session.userId && !actor().proxyOf.includes(userId)) {
      fail('اجازه نمایندگی برای این فرد وجود ندارد.');
    }
    if (!findUser(userId)) fail('کاربر مقصد پیدا نشد.');
    writeSession({ ...session, actingAs: userId });
    return { ...session, actingAs: userId };
  },
};
