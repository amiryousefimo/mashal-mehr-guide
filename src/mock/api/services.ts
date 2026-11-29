import type { Api } from '../../contract/api';
import type { Certificate, ServiceRequest } from '../../contract/types';
import { delay, fail, getDb, nextId, write } from '../db';
import { actorId } from './ctx';

const DAY = 86_400_000;

export const servicesApi: Api['services'] = {
  async requests() {
    await delay(180);
    const id = actorId();
    return getDb()
      .requests.filter((r) => r.userId === id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  async request(id) {
    await delay(150);
    const request = getDb().requests.find((r) => r.id === id && r.userId === actorId());
    if (!request) fail('درخواست پیدا نشد.');
    return request;
  },

  async createRequest(input) {
    await delay(380);
    return write((db) => {
      const request: ServiceRequest = {
        id: nextId('sr'),
        userId: actorId(),
        kind: input.kind,
        title: input.title,
        tracking: `SR-${Math.floor(7000 + Math.random() * 999)}`,
        status: 'open',
        createdAt: new Date().toISOString(),
        steps: [
          { title: 'ثبت درخواست', date: new Date().toISOString(), done: true },
          { title: 'بررسی کارشناس', date: new Date(Date.now() + 2 * DAY).toISOString(), done: false },
          { title: 'تأیید و ابلاغ', date: new Date(Date.now() + 4 * DAY).toISOString(), done: false },
        ],
      };
      db.requests.push(request);
      return request;
    });
  },

  async certificates() {
    await delay(170);
    const id = actorId();
    return getDb().certificates.filter((c) => c.userId === id);
  },

  async issueCertificate(kind) {
    await delay(420);
    return write((db) => {
      const titles: Record<string, string> = {
        employment: 'گواهی اشتغال به کار',
        salary: 'گواهی حقوق و دستمزد',
        insurance: 'گواهی سابقه بیمه تکمیلی',
        tax: 'گواهی مالیات بر درآمد',
      };
      const certificate: Certificate = {
        id: nextId('ct'),
        userId: actorId(),
        kind,
        title: titles[kind] ?? 'گواهی اداری',
        issuedAt: new Date().toISOString(),
        verifyCode: `NIS-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(1000 + Math.random() * 8999)}`,
      };
      db.certificates.push(certificate);
      return certificate;
    });
  },

  async legal() {
    await delay(150);
    return getDb().legal;
  },
};
