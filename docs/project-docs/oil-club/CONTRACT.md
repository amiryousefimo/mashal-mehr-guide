PROJECT: Mashal Mehr (مشعل‌مهر) — "باشگاه مشتریان صنعت نفت ایران". Demo, frontend-only.
DEMO USER: username `mehdi.mohagheghi` | password `MehdiMohaghegh1369` | fullName "مهدی محققی".
All data fictional. Footer badge: "نسخه نمایشی — داده‌ها ساختگی است".

STACK (installed by Orchestrator; agents DO NOT add deps):
react@18 react-dom react-router-dom@6 typescript vite @vitejs/plugin-react tailwindcss@3 postcss autoprefixer
@tanstack/react-query zustand framer-motion lucide-react recharts leaflet react-leaflet@4
react-hook-form zod @hookform/resolvers clsx tailwind-merge dayjs jalaliday bcryptjs @fontsource/vazirmatn sonner
@radix-ui/react-dialog @radix-ui/react-tabs @radix-ui/react-dropdown-menu @radix-ui/react-tooltip @radix-ui/react-switch
@radix-ui/react-progress @radix-ui/react-accordion | dev: vitest @playwright/test @types/leaflet @types/bcryptjs
SCRIPTS: dev build preview typecheck(tsc --noEmit) test gen:mock(node src/mock/gen/index.mjs)

CONFIG (src/contract/config.ts): ROUTER_MODE:'browser'|'hash' (default 'browser', basename '/oil-club');
SUPPORT_PHONE='1490' (DEMO placeholder) ; SUPPORT_HOURS='شنبه تا چهارشنبه ۸ تا ۱۶' ; EMERGENCY={ambulance:'115', social:'123'} (verify before demo).
Never hardcode phone numbers elsewhere; import from config.
ASSETS: self-hosted only (fonts via @fontsource, lucide icons, local SVG images, bundled leaflet marker icons). No CDN/hotlinks.
OSM tiles are the only external resource; MapView must degrade gracefully (list + note) if tiles fail.

