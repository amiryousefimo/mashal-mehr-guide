/** Session + ownership helpers shared by every domain module. */
import type { Member, Session, User } from '../../contract/types';
import { fail, getDb, readSession, writeSession } from '../db';

export function getSession(): Session | null {
  const db = getDb();
  const session = readSession();
  if (!session) return null;
  if (!db.users.some((u) => u.id === session.userId)) return null;
  return session;
}

export function setSession(session: Session | null): void {
  writeSession(session);
}

export function findUser(id: string): User | undefined {
  return getDb().users.find((u) => u.id === id);
}

/** The person data is being read/written for — never the raw session owner. */
export function actor(): User {
  const session = getSession();
  if (!session) fail('برای ادامه باید وارد شوید.');
  const user = findUser(session.actingAs);
  if (!user) fail('حساب فعال پیدا نشد.');
  return user;
}

export const actorId = (): string => actor().id;

export function myMembers(): Member[] {
  const id = actorId();
  return getDb().members.filter((m) => m.userId === id);
}

export function assertMember(memberId: string): Member {
  const member = getDb().members.find((m) => m.id === memberId && m.userId === actorId());
  if (!member) fail('این فرد در خانواده شما ثبت نشده است.');
  return member;
}
