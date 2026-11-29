import { Link } from 'react-router-dom';
import { Ambulance, HeartHandshake, PhoneCall, ShieldAlert } from 'lucide-react';
import { CONFIG } from '../../contract/config';
import { R } from '../../contract/routes';
import { Card, PageHeader } from '../../design/ui';
import { Page } from '../../design/layout/Page';

const LINES = [
  {
    key: 'ambulance',
    title: 'اورژانس',
    number: CONFIG.EMERGENCY.ambulance,
    desc: 'برای شرایط تهدیدکننده حیات؛ درد قفسه سینه، تنگی نفس، بی‌هوشی.',
    icon: Ambulance,
  },
  {
    key: 'social',
    title: 'اورژانس اجتماعی',
    number: CONFIG.EMERGENCY.social,
    desc: 'برای حمایت فوری روانی و اجتماعی، خشونت خانگی و بحران خانواده.',
    icon: HeartHandshake,
  },
  {
    key: 'support',
    title: 'پشتیبانی باشگاه',
    number: CONFIG.SUPPORT_PHONE,
    desc: `هماهنگی خدمات، بیمه و رفاه — ${CONFIG.SUPPORT_HOURS}`,
    icon: PhoneCall,
  },
];

export function HealthSos() {
  return (
    <Page className="max-w-3xl">
      <PageHeader
        title="کمک اضطراری"
        desc="در وضعیت بحرانی ابتدا با اورژانس تماس بگیرید؛ این صفحه جایگزین خدمات درمانی نیست."
      />

      <div className="space-y-3">
        {LINES.map((l) => (
          <Card key={l.key} className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-err/10 text-err">
              <l.icon className="size-6" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold">{l.title}</p>
              <p className="text-xs text-muted">{l.desc}</p>
            </div>
            <a
              href={`tel:${l.number}`}
              className="grid min-h-[48px] min-w-[110px] place-items-center rounded-xl bg-oil-yellow text-lg font-black text-oil-black"
              dir="ltr"
            >
              {l.number}
            </a>
          </Card>
        ))}
      </div>

      <Card className="mt-4 space-y-2">
        <p className="flex items-center gap-2 font-bold">
          <ShieldAlert className="size-4 text-warn" /> پیش از تماس آماده کنید
        </p>
        <ul className="list-inside list-disc space-y-1 text-sm text-muted">
          <li>نام کامل و سن فرد و آدرس دقیق محل حادثه</li>
          <li>شرح کوتاه مشکل و زمان شروع آن</li>
          <li>داروهای مصرفی و حساسیت‌های دارویی</li>
          <li>شماره تماس همراه برای پیگیری</li>
        </ul>
      </Card>

      <p className="mt-4 text-center text-xs text-muted">
        برای موارد غیرفوری می‌توانید از{' '}
        <Link to={R.health} className="font-bold text-oil-amber">
          خدمات سلامت
        </Link>{' '}
        یا{' '}
        <Link to={R.assistant} className="font-bold text-oil-amber">
          دستیار مهریار
        </Link>{' '}
        کمک بگیرید.
      </p>
    </Page>
  );
}
