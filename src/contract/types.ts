/**
 * Domain types — single source of truth for every feature.
 * Owned by the Orchestrator; feature agents must not edit this file.
 */

export type ID = string;
export type ISO = string;
export type Role = 'employee' | 'retiree' | 'survivor';
export type PlanId = 'free' | 'plus' | 'family';
export type Axis = 'health' | 'social' | 'knowledge' | 'admin' | 'loyalty';

export interface User {
  id: ID;
  username: string;
  passwordHash: string;
  fullName: string;
  gender: 'm' | 'f';
  nationalId: string;
  personnelNo: string;
  role: Role;
  company: string;
  region: string;
  city: string;
  birthDate: ISO;
  hireDate: ISO;
  retireDate?: ISO;
  mobile: string;
  avatar: string;
  plan: PlanId;
  points: number;
  axisPoints: Record<Axis, number>;
  streak: number;
  freezeDays: number;
  proxyOf: ID[];
  onboarded: boolean;
}

export interface Session {
  userId: ID;
  actingAs: ID;
  token: string;
}

export interface Member {
  id: ID;
  userId: ID;
  fullName: string;
  relation: 'self' | 'spouse' | 'child' | 'parent';
  birthDate: ISO;
  nationalId: string;
  insured: boolean;
  coverageEnd?: ISO;
  missingDocs: { title: string; deadline: ISO }[];
}

export type NotificationKind = 'health' | 'insurance' | 'welfare' | 'finance' | 'club' | 'system';

export interface Notification {
  id: ID;
  userId: ID;
  date: ISO;
  title: string;
  body: string;
  kind: NotificationKind;
  read: boolean;
  link?: string;
}

export interface Doctor {
  id: ID;
  name: string;
  specialty: string;
  city: string;
  providerId: ID;
  rating: number;
  videoVisit: boolean;
  fee: number;
}

export interface Slot {
  id: ID;
  doctorId: ID;
  start: ISO;
  free: boolean;
}

export type VisitMode = 'inperson' | 'video' | 'phone';

export interface Appointment {
  id: ID;
  userId: ID;
  memberId: ID;
  doctorId: ID;
  start: ISO;
  mode: VisitMode;
  status: 'booked' | 'done' | 'cancelled';
}

export interface PrescriptionItem {
  drug: string;
  dose: string;
  qty: number;
  covered: boolean;
  patientShare: number;
}

export interface Prescription {
  id: ID;
  userId: ID;
  memberId: ID;
  code: string;
  doctorName: string;
  date: ISO;
  items: PrescriptionItem[];
  status: 'active' | 'dispensed' | 'expired';
  pharmacyId?: ID;
}

export interface MedRecordValue {
  name: string;
  value: number;
  unit: string;
  min: number;
  max: number;
}

export interface MedRecord {
  id: ID;
  memberId: ID;
  kind: 'lab' | 'imaging' | 'visit' | 'vaccine';
  title: string;
  date: ISO;
  summary: string;
  values?: MedRecordValue[];
}

export type VitalKind = 'bp_sys' | 'bp_dia' | 'glucose' | 'weight' | 'steps' | 'hr';

export interface Vital {
  id: ID;
  memberId: ID;
  kind: VitalKind;
  value: number;
  date: ISO;
}

export interface MedReminder {
  id: ID;
  memberId: ID;
  drug: string;
  times: string[];
  stock: number;
  refillDate: ISO;
}

export interface Policy {
  id: ID;
  userId: ID;
  kind: 'basic' | 'supplementary' | 'life' | 'accident' | 'travel' | 'car' | 'home' | 'ltc';
  insurer: string;
  number: string;
  start: ISO;
  end: ISO;
  ceiling: number;
  used: number;
  premiumMonthly: number;
  memberIds: ID[];
  status: 'active' | 'expiring' | 'expired';
}

