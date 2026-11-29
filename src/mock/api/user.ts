import type { Api } from '../../contract/api';
import type { User } from '../../contract/types';
import { delay, getDb, nextId, write } from '../db';
import { actor, actorId, findUser, myMembers } from './ctx';

export const userApi: Api['user'] = {
  async update(patch) {
    await delay(260);
    return write((db) => {
      const user = db.users.find((u) => u.id === actorId());
      if (!user) throw new Error('حساب پیدا نشد.');
      Object.assign(user, patch, { id: user.id, username: user.username });
      return { ...user };
    });
  },

  async members() {
    await delay(160);
    return myMembers();
  },

  async addMember(input) {
    await delay(300);
    return write((db) => {
      const member = {
        id: nextId('m'),
        userId: actorId(),
        fullName: input.fullName,
        relation: input.relation,
        birthDate: input.birthDate,
        nationalId: input.nationalId,
        insured: false,
        missingDocs: [
          { title: 'تصویر کارت ملی', deadline: new Date(Date.now() + 14 * 86_400_000).toISOString() },
        ],
      };
      db.members.push(member);
      return member;
    });
  },

  async notifications() {
    await delay(140);
    const id = actorId();
    return getDb()
      .notifications.filter((n) => n.userId === id)
      .sort((a, b) => b.date.localeCompare(a.date));
  },

  async markRead(id) {
    await delay(80);
    write((db) => {
      const item = db.notifications.find((n) => n.id === id);
      if (item) item.read = true;
    });
  },

  async proxies() {
    await delay(180);
    const ids = actor().proxyOf;
    const found = ids.map((id) => findUser(id)).filter((u): u is User => Boolean(u));
    return found;
  },
};
