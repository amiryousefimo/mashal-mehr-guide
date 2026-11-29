import dayjs from 'dayjs';
import jalaliday from 'jalaliday';

dayjs.extend(jalaliday);
dayjs.locale('fa');

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Convert every latin digit in a string to its Persian counterpart. */
export function faDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** Group thousands with the Persian thousands separator. */
export function fmtMoney(toman: number): string {
  const grouped = Math.round(toman)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
  return `${faDigits(grouped)} تومان`;
}

export function fmtNumber(n: number): string {
  return faDigits(n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '٬'));
}

/** Jalali date. short = ۱۲ آبان، long = ۱۲ آبان ۱۴۰۴ */
export function fmtDate(iso: string, style: 'short' | 'long' = 'short'): string {
  const d = dayjs(iso).calendar('jalali');
  const month = d.format('MMMM');
  const day = faDigits(d.format('D'));
  return style === 'short' ? `${day} ${month}` : `${day} ${month} ${faDigits(d.format('YYYY'))}`;
}

export function fmtTime(iso: string): string {
  return faDigits(dayjs(iso).format('HH:mm'));
}

export function relTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.round(diff / 60000);
  if (min < 1) return 'همین حالا';
  if (min < 60) return `${faDigits(min)} دقیقه پیش`;
  const hours = Math.round(min / 60);
  if (hours < 24) return `${faDigits(hours)} ساعت پیش`;
  const days = Math.round(hours / 24);
  if (days < 31) return `${faDigits(days)} روز پیش`;
  return fmtDate(iso, 'long');
}
