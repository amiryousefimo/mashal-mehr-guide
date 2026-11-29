import type { Api } from '../../contract/api';
import type { Booking, ServiceRequest } from '../../contract/types';
import { delay, fail, getDb, nextId, write } from '../db';
import { actorId } from './ctx';

const DAY = 86_400_000;

const newRequest = (kind: string, title: string, steps: string[]): ServiceRequest => ({
  id: nextId('sr'),
  userId: actorId(),
  kind,
  title,
  tracking: `SR-${Math.floor(7000 + Math.random() * 999)}`,
  status: 'open',
  createdAt: new Date().toISOString(),
  steps: steps.map((step, index) => ({
    title: step,
    date: new Date(Date.now() + index * 2 * DAY).toISOString(),
    done: index === 0,
  })),
});

export const welfareApi: Api['welfare'] = {
  async centers(q) {
    await delay(190);
    return getDb().centers.filter(
      (c) => (!q?.city || c.city === q.city) && (!q?.kind || c.kind === q.kind),
    );
  },

  async center(id) {
    await delay(150);
    const center = getDb().centers.find((c) => c.id === id);
    if (!center) fail('مرکز رفاهی پیدا نشد.');
    return center;
  },

  async availability(id, monthISO) {
    await delay(220);
    const center = getDb().centers.find((c) => c.id === id);
    if (!center) fail('مرکز رفاهی پیدا نشد.');
    const base = new Date(monthISO);
    const year = base.getFullYear();
    const month = base.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const nightly = Math.max(1, Math.round(center.capacity / 8));
    const out: { date: string; left: number }[] = [];
    for (let day = 1; day <= days; day += 1) {
      const date = new Date(year, month, day, 12, 0, 0);
      const weekday = date.getDay();
      const left =
        weekday === 4 || weekday === 5
          ? Math.max(0, nightly - 3 - (day % 3))
          : Math.max(0, nightly - (day % 4));
      out.push({ date: date.toISOString(), left });
    }
    return out;
  },

  async book(input) {
    await delay(400);
    const center = getDb().centers.find((c) => c.id === input.centerId);
    if (!center) fail('مرکز رفاهی پیدا نشد.');
    const nights = Math.max(
      1,
      Math.round((new Date(input.to).getTime() - new Date(input.from).getTime()) / DAY),
    );
    return write((db) => {
      const booking: Booking = {
        id: nextId('bk'),
        userId: actorId(),
        centerId: center.id,
        from: input.from,
        to: input.to,
        guests: input.guests,
        status: center.lotteryOnly ? 'waitlist' : 'confirmed',
        price: nights * center.price,
        code: `BK-${Math.floor(8000 + Math.random() * 1999)}`,
      };
      db.bookings.push(booking);
      return booking;
    });
  },

  async bookings() {
    await delay(180);
    const id = actorId();
    return getDb()
      .bookings.filter((b) => b.userId === id)
      .sort((a, b) => b.from.localeCompare(a.from));
  },

  async cancel(id) {
    await delay(240);
    return write((db) => {
      const booking = db.bookings.find((b) => b.id === id && b.userId === actorId());
      if (!booking) fail('رزرو پیدا نشد.');
      booking.status = 'cancelled';
      return booking;
    });
  },

  async lotteries() {
    await delay(160);
    return getDb().lotteries;
  },

  async joinLottery(id) {
    await delay(300);
    return write((db) => {
      const lottery = db.lotteries.find((l) => l.id === id);
      if (!lottery) fail('قرعه‌کشی پیدا نشد.');
      if (lottery.status !== 'open') fail('مهلت این قرعه‌کشی بسته شده است.');
      lottery.joined = true;
      lottery.applicants += 1;
      return lottery;
    });
  },

  async tours() {
    await delay(180);
    return getDb().tours;
  },

  async reserveTour(id) {
    await delay(360);
    return write((db) => {
      const tour = db.tours.find((t) => t.id === id);
      if (!tour) fail('تور پیدا نشد.');
      if (tour.left < 1) fail('ظرفیت این تور تکمیل شده است.');
      tour.left -= 1;
      const booking: Booking = {
        id: nextId('bk'),
        userId: actorId(),
        centerId: `tour:${tour.id}`,
        from: tour.start,
        to: new Date(new Date(tour.start).getTime() + tour.nights * DAY).toISOString(),
        guests: 1,
        status: 'pending',
        price: tour.price,
        code: `TR-${Math.floor(3000 + Math.random() * 999)}`,
      };
      db.bookings.push(booking);
      return booking;
    });
  },

  async housing() {
    await delay(170);
    return getDb().housing;
  },

  async registerHousing(id) {
    await delay(340);
    return write((db) => {
      const plan = db.housing.find((h) => h.id === id);
      if (!plan) fail('طرح مسکن پیدا نشد.');
      if (!db.housingRegs.includes(id)) db.housingRegs.push(id);
      const request = newRequest('housing', `ثبت‌نام ${plan.title}`, [
        'ثبت‌نام اولیه',
        'بررسی سابقه و وضعیت مسکن',
        'امتیازدهی و اعلام اولویت',
      ]);
      db.requests.push(request);
      return request;
    });
  },

  async homeServices() {
    await delay(150);
    return getDb().homeServices;
  },

  async requestHomeService(input) {
    await delay(330);
    return write((db) => {
      const service = db.homeServices.find((s) => s.id === input.serviceId);
      if (!service) fail('خدمت انتخاب‌شده پیدا نشد.');
      const request = newRequest('home_service', `${service.title} — ${input.address}`, [
        'ثبت درخواست',
        'هماهنگی تکنسین',
        'انجام خدمت',
      ]);
      db.requests.push(request);
      return request;
    });
  },
};
