import { R } from './routes';
import type { Axis } from './types';

export interface NavItem {
  key: string;
  title: string;
  to: string;
  icon: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

/** Desktop sidebar: every destination, grouped. */
export const NAV_GROUPS: NavGroup[] = [
  {
    title: 'خانه',
    items: [
      { key: 'dashboard', title: 'داشبورد', to: R.app, icon: 'layout-dashboard' },
      { key: 'profile', title: 'پروفایل من', to: R.profile, icon: 'user' },
      { key: 'family', title: 'خانواده و نیابت', to: R.family, icon: 'users' },
    ],
  },
  {
    title: 'خدمات',
    items: [
      { key: 'health', title: 'سلامت', to: R.health, icon: 'heart-pulse' },
      { key: 'insurance', title: 'بیمه', to: R.insurance, icon: 'shield-check' },
      { key: 'welfare', title: 'رفاه و سفر', to: R.welfare, icon: 'palmtree' },
      { key: 'finance', title: 'مالی', to: R.finance, icon: 'wallet' },
      { key: 'services', title: 'خدمات اداری', to: R.services, icon: 'file-text' },
      { key: 'discounts', title: 'تخفیف و کش‌بک', to: R.discounts, icon: 'percent' },
    ],
  },
  {
    title: 'باشگاه',
    items: [
      { key: 'club', title: 'باشگاه و امتیاز', to: R.club, icon: 'flame' },
      { key: 'missions', title: 'ماموریت‌ها', to: R.missions, icon: 'target' },
      { key: 'rewards', title: 'کاتالوگ پاداش', to: R.rewards, icon: 'gift' },
      { key: 'leaderboard', title: 'لیگ مناطق', to: R.leaderboard, icon: 'trophy' },
    ],
  },
  {
    title: 'جامعه',
    items: [
      { key: 'community', title: 'همراهان', to: R.community, icon: 'message-circle' },
      { key: 'learning', title: 'آموزش', to: R.learning, icon: 'graduation-cap' },
      { key: 'career', title: 'اشتغال و منتورینگ', to: R.career, icon: 'briefcase' },
      { key: 'news', title: 'اخبار و راستی‌آزمایی', to: R.news, icon: 'newspaper' },
      { key: 'assistant', title: 'دستیار مهریار', to: R.assistant, icon: 'bot' },
    ],
  },
];

/** Mobile bottom navigation: exactly five destinations. */
export const BOTTOM_NAV: NavItem[] = [
  { key: 'dashboard', title: 'خانه', to: R.app, icon: 'home' },
  { key: 'health', title: 'سلامت', to: R.health, icon: 'heart-pulse' },
  { key: 'insurance', title: 'بیمه', to: R.insurance, icon: 'shield-check' },
  { key: 'welfare', title: 'رفاه', to: R.welfare, icon: 'palmtree' },
  { key: 'club', title: 'باشگاه', to: R.club, icon: 'flame' },
];

export const AXIS_LABELS: Record<Axis, string> = {
  health: 'سلامت',
  social: 'مشارکت',
  knowledge: 'دانش',
  admin: 'اداری',
  loyalty: 'وفاداری',
};
