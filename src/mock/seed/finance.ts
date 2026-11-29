import type {
  Benefit,
  Bill,
  Loan,
  LoanProduct,
  Partner,
  Payslip,
  WalletTx,
} from '../../contract/types';
import { fixed, iso } from './util';

export const PAYSLIPS: Payslip[] = [
  {
    id: 'ps-11',
    userId: 'u-mehdi',
    month: iso(-8, 8),
    items: [
      { title: 'حقوق پایه', amount: 18_400_000 },
      { title: 'فوق‌العاده منطقه', amount: 4_600_000 },
      { title: 'فوق‌العاده مأموریت', amount: 1_250_000 },
      { title: 'کمک‌هزینه مسکن', amount: 2_200_000 },
    ],
    deductions: [
      { title: 'بیمه سهم کارمند', amount: 2_450_000 },
      { title: 'مالیات', amount: 1_820_000 },
      { title: 'آب، برق و گاز', amount: 760_000 },
    ],
    gross: 26_450_000,
    net: 21_420_000,
  },
  {
    id: 'ps-10',
    userId: 'u-mehdi',
    month: fixed(2026, 9, 1),
    items: [
      { title: 'حقوق پایه', amount: 18_400_000 },
      { title: 'فوق‌العاده منطقه', amount: 4_600_000 },
      { title: 'اضافه‌کاری', amount: 980_000 },
    ],
    deductions: [
      { title: 'بیمه سهم کارمند', amount: 2_410_000 },
      { title: 'مالیات', amount: 1_690_000 },
      { title: 'وام مسکن', amount: 3_200_000 },
    ],
    gross: 23_980_000,
    net: 16_680_000,
  },
  {
    id: 'ps-09',
    userId: 'u-mehdi',
    month: fixed(2026, 8, 1),
    items: [
      { title: 'حقوق پایه', amount: 17_900_000 },
      { title: 'فوق‌العاده منطقه', amount: 4_475_000 },
    ],
    deductions: [
      { title: 'بیمه سهم کارمند', amount: 2_320_000 },
      { title: 'مالیات', amount: 1_610_000 },
    ],
    gross: 22_375_000,
    net: 18_445_000,
  },
];

export const BENEFITS: Benefit[] = [
  { id: 'bn-01', userId: 'u-mehdi', title: 'بن نوروز ۱۴۰۵', amount: 8_000_000, due: iso(6), status: 'pending' },
  { id: 'bn-02', userId: 'u-mehdi', title: 'کمک‌هزینه شیرخشک آوا', amount: 1_200_000, due: iso(-40), status: 'paid' },
  { id: 'bn-03', userId: 'u-mehdi', title: 'هزینه عینک فرزند', amount: 2_500_000, due: iso(-12), status: 'overdue' },
  { id: 'bn-04', userId: 'u-mehdi', title: 'بسته سلامت خانواده', amount: 3_400_000, due: iso(28), status: 'pending' },
];

export const LOAN_PRODUCTS: LoanProduct[] = [
  {
    id: 'lp-01',
    title: 'وام ضروری کوتاه‌مدت',
    max: 80_000_000,
    rate: 4,
    months: 12,
    conditions: ['حداقل ۲ سال سابقه', 'بدون چک برگشتی', 'سقف دو وام فعال'],
  },
  {
    id: 'lp-02',
    title: 'وام مسکن خانواده',
    max: 600_000_000,
    rate: 9,
    months: 60,
    conditions: ['نداشتن مسکن ملکی', 'حداقل ۵ سال سابقه', 'تعهد کارمندی'],
  },
  {
    id: 'lp-03',
    title: 'وام لوازم خانگی و جهیزیه',
    max: 250_000_000,
    rate: 6,
    months: 36,
    conditions: ['متأهل یا در آستانه ازدواج', 'حداقل ۳ سال سابقه'],
  },
];

export const LOANS: Loan[] = [
  {
    id: 'ln-01',
    userId: 'u-mehdi',
    productId: 'lp-03',
    amount: 120_000_000,
    months: 36,
    paidMonths: 14,
    installment: 3_200_000,
    status: 'active',
  },
];

