import type { Api } from '../../contract/api';
import type { Db } from '../db';
import { delay, fail, getDb, nextId, write } from '../db';
import { actorId } from './ctx';

const SPIN = [
  { prize: '۵۰ امتیاز', points: 50 },
  { prize: '۱۰۰ امتیاز', points: 100 },
  { prize: '۲۰۰ امتیاز', points: 200 },
  { prize: '۳۰۰ امتیاز', points: 300 },
  { prize: '۵۰۰ امتیاز', points: 500 },
  { prize: 'دوباره بچرخان', points: 0 },
];

function mine(db: Db) {
  const user = db.users.find((u) => u.id === actorId());
  if (!user) fail('حساب فعال پیدا نشد.');
  return user;
}

export const clubApi: Api['club'] = {
  async levels() {
    await delay(120);
    return getDb().levels;
  },

  async missions() {
    await delay(170);
    return getDb().missions;
  },

  async completeMission(id) {
    await delay(320);
    return write((db) => {
      const mission = db.missions.find((m) => m.id === id);
      if (!mission) fail('ماموریت پیدا نشد.');
      if (mission.done) fail('این ماموریت قبلاً کامل شده است.');
      mission.progress = mission.target;
      mission.done = true;
      const user = mine(db);
      user.points += mission.reward;
      user.axisPoints[mission.axis] += mission.reward;
      db.pointsTxs.push({
        id: nextId('pt'),
        userId: user.id,
        date: new Date().toISOString(),
        axis: mission.axis,
        points: mission.reward,
        reason: `ماموریت: ${mission.title}`,
      });
      return mission;
    });
  },

  async badges() {
    await delay(140);
    return getDb().badges;
  },

  async ledger() {
    await delay(190);
    const id = actorId();
    return getDb()
      .pointsTxs.filter((t) => t.userId === id)
      .sort((a, b) => b.date.localeCompare(a.date));
  },

  async leaderboard() {
    await delay(160);
    const db = getDb();
    return {
      teams: [...db.teams].sort((a, b) => b.points - a.points),
      top: [...db.topMembers].sort((a, b) => b.points - a.points),
    };
  },

  async rewards() {
    await delay(150);
    return getDb().rewards;
  },

  async redeem(id) {
    await delay(380);
    return write((db) => {
      const reward = db.rewards.find((r) => r.id === id);
      if (!reward) fail('پاداش پیدا نشد.');
      if (reward.stock < 1) fail('موجودی این پاداش تمام شده است.');
      const user = mine(db);
      if (user.points < reward.cost) fail('امتیاز کافی برای این پاداش ندارید.');
      user.points -= reward.cost;
      reward.stock -= 1;
      db.pointsTxs.push({
        id: nextId('pt'),
        userId: user.id,
        date: new Date().toISOString(),
        axis: 'loyalty',
        points: -reward.cost,
        reason: `دریافت پاداش: ${reward.title}`,
      });
      return { reward, points: user.points };
    });
  },

  async spinWheel() {
    await delay(600);
    const pick = SPIN[Math.floor(Math.random() * SPIN.length)];
    if (pick.points === 0) return { ...pick, points: 0 };
    const points = write((db) => {
      const user = mine(db);
      user.points += pick.points;
      user.axisPoints.loyalty += pick.points;
      db.pointsTxs.push({
        id: nextId('pt'),
        userId: user.id,
        date: new Date().toISOString(),
        axis: 'loyalty',
        points: pick.points,
        reason: 'گردونه شانس',
      });
      return user.points;
    });
    return { prize: pick.prize, points };
  },

  async addPoints(axis, points, reason) {
    await delay(120);
    return write((db) => {
      const user = mine(db);
      user.points += points;
      user.axisPoints[axis] += points;
      db.pointsTxs.push({
        id: nextId('pt'),
        userId: user.id,
        date: new Date().toISOString(),
        axis,
        points,
        reason,
      });
      return user.points;
    });
  },

  async completeOnboarding(giftId) {
    await delay(380);
    return write((db) => {
      const user = mine(db);
      user.onboarded = true;
      const gift = db.rewards.find((r) => r.id === giftId);
      if (gift && gift.stock > 0) {
        gift.stock -= 1;
        db.pointsTxs.push({
          id: nextId('pt'),
          userId: user.id,
          date: new Date().toISOString(),
          axis: 'loyalty',
          points: 0,
          reason: `هدیه خوش‌آمدگویی: ${gift.title}`,
        });
      }
      return { ...user };
    });
  },
};
