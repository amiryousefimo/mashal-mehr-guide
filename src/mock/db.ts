/**
 * In-browser database. Seeds are cloned once, then kept in localStorage so a demo
 * mutation (claim, booking, point) survives a refresh. Nothing leaves the device.
 */
import type {
  Appointment,
  Badge,
  Benefit,
  Bill,
  Booking,
  Certificate,
  Claim,
  Course,
  Doctor,
  Event,
  FAQ,
  Group,
  HomeService,
  HousingPlan,
  InsuranceProduct,
  Job,
  Kpi,
  LegalArticle,
  Level,
  Loan,
  LoanProduct,
  Lottery,
  MedRecord,
  MedReminder,
  Member,
  Mentor,
  Mission,
  News,
  Notification,
  Partner,
  Payslip,
  Plan,
  PointsTx,
  Policy,
  Post,
  Prescription,
  Provider,
  Reward,
  ServiceRequest,
  Session,
  Slot,
  Stats,
  TeamScore,
  Ticket,
  Tour,
  User,
  VeteranStory,
  Vital,
  WalletTx,
  WelfareCenter,
} from '../contract/types';
import { BADGES, LEVELS, MISSIONS, POINTS_TXS, REWARDS, TEAMS, TOP_MEMBERS } from './seed/club';
import { COURSES, EVENTS, GROUPS, JOBS, MENTORS, NEWS, POSTS, STORIES } from './seed/community';
import { CERTIFICATES, FAQS, KPIS, LEGAL, PLANS, REQUESTS, STATS, TICKETS } from './seed/content';
import { BENEFITS, BILLS, LOAN_PRODUCTS, LOANS, PARTNERS, PAYSLIPS, WALLET_BALANCE, WALLET_TXS } from './seed/finance';
import { APPOINTMENTS, DOCTORS, MEDS, PRESCRIPTIONS, RECORDS, VITALS, buildSlots } from './seed/health';
import { CLAIMS, INSURANCE_PRODUCTS, POLICIES, PROVIDERS } from './seed/insurance';
import { CREDENTIALS, MEMBERS, NOTIFICATIONS, USERS } from './seed/people';
import { BOOKINGS, CENTERS, HOME_SERVICES, HOUSING_PLANS, LOTTERIES, TOURS } from './seed/welfare';

export const SEED_VERSION = 1;
const DB_KEY = 'mm:db:v1';
const SESSION_KEY = 'mm:session:v1';

