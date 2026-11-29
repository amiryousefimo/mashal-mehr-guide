/**
 * Runtime configuration. Phone numbers and hours live ONLY here.
 * DEMO values — verify before any public demo.
 */

export const CONFIG = {
  ROUTER_MODE: 'browser' as 'browser' | 'hash',
  BASENAME: '/oil-club',
  SUPPORT_PHONE: '1490',
  SUPPORT_HOURS: 'شنبه تا چهارشنبه ۸ تا ۱۶',
  EMERGENCY: {
    ambulance: '115',
    social: '123',
  },
  APP_NAME: 'مشعل‌مهر',
  APP_TITLE: 'باشگاه مشتریان صنعت نفت ایران',
  SLOGAN: 'همراه همیشگی خانواده بزرگ نفت',
  DEMO_BADGE: 'نسخه نمایشی — داده‌ها ساختگی است',
  DEMO_USERNAME: 'mehdi.mohagheghi',
  DEMO_ACCOUNTS: [
    {
      username: 'mehdi.mohagheghi',
      password: 'MehdiMohaghegh1369',
      name: 'مهدی محققی',
      hint: 'کارمند مناطق نفت‌خیز جنوب — اهواز، اشتراک خانواده',
    },
    {
      username: 'hassan.mohagheghi',
      password: 'HassanMohagheghi1330',
      name: 'حسن محققی',
      hint: 'بازنشسته پالایشگاه آبادان — ۷۰ ساله',
    },
    {
      username: 'manager.kpi',
      password: 'ManagerKpi1404',
      name: 'سمیرا رستگار',
      hint: 'مدیر ستاد باشگاه — داشبورد KPI',
    },
  ],
} as const;
