import type {
  Appointment,
  Doctor,
  MedRecord,
  MedReminder,
  Prescription,
  Slot,
  Vital,
  VitalKind,
} from '../../contract/types';
import { iso } from './util';

export const DOCTORS: Doctor[] = [
  { id: 'd-01', name: 'دکتر رضا فرهادی', specialty: 'قلب و عروق', city: 'اهواز', providerId: 'p-04', rating: 4.8, videoVisit: true, fee: 1_900_000 },
  { id: 'd-02', name: 'دکتر مریم کاظمی', specialty: 'پزشک خانواده', city: 'اهواز', providerId: 'p-12', rating: 4.6, videoVisit: true, fee: 950_000 },
  { id: 'd-03', name: 'دکتر امیر نجفی', specialty: 'ارتوپدی', city: 'اهواز', providerId: 'p-01', rating: 4.5, videoVisit: false, fee: 1_650_000 },
  { id: 'd-04', name: 'دکتر سعیده احمدی', specialty: 'اطفال', city: 'اهواز', providerId: 'p-01', rating: 4.9, videoVisit: true, fee: 1_200_000 },
  { id: 'd-05', name: 'دکتر حسین مرادی', specialty: 'داخلی', city: 'آبادان', providerId: 'p-02', rating: 4.4, videoVisit: true, fee: 1_050_000 },
  { id: 'd-06', name: 'دکتر نگار سلطانی', specialty: 'چشم', city: 'تهران', providerId: 'p-03', rating: 4.7, videoVisit: false, fee: 1_800_000 },
  { id: 'd-07', name: 'دکتر علی کاشانی', specialty: 'پوست و مو', city: 'تهران', providerId: 'p-03', rating: 4.3, videoVisit: true, fee: 1_400_000 },
  { id: 'd-08', name: 'دکتر فاطمه رحیمی', specialty: 'تغذیه', city: 'اهواز', providerId: 'p-12', rating: 4.8, videoVisit: true, fee: 780_000 },
  { id: 'd-09', name: 'دکتر محمد صادقی', specialty: 'زنان', city: 'اصفهان', providerId: 'p-11', rating: 4.5, videoVisit: false, fee: 1_550_000 },
  { id: 'd-10', name: 'دکتر شیدا نیک‌پور', specialty: 'روان‌شناسی', city: 'تهران', providerId: 'p-09', rating: 4.9, videoVisit: true, fee: 1_100_000 },
];

/** 6 free slots per doctor over the next 6 days, deterministic. */
export function buildSlots(): Slot[] {
  const out: Slot[] = [];
  DOCTORS.forEach((doc, di) => {
    for (let i = 0; i < 6; i += 1) {
      const day = 1 + ((i + di) % 6);
      const hour = 9 + ((di * 2 + i * 3) % 9);
      out.push({
        id: `s-${doc.id}-${i}`,
        doctorId: doc.id,
        start: iso(day, hour, i % 2 === 0 ? 0 : 30),
        free: (di + i) % 4 !== 3,
      });
    }
  });
  return out;
}

export const APPOINTMENTS: Appointment[] = [
  {
    id: 'ap-001',
    userId: 'u-mehdi',
    memberId: 'm-hassan',
    doctorId: 'd-01',
    start: iso(1, 10, 30),
    mode: 'inperson',
    status: 'booked',
  },
  {
    id: 'ap-002',
    userId: 'u-mehdi',
    memberId: 'm-mehdi',
    doctorId: 'd-10',
    start: iso(-9, 18, 0),
    mode: 'video',
    status: 'done',
  },
];

export const PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx-001',
    userId: 'u-mehdi',
    memberId: 'm-hassan',
    code: 'RX-8842-1190',
    doctorName: 'دکتر رضا فرهادی',
    date: iso(-1, 10, 45),
    status: 'active',
    items: [
      { drug: 'متفورمین ۵۰۰', dose: '۱ قرص صبح و شب', qty: 60, covered: true, patientShare: 42_000 },
      { drug: 'آتورواستاتین ۲۰', dose: '۱ قرص شب', qty: 30, covered: true, patientShare: 38_000 },
      { drug: 'آسپرین ۸۰', dose: '۱ قرص روزانه', qty: 30, covered: true, patientShare: 12_000 },
    ],
  },
  {
    id: 'rx-002',
    userId: 'u-mehdi',
    memberId: 'm-ava',
    code: 'RX-8840-1188',
    doctorName: 'دکتر سعیده احمدی',
    date: iso(-8, 17, 10),
    status: 'dispensed',
    pharmacyId: 'p-08',
    items: [
      { drug: 'شربت آهن', dose: '۵ میلی‌لیتر روزانه', qty: 1, covered: true, patientShare: 26_000 },
      { drug: 'قطره ویتامین D', dose: '۱۰ قطره روزانه', qty: 1, covered: false, patientShare: 78_000 },
    ],
  },
  {
    id: 'rx-003',
    userId: 'u-mehdi',
    memberId: 'm-zahra',
    code: 'RX-8836-1174',
    doctorName: 'دکتر محمد صادقی',
    date: iso(-22, 12, 0),
    status: 'expired',
    items: [{ drug: 'قرص آهن', dose: '۱ قرص روزانه', qty: 30, covered: true, patientShare: 18_000 }],
  },
];