export type ClaimStatus =
  | 'submitted'
  | 'reviewing'
  | 'needs_docs'
  | 'approved'
  | 'paid'
  | 'rejected'
  | 'appealed';

export type ClaimCategory = 'hospital' | 'outpatient' | 'dental' | 'optic' | 'drug' | 'lab' | 'physio';

export interface ClaimStep {
  status: ClaimStatus;
  date: ISO;
  note: string;
}

export interface Claim {
  id: ID;
  userId: ID;
  policyId: ID;
  memberId: ID;
  title: string;
  category: ClaimCategory;
  requested: number;
  approved?: number;
  status: ClaimStatus;
  steps: ClaimStep[];
  docs: string[];
  rejectReason?: string;
  providerId?: ID;
  tracking: string;
}

export interface Provider {
  id: ID;
  name: string;
  kind: 'hospital' | 'clinic' | 'pharmacy' | 'lab' | 'imaging' | 'dentist' | 'physio';
  city: string;
  lat: number;
  lng: number;
  specialties: string[];
  rating: number;
  reviews: number;
  acceptsSupplementary: boolean;
  oilOwned: boolean;
  phone: string;
  address: string;
}

export interface InsuranceProduct {
  id: ID;
  kind: string;
  title: string;
  insurer: string;
  priceMonthly: number;
  coverage: string[];
  groupDiscountPct: number;
}

export interface WelfareCenter {
  id: ID;
  name: string;
  city: string;
  kind: 'hotel' | 'guesthouse' | 'camp' | 'villa' | 'sports' | 'hall';
  capacity: number;
  price: number;
  subsidized: number;
  images: string[];
  amenities: string[];
  rating: number;
  lotteryOnly: boolean;
  lat: number;
  lng: number;
  desc: string;
}

export interface Booking {
  id: ID;
  userId: ID;
  centerId: ID;
  from: ISO;
  to: ISO;
  guests: number;
  status: 'pending' | 'confirmed' | 'waitlist' | 'cancelled';
  price: number;
  code: string;
}

export interface Lottery {
  id: ID;
  centerId: ID;
  period: string;
  quota: number;
  applicants: number;
  drawDate: ISO;
  status: 'open' | 'drawn';
  winnersMasked?: string[];
  joined: boolean;
}

export interface Tour {
  id: ID;
  title: string;
  kind: 'pilgrimage' | 'leisure' | 'nature';
  dest: string;
  start: ISO;
  nights: number;
  price: number;
  seats: number;
  left: number;
  image: string;
}

export interface HousingPlan {
  id: ID;
  title: string;
  city: string;
  kind: string;
  units: number;
  status: string;
  desc: string;
}

export interface HomeService {
  id: ID;
  title: string;
  icon: string;
  priceFrom: number;
  rating: number;
}

export interface Payslip {
  id: ID;
  userId: ID;
  month: ISO;
  items: { title: string; amount: number }[];
  deductions: { title: string; amount: number }[];
  gross: number;
  net: number;
}

export interface Benefit {
  id: ID;
  userId: ID;
  title: string;
  amount: number;
  due: ISO;
  status: 'paid' | 'pending' | 'overdue';
}

export interface LoanProduct {
  id: ID;
  title: string;
  max: number;
  rate: number;
  months: number;
  conditions: string[];
}

export interface Loan {
  id: ID;
  userId: ID;
  productId: ID;
  amount: number;
  months: number;
  paidMonths: number;
  installment: number;
  status: 'active' | 'requested' | 'closed';
}

export interface WalletTx {
  id: ID;
  userId: ID;
  date: ISO;
  title: string;
  amount: number;
  kind: 'in' | 'out' | 'cashback';
}

export interface Bill {
  id: ID;
  userId: ID;
  kind: 'electric' | 'water' | 'gas' | 'phone';
  amount: number;
  due: ISO;
  paid: boolean;
}

export interface ServiceRequestStep {
  title: string;
  date: ISO;
  done: boolean;
}