export interface Db {
  version: number;
  seq: number;
  users: User[];
  credentials: Record<string, string>;
  members: Member[];
  notifications: Notification[];
  doctors: Doctor[];
  slots: Slot[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  records: MedRecord[];
  vitals: Vital[];
  meds: MedReminder[];
  providers: Provider[];
  policies: Policy[];
  claims: Claim[];
  insuranceProducts: InsuranceProduct[];
  centers: WelfareCenter[];
  bookings: Booking[];
  lotteries: Lottery[];
  tours: Tour[];
  housing: HousingPlan[];
  homeServices: HomeService[];
  payslips: Payslip[];
  benefits: Benefit[];
  loanProducts: LoanProduct[];
  loans: Loan[];
  walletTxs: WalletTx[];
  walletBalance: number;
  bills: Bill[];
  partners: Partner[];
  levels: Level[];
  missions: Mission[];
  badges: Badge[];
  pointsTxs: PointsTx[];
  rewards: Reward[];
  teams: TeamScore[];
  topMembers: { name: string; points: number }[];
  groups: Group[];
  posts: Post[];
  events: Event[];
  stories: VeteranStory[];
  courses: Course[];
  mentors: Mentor[];
  jobs: Job[];
  news: News[];
  plans: Plan[];
  faqs: FAQ[];
  kpis: Kpi[];
  stats: Stats;
  tickets: Ticket[];
  requests: ServiceRequest[];
  certificates: Certificate[];
  legal: LegalArticle[];
  housingRegs: string[];
}

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

function createDb(): Db {
  return {
    version: SEED_VERSION,
    seq: 1000,
    users: clone(USERS),
    credentials: clone(CREDENTIALS),
    members: clone(MEMBERS),
    notifications: clone(NOTIFICATIONS),
    doctors: clone(DOCTORS),
    slots: clone(buildSlots()),
    appointments: clone(APPOINTMENTS),
    prescriptions: clone(PRESCRIPTIONS),
    records: clone(RECORDS),
    vitals: clone(VITALS),
    meds: clone(MEDS),
    providers: clone(PROVIDERS),
    policies: clone(POLICIES),
    claims: clone(CLAIMS),
    insuranceProducts: clone(INSURANCE_PRODUCTS),
    centers: clone(CENTERS),
    bookings: clone(BOOKINGS),
    lotteries: clone(LOTTERIES),
    tours: clone(TOURS),
    housing: clone(HOUSING_PLANS),
    homeServices: clone(HOME_SERVICES),
    payslips: clone(PAYSLIPS),
    benefits: clone(BENEFITS),
    loanProducts: clone(LOAN_PRODUCTS),
    loans: clone(LOANS),
    walletTxs: clone(WALLET_TXS),
    walletBalance: WALLET_BALANCE,
    bills: clone(BILLS),
    partners: clone(PARTNERS),
    levels: clone(LEVELS),
    missions: clone(MISSIONS),
    badges: clone(BADGES),
    pointsTxs: clone(POINTS_TXS),
    rewards: clone(REWARDS),
    teams: clone(TEAMS),
    topMembers: clone(TOP_MEMBERS),
    groups: clone(GROUPS),
    posts: clone(POSTS),
    events: clone(EVENTS),
    stories: clone(STORIES),
    courses: clone(COURSES),
    mentors: clone(MENTORS),
    jobs: clone(JOBS),
    news: clone(NEWS),
    plans: clone(PLANS),
    faqs: clone(FAQS),
    kpis: clone(KPIS),
    stats: clone(STATS),
    tickets: clone(TICKETS),
    requests: clone(REQUESTS),
    certificates: clone(CERTIFICATES),
    legal: clone(LEGAL),
    housingRegs: [],
  };
}

let cache: Db | null = null;

function storage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function getDb(): Db {
  if (cache) return cache;
  const raw = storage()?.getItem(DB_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Db;
      if (parsed.version === SEED_VERSION) {
        cache = parsed;
        return cache;
      }
    } catch {
      /* corrupt overlay — fall through to a fresh seed */
    }
  }
  cache = createDb();
  saveDb();
  return cache;
}

export function saveDb(): void {
  if (!cache) return;
  try {
    storage()?.setItem(DB_KEY, JSON.stringify(cache));
  } catch {
    /* quota exceeded — the in-memory copy still works for this session */
  }
}

/** Apply a change and persist it. Returns whatever the mutator returns. */
export function write<T>(fn: (db: Db) => T): T {
  const db = getDb();
  const out = fn(db);
  saveDb();
  return out;
}

export const nextId = (prefix: string): string => {
  const db = getDb();
  db.seq += 1;
  return `${prefix}-${db.seq}`;
};

export const delay = (ms?: number): Promise<void> =>
  new Promise((resolve) => {
    const wait = ms ?? 180 + Math.floor(Math.random() * 240);
    setTimeout(resolve, wait);
  });

export function fail(message: string): never {
  throw new Error(message);
}

export function readSession(): Session | null {
  const raw = storage()?.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function writeSession(session: Session | null): void {
  if (!session) {
    storage()?.removeItem(SESSION_KEY);
    return;
  }
  storage()?.setItem(SESSION_KEY, JSON.stringify(session));
}

export function resetDb(): void {
  cache = null;
  storage()?.removeItem(DB_KEY);
  writeSession(null);
  getDb();
}