export const WALLET_TXS: WalletTx[] = [
  { id: 'wt-01', userId: 'u-mehdi', date: iso(0, 11, 20), title: 'کش‌بک خرید از فروشگاه مهرگان', amount: 186_000, kind: 'cashback' },
  { id: 'wt-02', userId: 'u-mehdi', date: iso(-1, 12, 10), title: 'پیش‌پرداخت مرکز رفاهی رامسر', amount: -1_650_000, kind: 'out' },
  { id: 'wt-03', userId: 'u-mehdi', date: iso(-3, 20, 45), title: 'شارژ کیف پول', amount: 5_000_000, kind: 'in' },
  { id: 'wt-04', userId: 'u-mehdi', date: iso(-4, 18, 5), title: 'خرید داروخانه مهرگان', amount: -420_000, kind: 'out' },
  { id: 'wt-05', userId: 'u-mehdi', date: iso(-6, 9, 30), title: 'کش‌بک پمپ بنزین همراه', amount: 95_000, kind: 'cashback' },
  { id: 'wt-06', userId: 'u-mehdi', date: iso(-9, 14, 0), title: 'پرداخت قبض برق', amount: -310_000, kind: 'out' },
  { id: 'wt-07', userId: 'u-mehdi', date: iso(-12, 10, 15), title: 'واریز خسارت بیمه CLM-1029', amount: 1_280_000, kind: 'in' },
  { id: 'wt-08', userId: 'u-mehdi', date: iso(-15, 21, 10), title: 'خرید از رستوران باغ نخل', amount: -880_000, kind: 'out' },
];

export const WALLET_BALANCE = 6_842_000;

export const BILLS: Bill[] = [
  { id: 'bl-01', userId: 'u-mehdi', kind: 'electric', amount: 1_240_000, due: iso(4), paid: false },
  { id: 'bl-02', userId: 'u-mehdi', kind: 'water', amount: 380_000, due: iso(9), paid: false },
  { id: 'bl-03', userId: 'u-mehdi', kind: 'gas', amount: 520_000, due: iso(12), paid: false },
  { id: 'bl-04', userId: 'u-mehdi', kind: 'phone', amount: 640_000, due: iso(-2), paid: true },
];

export const PARTNERS: Partner[] = [
  { id: 'pr-01', brand: 'هایپر مهرگان', category: 'grocery', discountPct: 12, cashbackPct: 2, city: 'اهواز', code: 'OIL-GRC-12', minLevel: 1, logo: 'shopping-basket' },
  { id: 'pr-02', brand: 'داروخانه دکتر آرام', category: 'pharmacy', discountPct: 18, cashbackPct: 3, city: 'سراسر کشور', code: 'OIL-PHR-18', minLevel: 1, logo: 'pill' },
  { id: 'pr-03', brand: 'پوشاک پارسی', category: 'clothing', discountPct: 25, cashbackPct: 1, city: 'تهران', code: 'OIL-CLT-25', minLevel: 2, logo: 'shirt' },
  { id: 'pr-04', brand: 'جایگاه سوخت همراه', category: 'fuel', discountPct: 8, cashbackPct: 4, city: 'سراسر کشور', code: 'OIL-FUL-08', minLevel: 1, logo: 'fuel' },
  { id: 'pr-05', brand: 'آژانس هوایی آسمان‌نفت', category: 'travel', discountPct: 15, cashbackPct: 2, city: 'سراسر کشور', code: 'OIL-TRV-15', minLevel: 2, logo: 'plane' },
  { id: 'pr-06', brand: 'دیجیتال پارس', category: 'electronics', discountPct: 10, cashbackPct: 1, city: 'آنلاین', code: 'OIL-DIG-10', minLevel: 2, logo: 'smartphone' },
  { id: 'pr-07', brand: 'رستوران باغ نخل', category: 'restaurant', discountPct: 20, cashbackPct: 2, city: 'اهواز', code: 'OIL-RST-20', minLevel: 1, logo: 'utensils' },
  { id: 'pr-08', brand: 'آموزشگاه دانش‌پویا', category: 'education', discountPct: 30, cashbackPct: 0, city: 'آنلاین', code: 'OIL-EDU-30', minLevel: 1, logo: 'graduation-cap' },
  { id: 'pr-09', brand: 'هایپر نفت آبادان', category: 'grocery', discountPct: 10, cashbackPct: 2, city: 'آبادان', code: 'OIL-GRC-10', minLevel: 1, logo: 'shopping-basket' },
  { id: 'pr-10', brand: 'داروخانه شبانه‌روزی سلامت', category: 'pharmacy', discountPct: 15, cashbackPct: 3, city: 'مشهد', code: 'OIL-PHR-15', minLevel: 1, logo: 'pill' },
  { id: 'pr-11', brand: 'کتاب‌فروشی فرهنگ', category: 'education', discountPct: 22, cashbackPct: 0, city: 'آنلاین', code: 'OIL-EDU-22', minLevel: 1, logo: 'book-open' },
  { id: 'pr-12', brand: 'هتل آسمان شیراز', category: 'travel', discountPct: 18, cashbackPct: 3, city: 'شیراز', code: 'OIL-TRV-18', minLevel: 3, logo: 'bed-double' },
];
