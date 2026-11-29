import type { Api } from '../../contract/api';
import type { Loan } from '../../contract/types';
import { delay, fail, getDb, nextId, write } from '../db';
import { actorId } from './ctx';

export const financeApi: Api['finance'] = {
  async payslips() {
    await delay(180);
    const id = actorId();
    return getDb()
      .payslips.filter((p) => p.userId === id)
      .sort((a, b) => b.month.localeCompare(a.month));
  },

  async benefits() {
    await delay(160);
    const id = actorId();
    return getDb().benefits.filter((b) => b.userId === id);
  },

  async loanProducts() {
    await delay(150);
    return getDb().loanProducts;
  },

  async loans() {
    await delay(170);
    const id = actorId();
    return getDb().loans.filter((l) => l.userId === id);
  },

  async requestLoan(input) {
    await delay(420);
    return write((db) => {
      const product = db.loanProducts.find((p) => p.id === input.productId);
      if (!product) fail('طرح وام پیدا نشد.');
      if (input.amount < 1 || input.amount > product.max) {
        fail(`مبلغ درخواستی باید بین ۱ تا ${product.max.toLocaleString('fa-IR')} تومان باشد.`);
      }
      const installment = Math.round((input.amount * (1 + product.rate / 100)) / input.months);
      const loan: Loan = {
        id: nextId('ln'),
        userId: actorId(),
        productId: product.id,
        amount: input.amount,
        months: input.months,
        paidMonths: 0,
        installment,
        status: 'requested',
      };
      db.loans.push(loan);
      return loan;
    });
  },

  async wallet() {
    await delay(160);
    const id = actorId();
    return {
      balance: getDb().walletBalance,
      txs: getDb()
        .walletTxs.filter((t) => t.userId === id)
        .sort((a, b) => b.date.localeCompare(a.date)),
    };
  },

  async topUp(amount) {
    await delay(300);
    if (amount < 10_000) fail('حداقل مبلغ شارژ ۱۰٬۰۰۰ تومان است.');
    return write((db) => {
      db.walletBalance += amount;
      db.walletTxs.push({
        id: nextId('wt'),
        userId: actorId(),
        date: new Date().toISOString(),
        title: 'شارژ کیف پول',
        amount,
        kind: 'in',
      });
      return { balance: db.walletBalance };
    });
  },

  async bills() {
    await delay(180);
    const id = actorId();
    return getDb()
      .bills.filter((b) => b.userId === id)
      .sort((a, b) => Number(a.paid) - Number(b.paid) || a.due.localeCompare(b.due));
  },

  async payBill(id) {
    await delay(320);
    return write((db) => {
      const bill = db.bills.find((b) => b.id === id && b.userId === actorId());
      if (!bill) fail('قبض پیدا نشد.');
      if (bill.paid) fail('این قبض قبلاً پرداخت شده است.');
      if (db.walletBalance < bill.amount) fail('موجودی کیف پول کافی نیست.');
      bill.paid = true;
      db.walletBalance -= bill.amount;
      db.walletTxs.push({
        id: nextId('wt'),
        userId: actorId(),
        date: new Date().toISOString(),
        title: `پرداخت قبض ${bill.kind}`,
        amount: -bill.amount,
        kind: 'out',
      });
      return bill;
    });
  },

  async partners(q) {
    await delay(150);
    return getDb().partners.filter((p) => !q?.category || p.category === q.category);
  },
};
