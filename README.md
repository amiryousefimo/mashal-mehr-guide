# مشعل‌مهر — باشگاه مشتریان صنعت نفت ایران (نسخه نمایشی)

اپ مستقل، فقط فرانت‌اند: React 18 + TypeScript + Vite + Tailwind، داده ماک + `localStorage`.
همه داده‌ها ساختگی است. مسیر انتشار: `/oil-club/`.

## اجرا

```bash
npm install
npm run dev        # http://localhost:5173/oil-club/
npm run build      # dist/  (base = /oil-club/)
npm run preview    # http://localhost:4173/oil-club/
npm run typecheck
npm run test
```

> در PowerShell ویندوز اگر `npm` بلاک شد، از `npm.cmd` استفاده کنید (ExecutionPolicy).

## حساب نمایشی

| کاربر | نام کاربری | رمز |
|---|---|---|
| مهدی محققی (شاغل، دارای نیابت) | `mehdi.mohagheghi` | `MehdiMohaghegh1369` |
| حسن محققی (بازنشسته، پدر) | `hassan.mohagheghi` | `MehdiMohaghegh1369` |

بازنشانی داده: تنظیمات → «بازنشانی داده نمایشی» (کلیدهای `mm:*` در `localStorage`).

## ساختار

- `src/contract/` — قرارداد مشترک: `types.ts`، `api.ts`، `routes.ts`، `nav.ts`، `config.ts` (فقط Orchestrator).
- `src/design/` — سیستم طراحی، کامپوننت‌های UI، Shellها.
- `src/mock/` — داده و Mock API.
- `src/features/<domain>/` — هر ماژول فقط پوشه خودش را تغییر می‌دهد و `routes` + `Widget` صادر می‌کند.
- `docs/oil-club/` — پلن، قرارداد و کارت‌های اجرایی (`docs` در ریشه پروژه).

## English (short)

Frontend-only demo for an oil-industry customer club. React 18 + Vite + Tailwind, Persian RTL UI,
mock JSON + `localStorage`, base path `/oil-club/`. No backend, no Docker.


## راهنما
مستند راهنمای زیبا: `docs/index.html`

