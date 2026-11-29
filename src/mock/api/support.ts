import type { Api } from '../../contract/api';
import { delay, fail, getDb, nextId, write } from '../db';
import { getSession } from './ctx';

export const supportApi: Api['support'] = {
  async createTicket(input) {
    await delay(420);
    if (!input.topic.trim()) fail('موضوع درخواست را بنویسید.');
    return write((db) => {
      const session = getSession();
      const ticket = {
        id: nextId('tk'),
        userId: session?.userId,
        topic: input.topic.trim(),
        transcript: input.transcript,
        mobile: input.mobile,
        preferredTime: input.preferredTime,
        tracking: `TK-${Math.floor(4000 + Math.random() * 999)}`,
        status: 'open' as const,
        createdAt: new Date().toISOString(),
      };
      db.tickets.push(ticket);
      return ticket;
    });
  },

  async tickets() {
    await delay(150);
    const session = getSession();
    if (!session) return [];
    return getDb().tickets.filter((t) => t.userId === session.userId);
  },
};