export interface ServiceRequest {
  id: ID;
  userId: ID;
  kind: string;
  title: string;
  tracking: string;
  status: 'open' | 'in_progress' | 'done' | 'rejected';
  createdAt: ISO;
  steps: ServiceRequestStep[];
}

export interface Certificate {
  id: ID;
  userId: ID;
  kind: string;
  title: string;
  issuedAt: ISO;
  verifyCode: string;
}

export interface LegalArticle {
  id: ID;
  title: string;
  category: string;
  body: string;
  faq: { q: string; a: string }[];
}

export interface Partner {
  id: ID;
  brand: string;
  category:
    | 'grocery'
    | 'pharmacy'
    | 'clothing'
    | 'fuel'
    | 'travel'
    | 'electronics'
    | 'restaurant'
    | 'education';
  discountPct: number;
  cashbackPct: number;
  city: string;
  code: string;
  minLevel: 1 | 2 | 3 | 4;
  logo: string;
}

export interface PointsTx {
  id: ID;
  userId: ID;
  date: ISO;
  axis: Axis;
  points: number;
  reason: string;
}

export interface Mission {
  id: ID;
  title: string;
  axis: Axis;
  kind: 'daily' | 'weekly' | 'onboarding';
  target: number;
  progress: number;
  reward: number;
  deadline: ISO;
  done: boolean;
  link?: string;
}

export interface Badge {
  id: ID;
  title: string;
  icon: string;
  desc: string;
  earnedAt?: ISO;
}

export interface Level {
  id: 1 | 2 | 3 | 4;
  title: string;
  min: number;
  perks: string[];
}

export interface TeamScore {
  region: string;
  points: number;
  members: number;
}

export interface Reward {
  id: ID;
  title: string;
  cost: number;
  stock: number;
  category: 'experience' | 'health' | 'travel' | 'shopping' | 'charity';
  image: string;
}

export interface Group {
  id: ID;
  title: string;
  city: string;
  category: string;
  members: number;
  cover: string;
}

export interface Post {
  id: ID;
  groupId: ID;
  author: string;
  date: ISO;
  text: string;
  likes: number;
}

export interface Event {
  id: ID;
  title: string;
  date: ISO;
  city: string;
  place: string;
  capacity: number;
  registered: number;
  joined: boolean;
  cover: string;
}

export interface VeteranStory {
  id: ID;
  author: string;
  title: string;
  year: number;
  body: string;
  image: string;
}

export interface Lesson {
  title: string;
  text: string;
}

export interface Course {
  id: ID;
  title: string;
  category: 'digital' | 'health' | 'finance' | 'hobby' | 'kids' | 'career';
  lessons: Lesson[];
  minutes: number;
  progress: number;
  cover: string;
}

export interface Mentor {
  id: ID;
  name: string;
  expertise: string[];
  yearsInOil: number;
  rating: number;
  hourly: number;
}

export interface Job {
  id: ID;
  title: string;
  company: string;
  city: string;
  kind: string;
}

export interface News {
  id: ID;
  title: string;
  date: ISO;
  category: string;
  summary: string;
  body: string;
  verified: boolean;
  rumorCheck?: 'true' | 'false' | 'partly';
}

export interface Plan {
  id: PlanId;
  title: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  highlight: boolean;
}

export interface FAQ {
  id: string;
  q: string;
  a: string;
  category: string;
  keywords: string[];
}

export interface Kpi {
  key: string;
  title: string;
  value: number;
  unit: string;
  delta: number;
  series: number[];
}

export interface Ticket {
  id: ID;
  userId?: ID;
  topic: string;
  transcript: string;
  mobile?: string;
  preferredTime?: string;
  tracking: string;
  status: 'open' | 'in_progress' | 'closed';
  createdAt: ISO;
}

export interface Stats {
  members: number;
  providers: number;
  centers: number;
  partners: number;
}
