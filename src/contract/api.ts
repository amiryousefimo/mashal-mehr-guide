/**
 * The one and only data gateway. Features import `api` from here — never fetch directly.
 * Implemented by A2 (src/mock). Every method is async and scoped to `session.actingAs`.
 */
import type {
  Appointment,
  Badge,
  Benefit,
  Bill,
  Booking,
  Certificate,
  Claim,
  ClaimCategory,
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
  PlanId,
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
  VisitMode,
  Vital,
  VitalKind,
  WalletTx,
  WelfareCenter,
  Axis,
  ID,
  ISO,
} from './types';

export interface LoginResult extends Session {}

export interface Api {
  auth: {
    login(username: string, password: string): Promise<Session>;
    logout(): Promise<void>;
    me(): Promise<User | null>;
    actor(): Promise<User | null>;
    session(): Promise<Session | null>;
    switchActing(userId: ID): Promise<Session>;
  };

  user: {
    update(patch: Partial<User>): Promise<User>;
    members(): Promise<Member[]>;
    addMember(
      m: Pick<Member, 'fullName' | 'relation' | 'birthDate' | 'nationalId'>,
    ): Promise<Member>;
    notifications(): Promise<Notification[]>;
    markRead(id: ID): Promise<void>;
    proxies(): Promise<User[]>;
  };

  health: {
    prescriptions(): Promise<Prescription[]>;
    sendToPharmacy(rxId: ID, pharmacyId: ID): Promise<Prescription>;
    records(memberId?: ID): Promise<MedRecord[]>;
    vitals(kind?: VitalKind, memberId?: ID): Promise<Vital[]>;
    addVital(v: Pick<Vital, 'memberId' | 'kind' | 'value'>): Promise<Vital>;
    meds(memberId?: ID): Promise<MedReminder[]>;
    doctors(q?: { specialty?: string; city?: string; video?: boolean }): Promise<Doctor[]>;
    slots(doctorId: ID): Promise<Slot[]>;
    book(d: { slotId: ID; memberId: ID; mode: VisitMode }): Promise<Appointment>;
    appointments(): Promise<Appointment[]>;
    cancel(id: ID): Promise<Appointment>;
  };

  insurance: {
    policies(): Promise<Policy[]>;
    claims(): Promise<Claim[]>;
    claim(id: ID): Promise<Claim>;
    submitClaim(d: {
      policyId: ID;
      memberId: ID;
      category: ClaimCategory;
      title: string;
      amount: number;
      date: ISO;
      providerId?: ID;
      docs: string[];
    }): Promise<Claim>;
    appeal(id: ID, text: string): Promise<Claim>;
    uploadDoc(id: ID, name: string): Promise<Claim>;
    providers(q?: {
      kind?: string;
      city?: string;
      supp?: boolean;
      oil?: boolean;
    }): Promise<Provider[]>;
    products(): Promise<InsuranceProduct[]>;
    estimate(d: {
      category: ClaimCategory;
      amount: number;
      policyId: ID;
    }): Promise<{ covered: number; patient: number; note: string }>;
  };

  welfare: {
    centers(q?: { city?: string; kind?: string }): Promise<WelfareCenter[]>;
    center(id: ID): Promise<WelfareCenter>;
    availability(
      id: ID,
      monthISO: ISO,
    ): Promise<{ date: ISO; left: number }[]>;
    book(d: {
      centerId: ID;
      from: ISO;
      to: ISO;
      guests: number;
    }): Promise<Booking>;
    bookings(): Promise<Booking[]>;
    cancel(id: ID): Promise<Booking>;
    lotteries(): Promise<Lottery[]>;
    joinLottery(id: ID): Promise<Lottery>;
    tours(): Promise<Tour[]>;
    reserveTour(id: ID): Promise<Booking>;
    housing(): Promise<HousingPlan[]>;
    registerHousing(id: ID): Promise<ServiceRequest>;
    homeServices(): Promise<HomeService[]>;
    requestHomeService(d: {
      serviceId: ID;
      date: ISO;
      address: string;
      note?: string;
    }): Promise<ServiceRequest>;
  };

  finance: {
    payslips(): Promise<Payslip[]>;
    benefits(): Promise<Benefit[]>;
    loanProducts(): Promise<LoanProduct[]>;
    loans(): Promise<Loan[]>;
    requestLoan(d: {
      productId: ID;
      amount: number;
      months: number;
    }): Promise<Loan>;
    wallet(): Promise<{ balance: number; txs: WalletTx[] }>;
    topUp(amount: number): Promise<{ balance: number }>;
    bills(): Promise<Bill[]>;
    payBill(id: ID): Promise<Bill>;
    partners(q?: { category?: string }): Promise<Partner[]>;
  };

  services: {
    requests(): Promise<ServiceRequest[]>;
    request(id: ID): Promise<ServiceRequest>;
    createRequest(d: {
      kind: string;
      title: string;
      fields: Record<string, string>;
    }): Promise<ServiceRequest>;
    certificates(): Promise<Certificate[]>;
    issueCertificate(kind: string): Promise<Certificate>;
    legal(): Promise<LegalArticle[]>;
  };

  club: {
    levels(): Promise<Level[]>;
    missions(): Promise<Mission[]>;
    completeMission(id: ID): Promise<Mission>;
    badges(): Promise<Badge[]>;
    ledger(): Promise<PointsTx[]>;
    leaderboard(): Promise<{ teams: TeamScore[]; top: { name: string; points: number }[] }>;
    rewards(): Promise<Reward[]>;
    redeem(id: ID): Promise<{ reward: Reward; points: number }>;
    spinWheel(): Promise<{ prize: string; points: number }>;
    addPoints(axis: Axis, points: number, reason: string): Promise<number>;
    completeOnboarding(giftId: ID): Promise<User>;
  };

  community: {
    groups(): Promise<Group[]>;
    group(id: ID): Promise<{ group: Group; posts: Post[] }>;
    post(groupId: ID, text: string): Promise<Post>;
    like(postId: ID): Promise<Post>;
    events(): Promise<Event[]>;
    joinEvent(id: ID): Promise<Event>;
    stories(): Promise<VeteranStory[]>;
    addStory(d: Pick<VeteranStory, 'title' | 'year' | 'body'>): Promise<VeteranStory>;
    courses(): Promise<Course[]>;
    progressCourse(id: ID, pct: number): Promise<Course>;
    mentors(): Promise<Mentor[]>;
    bookMentor(id: ID): Promise<ServiceRequest>;
    jobs(): Promise<Job[]>;
    news(): Promise<News[]>;
  };

  content: {
    plans(): Promise<Plan[]>;
    faqs(): Promise<FAQ[]>;
    kpis(): Promise<Kpi[]>;
    stats(): Promise<Stats>;
  };

  billing: {
    checkout(
      planId: PlanId,
      period: 'm' | 'y',
    ): Promise<{ ok: boolean; ref: string }>;
  };

  support: {
    createTicket(d: {
      topic: string;
      transcript: string;
      mobile?: string;
      preferredTime?: string;
    }): Promise<Ticket>;
    tickets(): Promise<Ticket[]>;
  };

  dev: {
    reset(): Promise<void>;
  };
}