export const RECORDS: MedRecord[] = [
  {
    id: 'r-001',
    memberId: 'm-hassan',
    kind: 'lab',
    title: 'آزمایش قند خون ناشتا و HbA1c',
    date: iso(-3, 8, 30),
    summary: 'قند ناشتا بالاتر از محدوده هدف؛ نیاز به بازبینی دوز دارو توسط پزشک.',
    values: [
      { name: 'قند ناشتا', value: 148, unit: 'mg/dL', min: 70, max: 100 },
      { name: 'HbA1c', value: 7.4, unit: '%', min: 4, max: 5.7 },
      { name: 'کلسترول تام', value: 192, unit: 'mg/dL', min: 120, max: 200 },
    ],
  },
  {
    id: 'r-002',
    memberId: 'm-hassan',
    kind: 'visit',
    title: 'ویزیت متخصص قلب',
    date: iso(-32, 11, 0),
    summary: 'فشار خون کنترل‌شده. ادامه درمان فعلی و کنترل وزن توصیه شد.',
  },
  {
    id: 'r-003',
    memberId: 'm-zahra',
    kind: 'imaging',
    title: 'MRI زانو راست',
    date: iso(-14, 16, 20),
    summary: 'پارگی جزئی رباط صلیبی قدامی؛ فیزیوتراپی ۶ جلسه توصیه شد.',
  },
  {
    id: 'r-004',
    memberId: 'm-ava',
    kind: 'vaccine',
    title: 'واکسن سه‌گانه (یادآور)',
    date: iso(-60, 9, 0),
    summary: 'تزریق انجام شد. نوبت بعدی: ۱۰ سال آینده.',
  },
  {
    id: 'r-005',
    memberId: 'm-mehdi',
    kind: 'lab',
    title: 'چکاپ سالانه',
    date: iso(-95, 8, 0),
    summary: 'شاخص‌ها در محدوده نرمال. ویتامین D کمی پایین؛ مکمل توصیه شد.',
    values: [
      { name: 'ویتامین D', value: 22, unit: 'ng/mL', min: 30, max: 100 },
      { name: 'تری‌گلیسیرید', value: 168, unit: 'mg/dL', min: 50, max: 150 },
    ],
  },
];

const vitalSeries = (memberId: string, kind: VitalKind, base: number, spread: number, days = 14): Vital[] =>
  Array.from({ length: days }, (_, i) => {
    const wobble = Math.sin(i * 1.7 + base) * spread;
    return {
      id: `v-${memberId}-${kind}-${i}`,
      memberId,
      kind,
      value: Math.round((base + wobble) * 10) / 10,
      date: iso(-(days - i), 8, 0),
    };
  });

export const VITALS: Vital[] = [
  ...vitalSeries('m-hassan', 'bp_sys', 138, 9),
  ...vitalSeries('m-hassan', 'bp_dia', 86, 6),
  ...vitalSeries('m-hassan', 'glucose', 142, 18),
  ...vitalSeries('m-mehdi', 'weight', 82, 1.4),
  ...vitalSeries('m-mehdi', 'steps', 6800, 1400),
  ...vitalSeries('m-zahra', 'hr', 74, 7),
];

export const MEDS: MedReminder[] = [
  { id: 'md-01', memberId: 'm-hassan', drug: 'متفورمین ۵۰۰', times: ['08:00', '20:00'], stock: 18, refillDate: iso(9) },
  { id: 'md-02', memberId: 'm-hassan', drug: 'آتورواستاتین ۲۰', times: ['21:00'], stock: 24, refillDate: iso(14) },
  { id: 'md-03', memberId: 'm-ava', drug: 'قطره ویتامین D', times: ['10:00'], stock: 6, refillDate: iso(2) },
  { id: 'md-04', memberId: 'm-zahra', drug: 'قرص آهن', times: ['09:00'], stock: 30, refillDate: iso(25) },
];
