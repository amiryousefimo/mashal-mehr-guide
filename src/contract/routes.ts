/** Every route in the app. Never hardcode path strings elsewhere. */
export const R = {
  home: '/',
  login: '/login',
  plans: '/plans',
  checkout: (planId: string) => `/checkout/${planId}`,
  support: '/support',

  app: '/app',
  profile: '/app/profile',
  family: '/app/family',
  notifications: '/app/notifications',
  settings: '/app/settings',

  health: '/app/health',
  healthTab: (tab: string) => `/app/health/${tab}`,
  healthBook: '/app/health/book',
  healthSos: '/app/health/sos',

  insurance: '/app/insurance',
  claims: '/app/insurance/claims',
  claimNew: '/app/insurance/claims/new',
  claim: (id: string) => `/app/insurance/claims/${id}`,
  providers: '/app/insurance/providers',
  calculator: '/app/insurance/calculator',
  dependents: '/app/insurance/dependents',
  shop: '/app/insurance/shop',

  welfare: '/app/welfare',
  center: (id: string) => `/app/welfare/center/${id}`,
  bookings: '/app/welfare/bookings',
  lottery: '/app/welfare/lottery',
  tours: '/app/welfare/tours',
  housing: '/app/welfare/housing',
  homeServices: '/app/welfare/home-services',

  services: '/app/services',
  request: (id: string) => `/app/services/requests/${id}`,
  certificates: '/app/services/certificates',
  legal: '/app/services/legal',

  finance: '/app/finance',
  financeTab: (tab: string) => `/app/finance/${tab}`,
  discounts: '/app/finance/discounts',

  club: '/app/club',
  missions: '/app/club/missions',
  badges: '/app/club/badges',
  leaderboard: '/app/club/leaderboard',
  rewards: '/app/club/rewards',

  community: '/app/community',
  group: (id: string) => `/app/community/groups/${id}`,
  events: '/app/community/events',
  veterans: '/app/community/veterans',

  learning: '/app/learning',
  career: '/app/career',
  news: '/app/news',
  admin: '/app/admin',

  assistant: '/app/assistant',
  adminAssistant: '/app/admin/assistant',
} as const;