STRUCTURE (folder = owner; never edit outside your folder)
oil-club/src/contract/  types.ts api.ts routes.ts nav.ts config.ts   → Orchestrator (read-only)
oil-club/src/app/       main.tsx router.tsx providers.tsx           → Orchestrator / INTEGRATION
oil-club/src/design/    tokens.css theme.ts ui/* layout/* lib/* a11y.ts → A1
oil-club/src/mock/      data/*.json gen/* api/*                     → A2
oil-club/src/features/auth/       login, guard, dashboard, profile, family, notifications, settings → A3
oil-club/src/features/health/     → A4
oil-club/src/features/insurance/  → A5
oil-club/src/features/welfare/    booking, lottery, tours, housing, home-services → A6
oil-club/src/features/services/   requests, certificates, legal, finance, discounts → A7
oil-club/src/features/club/       points, levels, missions, badges, leaderboard, rewards, onboarding, wheel → A8
oil-club/src/features/community/  groups, events, veterans, learning, career, news → A9
oil-club/src/features/landing/    landing, plans, checkout, support, admin KPI (+ host integration) → A10
oil-club/src/features/assistant/  chatbot "مهریار": engine, kb, launcher, panel, admin KB page → A11
oil-club/public/oil-club/  logos (A1), img (A2)
docs/oil-club/handoff/<id>.md  → each agent, ≤10 lines

SCAFFOLD STUBS: each feature has index.ts exporting `routes: RouteObject[]` and `Widget: React.FC` (dashboard card).
assistant/index.ts additionally exports `AssistantLauncher: React.FC` and `AssistantPanel: React.FC<{inline?:boolean}>`.
INTEGRATION mounts <AssistantLauncher/> once at root (both shells). Others may import ONLY these exports from assistant.
router.tsx: public '/', '/login', '/plans', '/checkout/:planId', '/support' in <PublicShell/>; protected '/app/*' in <AppShell/>.

ROUTES (contract/routes.ts const R)
/  /login  /plans  /checkout/:planId  /support
/app  /app/profile  /app/family  /app/notifications  /app/settings
/app/health (tabs prescriptions|appointments|records|vitals|meds|telemed)  /app/health/book  /app/health/sos
/app/insurance  /app/insurance/claims  /app/insurance/claims/new  /app/insurance/claims/:id  /app/insurance/providers
/app/insurance/calculator  /app/insurance/dependents  /app/insurance/shop
/app/welfare  /app/welfare/center/:id  /app/welfare/bookings  /app/welfare/lottery  /app/welfare/tours  /app/welfare/housing  /app/welfare/home-services
/app/services  /app/services/requests/:id  /app/services/certificates  /app/services/legal
/app/finance (tabs payslips|benefits|loans|wallet|bills)  /app/finance/discounts
/app/club  /app/club/missions  /app/club/badges  /app/club/leaderboard  /app/club/rewards
/app/community  /app/community/groups/:id  /app/community/events  /app/community/veterans
/app/learning  /app/career  /app/news  /app/admin
/app/assistant  /app/admin/assistant
NAV (contract/nav.ts): mobile bottom-nav = خانه، سلامت، بیمه، رفاه، باشگاه ; desktop sidebar = all, grouped.

DESIGN TOKENS
oil-yellow #FFC72C | oil-yellow-deep #F2A900 | oil-amber #E08E00 | oil-cream #FFF8E1 | oil-black #111111
ink #2B2B2B | muted #6B6B6B | card #FFFFFF | ok #1E9E5A | warn #F59E0B | err #D93025 | info #0B5CAD
Background: yellow gradient (oil-yellow → oil-yellow-deep) + subtle pipeline/flame SVG pattern; content on white rounded-2xl cards.
Font Vazirmatn, base 16px, dir=rtl, Persian digits. a11y: fontScale 100/115/130, highContrast, reduceMotion.

UI KIT (src/design/ui/index.ts — use only these):
Button Card StatCard Badge Chip Tabs Dialog Drawer Accordion Input Select Switch Progress RingProgress Avatar EmptyState
Skeleton PageHeader SectionTitle Timeline Stepper DataList MapView ChartLine ChartBar ChartDonut ReadAloud ConfirmDialog
toast (sonner) | layout: AppShell PublicShell | lib: fmtDate(iso,'short'|'long') fmtMoney(toman) faDigits() cn() relTime()

DATA RULES: ISO dates (UTC, 2025–2027), shown Jalali (~1405). Money = integer Toman.
Mutations persist in localStorage 'mm:db:v1'; session in 'mm:session'. api.dev.reset() restores seed.
Other keys: 'mm:a11y' (A1), 'mm:chat:v1' + 'mm:kb:override' + 'mm:chat:unanswered' (A11). Reset demo data clears all 'mm:*'.

TYPES (src/contract/types.ts)
type ID=string; type ISO=string; type Role='employee'|'retiree'|'survivor'; type PlanId='free'|'plus'|'family';
type Axis='health'|'social'|'knowledge'|'admin'|'loyalty';
User{id;username;passwordHash;fullName;gender:'m'|'f';nationalId;personnelNo;role:Role;company;region;city;birthDate:ISO;hireDate:ISO;
  retireDate?:ISO;mobile;avatar;plan:PlanId;points:number;axisPoints:Record<Axis,number>;streak:number;freezeDays:number;proxyOf:ID[];onboarded:boolean}
Session{userId:ID;actingAs:ID;token:string}
Member{id;userId;fullName;relation:'self'|'spouse'|'child'|'parent';birthDate:ISO;nationalId;insured:boolean;coverageEnd?:ISO;missingDocs:{title;deadline:ISO}[]}
Notification{id;userId;date:ISO;title;body;kind:'health'|'insurance'|'welfare'|'finance'|'club'|'system';read:boolean;link?:string}
Doctor{id;name;specialty;city;providerId;rating:number;videoVisit:boolean;fee:number}
Slot{id;doctorId;start:ISO;free:boolean}
Appointment{id;userId;memberId;doctorId;start:ISO;mode:'inperson'|'video'|'phone';status:'booked'|'done'|'cancelled'}
Prescription{id;userId;memberId;code;doctorName;date:ISO;items:{drug;dose;qty:number;covered:boolean;patientShare:number}[];status:'active'|'dispensed'|'expired';pharmacyId?:ID}
MedRecord{id;memberId;kind:'lab'|'imaging'|'visit'|'vaccine';title;date:ISO;summary;values?:{name;value:number;unit;min:number;max:number}[]}
Vital{id;memberId;kind:'bp_sys'|'bp_dia'|'glucose'|'weight'|'steps'|'hr';value:number;date:ISO}
MedReminder{id;memberId;drug;times:string[];stock:number;refillDate:ISO}
Policy{id;userId;kind:'basic'|'supplementary'|'life'|'accident'|'travel'|'car'|'home'|'ltc';insurer;number;start:ISO;end:ISO;ceiling:number;used:number;
  premiumMonthly:number;memberIds:ID[];status:'active'|'expiring'|'expired'}
type ClaimStatus='submitted'|'reviewing'|'needs_docs'|'approved'|'paid'|'rejected'|'appealed'
Claim{id;userId;policyId;memberId;title;category:'hospital'|'outpatient'|'dental'|'optic'|'drug'|'lab'|'physio';requested:number;approved?:number;
  status:ClaimStatus;steps:{status:ClaimStatus;date:ISO;note:string}[];docs:string[];rejectReason?:string;providerId?:ID;tracking:string}
Provider{id;name;kind:'hospital'|'clinic'|'pharmacy'|'lab'|'imaging'|'dentist'|'physio';city;lat:number;lng:number;specialties:string[];
  rating:number;reviews:number;acceptsSupplementary:boolean;oilOwned:boolean;phone;address}
InsuranceProduct{id;kind;title;insurer;priceMonthly:number;coverage:string[];groupDiscountPct:number}
WelfareCenter{id;name;city;kind:'hotel'|'guesthouse'|'camp'|'villa'|'sports'|'hall';capacity:number;price:number;subsidized:number;images:string[];
  amenities:string[];rating:number;lotteryOnly:boolean;lat:number;lng:number;desc}
Booking{id;userId;centerId;from:ISO;to:ISO;guests:number;status:'pending'|'confirmed'|'waitlist'|'cancelled';price:number;code}
Lottery{id;centerId;period;quota:number;applicants:number;drawDate:ISO;status:'open'|'drawn';winnersMasked?:string[];joined:boolean}
Tour{id;title;kind:'pilgrimage'|'leisure'|'nature';dest;start:ISO;nights:number;price:number;seats:number;left:number;image}
HousingPlan{id;title;city;kind;units:number;status;desc}  HomeService{id;title;icon;priceFrom:number;rating:number}
Payslip{id;userId;month:ISO;items:{title;amount:number}[];deductions:{title;amount:number}[];gross:number;net:number}
Benefit{id;userId;title;amount:number;due:ISO;status:'paid'|'pending'|'overdue'}
LoanProduct{id;title;max:number;rate:number;months:number;conditions:string[]}
Loan{id;userId;productId;amount:number;months:number;paidMonths:number;installment:number;status:'active'|'requested'|'closed'}
WalletTx{id;userId;date:ISO;title;amount:number;kind:'in'|'out'|'cashback'}  Bill{id;userId;kind:'electric'|'water'|'gas'|'phone';amount:number;due:ISO;paid:boolean}
ServiceRequest{id;userId;kind;title;tracking;status:'open'|'in_progress'|'done'|'rejected';createdAt:ISO;steps:{title;date:ISO;done:boolean}[]}
Certificate{id;userId;kind;title;issuedAt:ISO;verifyCode}  LegalArticle{id;title;category;body;faq:{q;a}[]}
Partner{id;brand;category:'grocery'|'pharmacy'|'clothing'|'fuel'|'travel'|'electronics'|'restaurant'|'education';discountPct:number;cashbackPct:number;city;code;minLevel:1|2|3|4;logo}
PointsTx{id;userId;date:ISO;axis:Axis;points:number;reason}
Mission{id;title;axis:Axis;kind:'daily'|'weekly'|'onboarding';target:number;progress:number;reward:number;deadline:ISO;done:boolean;link?:string}
Badge{id;title;icon;desc;earnedAt?:ISO}  Level{id:1|2|3|4;title;min:number;perks:string[]}
TeamScore{region;points:number;members:number}  Reward{id;title;cost:number;stock:number;category:'experience'|'health'|'travel'|'shopping'|'charity';image}
Group{id;title;city;category;members:number;cover}  Post{id;groupId;author;date:ISO;text;likes:number}
Event{id;title;date:ISO;city;place;capacity:number;registered:number;joined:boolean;cover}  VeteranStory{id;author;title;year:number;body;image}
Course{id;title;category:'digital'|'health'|'finance'|'hobby'|'kids'|'career';lessons:{title;text}[];minutes:number;progress:number;cover}
Mentor{id;name;expertise:string[];yearsInOil:number;rating:number;hourly:number}  Job{id;title;company;city;kind}
News{id;title;date:ISO;category;summary;body;verified:boolean;rumorCheck?:'true'|'false'|'partly'}
Plan{id:PlanId;title;priceMonthly:number;priceYearly:number;features:string[];highlight:boolean}
FAQ{id;q;a;category;keywords:string[]}  Kpi{key;title;value:number;unit;delta:number;series:number[]}
Ticket{id;userId?:ID;topic;transcript:string;mobile?:string;preferredTime?:string;tracking;status:'open'|'in_progress'|'closed';createdAt:ISO}

API (src/contract/api.ts): `export const api: Api` (A2 implements). All async; data scoped to session.actingAs.
auth:{login(u,p):Session; logout(); me():User|null; actor():User|null; session():Session|null; switchActing(userId):Session}
user:{update(p):User; members(); addMember(m):Member; notifications(); markRead(id); proxies():User[]}
health:{prescriptions(); sendToPharmacy(rxId,pharmacyId); records(); vitals(kind?); addVital(v); meds(); doctors(q?:{specialty?;city?;video?});
  slots(doctorId); book(d:{slotId;memberId;mode}):Appointment; appointments(); cancel(id)}
insurance:{policies(); claims(); claim(id); submitClaim(d):Claim; appeal(id,text); uploadDoc(id,name); providers(q?:{kind?;city?;supp?;oil?});
  products(); estimate(d:{category;amount;policyId}):{covered:number;patient:number;note:string}}
welfare:{centers(q?:{city?;kind?}); center(id); availability(id,monthISO):{date:ISO;left:number}[]; book(d):Booking; bookings(); cancel(id);
  lotteries(); joinLottery(id); tours(); reserveTour(id); housing(); registerHousing(id); homeServices(); requestHomeService(d)}
finance:{payslips(); benefits(); loanProducts(); loans(); requestLoan(d):Loan; wallet():{balance:number;txs:WalletTx[]}; topUp(n); bills(); payBill(id); partners(q?)}
services:{requests(); request(id); createRequest(d:{kind;title;fields}):ServiceRequest; certificates(); issueCertificate(kind):Certificate; legal()}
club:{levels(); missions(); completeMission(id); badges(); ledger(); leaderboard():{teams:TeamScore[];top:{name;points:number}[]};
  rewards(); redeem(id); spinWheel():{prize:string;points:number}; addPoints(axis,points,reason); completeOnboarding(giftId)}
community:{groups(); group(id):{group:Group;posts:Post[]}; post(groupId,text); like(postId); events(); joinEvent(id); stories(); addStory(d);
  courses(); progressCourse(id,pct); mentors(); bookMentor(id); jobs(); news()}
content:{plans(); faqs(); kpis(); stats():{members:number;providers:number;centers:number;partners:number}}
billing:{checkout(planId,period:'m'|'y'):{ok:boolean;ref:string}}
support:{createTicket(d:{topic;transcript;mobile?;preferredTime?}):Ticket; tickets()}   (works for guests too)
dev:{reset()}
React Query keys: [domain, method, ...args]. Invalidate the domain after mutations. Hooks live in each feature's hooks.ts.

DEFINITION OF DONE (every card)
- Persian RTL, mobile-first (360px) + desktop (1440px); beautiful: icons, micro-animations (framer-motion), skeletons, empty states, toasts.
- Use only UI kit + api + types. No new deps. No `any`. Files ≤250 lines.
- `npm run typecheck && npm run build` pass; no console errors.
- Small commits: "feat(oil-club/<id>): ...". Write docs/oil-club/handoff/<id>.md (≤10 lines: done, routes, gaps).
- Do not read other agents' folders. Missing something? Stub locally and note it in handoff.
