import type { Api } from '../../contract/api';
import type { Claim, ClaimCategory, ClaimStep } from '../../contract/types';
import { delay, fail, getDb, write } from '../db';
import { actorId, assertMember } from './ctx';

const COVER: Record<ClaimCategory, number> = {
  hospital: 0.85,
  outpatient: 0.7,
  dental: 0.6,
  optic: 0.5,
  drug: 0.7,
  lab: 0.8,
  physio: 0.7,
};

const CATEGORY_LABEL: Record<ClaimCategory, string> = {
  hospital: 'بستری',
  outpatient: 'سرپایی',
  dental: 'دندان‌پزشکی',
  optic: 'اپتیک',
  drug: 'دارو',
  lab: 'آزمایشگاه',
  physio: 'فیزیوتراپی',
};

function findClaim(id: string): Claim {
  const claim = getDb().claims.find((c) => c.id === id && c.userId === actorId());
  if (!claim) fail('پرونده خسارت پیدا نشد.');
  return claim;
}

export const insuranceApi: Api['insurance'] = {
  async policies() {
    await delay(190);
    const id = actorId();
    return getDb().policies.filter((p) => p.userId === id);
  },

  async claims() {
    await delay(200);
    const id = actorId();
    return getDb()
      .claims.filter((c) => c.userId === id)
      .sort((a, b) => b.id.localeCompare(a.id));
  },

  async claim(id) {
    await delay(160);
    return findClaim(id);
  },

  async submitClaim(input) {
    await delay(420);
    assertMember(input.memberId);
    return write((db) => {
      const policy = db.policies.find((p) => p.id === input.policyId && p.userId === actorId());
      if (!policy) fail('بیمه‌نامه انتخاب‌شده معتبر نیست.');
      const seq = 1050 + db.claims.length;
      const steps: ClaimStep[] = [
        { status: 'submitted', date: new Date().toISOString(), note: 'ثبت درخواست و بارگذاری مدارک' },
      ];
      const claim: Claim = {
        id: `CLM-${seq}`,
        userId: actorId(),
        policyId: policy.id,
        memberId: input.memberId,
        title: input.title,
        category: input.category,
        requested: input.amount,
        status: 'submitted',
        steps,
        docs: input.docs,
        providerId: input.providerId,
        tracking: `TRK-${seq}-${Math.floor(100 + Math.random() * 899)}`,
      };
      db.claims.push(claim);
      return claim;
    });
  },

  async appeal(id, text) {
    await delay(320);
    return write((db) => {
      const claim = db.claims.find((c) => c.id === id && c.userId === actorId());
      if (!claim) fail('پرونده خسارت پیدا نشد.');
      claim.status = 'appealed';
      claim.steps.push({ status: 'appealed', date: new Date().toISOString(), note: text });
      return claim;
    });
  },

  async uploadDoc(id, name) {
    await delay(360);
    return write((db) => {
      const claim = db.claims.find((c) => c.id === id && c.userId === actorId());
      if (!claim) fail('پرونده خسارت پیدا نشد.');
      claim.docs.push(name);
      if (claim.status === 'needs_docs') {
        claim.status = 'reviewing';
        claim.steps.push({
          status: 'reviewing',
          date: new Date().toISOString(),
          note: 'مدارک تکمیل شد — بازگشت به بررسی',
        });
      }
      return claim;
    });
  },

  async providers(q) {
    await delay(210);
    return getDb().providers.filter(
      (p) =>
        (!q?.kind || p.kind === q.kind) &&
        (!q?.city || p.city === q.city) &&
        (!q?.supp || p.acceptsSupplementary) &&
        (!q?.oil || p.oilOwned),
    );
  },

  async products() {
    await delay(170);
    return getDb().insuranceProducts;
  },

  async estimate(input) {
    await delay(240);
    const policy = getDb().policies.find((p) => p.id === input.policyId && p.userId === actorId());
    if (!policy) fail('بیمه‌نامه انتخاب‌شده معتبر نیست.');
    const remaining = Math.max(0, policy.ceiling - policy.used);
    const covered = Math.min(Math.round(input.amount * COVER[input.category]), remaining);
    const patient = input.amount - covered;
    return {
      covered,
      patient,
      note:
        remaining === 0
          ? 'سقف این بیمه‌نامه تکمیل شده است؛ پرداخت کامل بر عهده بیمار است.'
          : `پوشش ${CATEGORY_LABEL[input.category]} ${Math.round(COVER[input.category] * 100)}٪ است؛ مانده سقف ${remaining.toLocaleString('fa-IR')} تومان.`,
    };
  },
};
