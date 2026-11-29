# 🔥 مشعل‌مهر — باشگاه مشتریان صنعت نفت ایران
### سند تحلیل و پرامپت‌های اجرای موازی Agentها (از صفر تا دیپلوی) — نسخه دمو

> **نام پروژه:** مشعل‌مهر (Mashal Mehr). «مشعل» نماد صنعت نفت است و «مهر» نماد همراهی با خانواده نفت.
> **شعار:** «همراه همیشگی خانواده بزرگ نفت»
> **مسیر:** `/oil-club/` · **عنوان صفحه:** «باشگاه مشتریان صنعت نفت ایران | مشعل‌مهر»

---

## 📌 راهنمای استفاده

1. این فایل را به Agent اصلی روی شاخه `main` بدهید و بنویسید: **«بخش 🅑 (MASTER PROMPT) را اجرا کن.»**
2. Orchestrator فایل را در ریپو ذخیره و به کارت‌های جدا تقسیم می‌کند. هر Agent فقط **CONTRACT و کارت خودش** را می‌خواند، پس مصرف توکن حداقل می‌ماند.
3. اگر ابزار Sub-agent موازی ندارد، برای هر کارت یک نشست جدا باز کنید و فقط این را بدهید:
   `Execute docs/oil-club/tasks/A3.md. Read only that file and docs/oil-club/CONTRACT.md.`
4. پرامپت‌ها عمداً انگلیسی‌اند، چون متن فارسی ۲ تا ۳ برابر توکن مصرف می‌کند. **رابط کاربری کاملاً فارسی و راست‌به‌چپ است.**

| بخش | محتوا | خواننده |
|---|---|---|
| 🅐 | تحلیل | فقط شما |
| 🅑 | MASTER PROMPT | Orchestrator |
| 🅒 | CONTRACT | همه Agentها |
| 🅓 | کارت‌های A1 تا A11 (A11 = دستیار گفتگوی «مهریار») | هر Agent کارت خودش |
| 🅔 | Integration و QA | Agent یکپارچه‌سازی |
| 🅕 | Git و Deploy | Agent دیپلوی |
| 🅖 | سناریوی دمو و پذیرش | شما و QA |

---

# 🅐 تحلیل (برای شما، به Agentها داده نشود)

## A.1 پرسوناها
| پرسونا | مشخصات (ماک) | نیاز کلیدی |
|---|---|---|
| **مهدی محققی** (کاربر دمو، `mehdi.mohagheghi`) | متولد ۱۳۶۹، کارمند مناطق نفت‌خیز جنوب در اهواز، متأهل و یک فرزند. **نیابت حساب پدر بازنشسته‌اش را دارد.** | وام، رزرو رفاهی، درمان خانواده، رسیدگی به کار پدر |
| حسن محققی (پدر) | بازنشسته پالایشگاه آبادان، فشار خون و دیابت | نسخه الکترونیک، دارو، خسارت تکمیلی |
| همسر و فرزند | تحت تکفل | درمان، تحصیل، تفریح |
| مدیر صندوق یا شریک | — | داشبورد KPI |

> با این داستان، یک دمو هر دو گروه شاغل و بازنشسته و قابلیت «حالت خانواده» را نشان می‌دهد.

## A.2 نقشه نیاز به قابلیت
| # | حوزه | درد کاربر | قابلیت در دمو | Agent |
|---|---|---|---|---|
| 1 | درمان | مراجعه حضوری، نبود نسخه الکترونیک | نسخه الکترونیک، نوبت، ویزیت آنلاین، پرونده سلامت، علائم حیاتی، یادآور دارو، SOS | A4 |
| 2 | بیمه | خسارت کند، سقف نامعلوم، مراکز مبهم | کیف بیمه، ثبت و پیگیری خسارت، اعتراض، نقشه مراکز، ماشین‌حساب، تکفل، فروشگاه | A5 |
| 3 | اداری | پراکندگی سامانه‌ها | درخواست با کد رهگیری، گواهی‌ها | A7 |
| 4 | حقوقی | ابهام قوانین | پایگاه دانش، مشاوره وکیل | A7 |
| 5 | مالی | معوقات و عدم شفافیت | فیش، بن‌کارت و مطالبات، وام، کیف پول، قبوض | A7 |
| 6 | معیشت | گرانی | شبکه تخفیف و کش‌بک | A7 |
| 7 | رفاه و سفر | رزرو سخت و غیرشفاف | رزرو با تقویم، قرعه‌کشی شفاف، تور | A6 |
| 8 | مسکن و منزل | — | طرح مسکن، خدمات منزل | A6 |
| 9 | آموزش | سواد دیجیتال | دوره‌ها، تحصیل فرزندان | A9 |
| 10 | اجتماعی | تنهایی، شایعه | گروه‌ها، رویداد، کانون پیشکسوتان، راستی‌آزمایی اخبار | A9 |
| 11 | شغلی | — | منتورینگ پیشکسوتان، کار دوم | A9 |
| 12 | فراگیری | سالمندی | فونت درشت، کنتراست بالا، خواندن متن، نیابت، پشتیبانی | A1, A3, A10 |
| 13 | پاسخگویی | صف تلفن، سؤال تکراری، ساعت اداری | دستیار «مهریار»: پرسش‌های متداول، پاسخ شخصی، هشدار اورژانس، ارجاع به انسان | A11 |

## A.3 گیمیفیکیشن و مشوق ورود
- **سطوح:** قطره (۰)، چاه (۵۰۰)، مشعل (۱۵۰۰)، طلای سیاه (۴۰۰۰ امتیاز).
- **پنج محور امتیاز** (سلامت، مشارکت، دانش، اداری، وفاداری): کسی که توان ورزش ندارد هم پیشرفت می‌کند.
- **سازوکارها:** ماموریت، استریک نرم با «روز آزاد»، نشان، لیگ تیمی مناطق، گردونه ماهانه، کاتالوگ پاداش.
- **اخلاق:** بدون تنبیه و بدون الگوی اعتیادآور. داده سلامت هرگز برای رد خسارت استفاده نمی‌شود.
- **مشوق ورود:** هدیه خوش‌آمد، ۵ ماموریت آشنایی، دعوت دوطرفه و یک ماه اشتراک ویژه رایگان.

## A.4 مدل درآمد و KPI
- **اشتراک (قیمت‌ها نمایشی):** پایه رایگان، ویژه ۴۹٬۰۰۰ تومان در ماه، خانواده ۹۹٬۰۰۰ تومان در ماه.
- **منابع دیگر درآمد:** کمیسیون بیمه از طریق کارگزار دارای مجوز، رزرو و سفر، شرکای تخفیف، قرارداد B2B.
- **KPI:** MAU، فعال‌سازی، تبدیل رایگان به اشتراک، ریزش، NPS، روزهای رسیدگی خسارت، کاهش مراجعه حضوری، ARPU.

## A.5 تصمیم‌های فنی
| تصمیم | دلیل |
|---|---|
| React 18 + TypeScript + Vite + Tailwind | سریع، خروجی استاتیک، بدون نیاز به سرور برنامه |
| بدون Docker و بدون دیتابیس | داده ماک JSON به‌علاوه localStorage |
| Mock API با تأخیر مصنوعی | حس اپ واقعی و جایگزینی آسان با API واقعی در آینده |
| اپ مستقل در پوشه `oil-club/` | کمترین تداخل با پروژه میزبان |
| مالکیت پوشه‌ای و git worktree برای هر Agent | کار موازی بدون conflict |
| رویکرد Contract-first | Agentها فقط قرارداد را می‌خوانند و توکن کمتری مصرف می‌شود |

## A.6 ترتیب اجرا
```
Wave0 (ترتیبی): شناسایی میزبان، اسکلت، CONTRACT، نصب وابستگی‌ها
Wave1 (۲ موازی): A1 طراحی | A2 داده و Mock API
Wave2 (۹ موازی): A3 احراز و داشبورد | A4 سلامت | A5 بیمه | A6 رفاه | A7 مالی-اداری | A8 باشگاه | A9 جامعه | A10 لندینگ و میزبان | A11 مهریار
Wave3 (ترتیبی): Integration و QA
Wave4 (ترتیبی): Git (۳ مقصد)، Deploy، Smoke test
```

## A.7 دستیار گفتگو «مهریار» (A11)
| موضوع | تصمیم | دلیل |
|---|---|---|
| موتور | قاعده‌محور و آفلاین: نرمال‌سازی فارسی، کلیدواژه، شباهت توکنی و تحمل غلط تایپی | بدون LLM و بک‌اند، با پاسخ قطعی و قابل‌کنترل. پشت یک interface است تا بعداً RAG یا LLM جایگزین شود |
| دانش | حدود ۹۰ پرسش در ۱۱ دسته: عضویت، ورود، خانواده و نیابت، بیمه، درمان، رفاه، مالی، اداری، باشگاه، راهنمای اپ، حریم خصوصی | پوشش پرتکرارترین تماس‌های پشتیبانی |
| اطمینان | بالا: پاسخ می‌دهد. متوسط: «منظورتان کدام است؟» با ۳ گزینه. پایین: راهنمای بازنویسی و پیشنهاد پشتیبان | پرهیز از پاسخ غلط با اطمینان |
| پاسخ شخصی | سقف بیمه، وضعیت خسارت، نوبت، نسخه، کیف پول، قبض، وام، امتیاز، رزرو و مدارک ناقص، فقط برای کاربر واردشده (خودش یا پدر در حالت نیابت) | ارزش واقعی، نه صرفاً FAQ |
| ایمنی | محافظ اورژانس پیش از هر پردازش اجرا می‌شود (۱۱۵ و صفحه SOS؛ ۱۲۳ برای بحران روانی-اجتماعی). توصیه پزشکی، دارویی یا حکم حقوقی نمی‌دهد. خود را انسان معرفی نمی‌کند. رمز و شماره کارت را ماسک می‌کند | مسئولیت حقوقی و اعتماد سالمندان |
| ارجاع به انسان | دکمه همیشگی، و پیشنهاد خودکار پس از ۲ پاسخ ناموفق → تیکت با کد رهگیری، شماره تلفن و آدرس دفاتر حضوری | کاربر هدف به تماس انسانی نیاز دارد |
| دسترس‌پذیری | ورودی صوتی fa-IR (در صورت پشتیبانی مرورگر)، خواندن پاسخ با صدا، دکمه‌های پیشنهادی، فونت مقیاس‌پذیر | سواد دیجیتال پایین |
| مدیریت محتوا | صفحه `/app/admin/assistant`: ویرایش پرسش و پاسخ، فهرست پرسش‌های بی‌پاسخ، آمار بازخورد 👍/👎 | بهبود مستمر بر اساس داده |

> در نسخه واقعی، پرسش‌های بی‌پاسخ و بازخوردها منبع اصلی تکمیل پایگاه دانش هستند. معیار موفقیت: نرخ حل بدون انسان ≥۶۰٪ و نرخ ارجاع اشتباه اورژانس صفر.

## A.8 ریسک‌ها و انطباق
| ریسک | اقدام |
|---|---|
| شماره‌های ۱۱۵ و ۱۲۳ و تلفن پشتیبانی `1490` | همه در `config.ts` متمرکزند. ۱۴۹۰ ساختگی است. پیش از دمو باید تأیید شوند |
| خطا یا توهم چت‌بات | پاسخ فقط از پایگاه دانش تأییدشده. بدون تولید متن آزاد |
| داده سلامت | فقط برای خدمت‌رسانی، بدون اثر بر بیمه یا امتیاز. پیام شفاف در ماژول سلامت، باشگاه و چت‌بات |
| مجوز بیمه | برچسب «از طریق کارگزار دارای مجوز بیمه مرکزی (نمایشی)» |
| تداخل با سما و صندوق | پیام «مکمل، نه جایگزین» در لندینگ، خدمات و پاسخ‌های چت‌بات |
| دسترسی شبکه سرور (npm، Playwright، کاشی‌های OSM) | فونت، آیکون و تصویر self-host هستند. اگر نقشه بارگذاری نشود، فهرست جایگزین نمایش داده می‌شود. اگر registry مسدود بود، روی ماشین دیگر build و `dist` آپلود شود |

## A.9 تغییرات این نسخه
- اضافه شدن **A11 مهریار** به CONTRACT (مسیرها، نوع `Ticket`، `api.support`، کلیدهای localStorage) و Wave2.
- حذف دکمه شناور پشتیبانی از A1. لانچر مهریار یک بار توسط Integration در هر دو Shell نصب می‌شود.
- چت‌بات ماک A10 در صفحه پشتیبانی با پنل مهریار جایگزین شد.
- شماره‌های تماس از `config.ts` خوانده می‌شوند (هیچ شماره‌ای در کد هاردکد نمی‌شود).
- بررسی دسترسی registry و مسیر جایگزین build در Master و Deploy.
- تست‌های e2e و چک‌لیست پذیرش برای مهریار اضافه شد.
- رمز دمو فقط یک بار در بخش DEMO USER پرامپت Master آمده است، چون agent برای ساخت seed به آن نیاز دارد. این رمز اعتبارنامه نمایشی است و در README هم درج می‌شود. هیچ secret واقعی‌ای در فایل نیست.

---

# 🅑 MASTER PROMPT

```text
ROLE: Orchestrator for "Mashal Mehr" (مشعل‌مهر) — Iranian Oil Industry Customer Club DEMO.
REPO: https://git.mhka.cloud/app-agent/takapooGaraan-sepehr-mana (branch main). You have full machine access.
PRE-FLIGHT: verify `git ls-remote` works for origin and GitHub. If auth fails, STOP and ask user for a token/SSH key
(configure via credential helper, never in files or commit history).
Also check `npm ping`. If the registry is blocked, ask the user for a mirror (npm config set registry ...); otherwise build on another machine
and upload dist/ (see DEPLOY). If Playwright browsers cannot download, skip e2e and report it.

HARD RULES
- DEMO only. NO Docker. NO database. NO backend required. Mock JSON + localStorage.
- Token economy: never read node_modules, lockfiles, dist, or other agents' folders. Targeted `rg`/`ls`. Don't echo files. Reports ≤10 lines.
- Never commit or print secrets.
- UI Persian (fa-IR), RTL, Jalali dates. Code/comments English.

STEP 0 — Save plan: this file → docs/oil-club/PLAN.md. Split: 🅒 → docs/oil-club/CONTRACT.md; each card → docs/oil-club/tasks/A1..A11.md;
  🅔 → tasks/INTEGRATION.md; 🅕 → tasks/DEPLOY.md; 🅖 → tasks/ACCEPTANCE.md. Sub-agents get ONLY CONTRACT.md + own task file.
STEP 1 — Recon host (≤15 tool calls) → docs/oil-club/HOST.md (≤25 lines): stack, package manager, how served
  (static/node/nginx/pm2/systemd), CI/deploy files (.gitea .github deploy*.sh ecosystem* nginx*), public URL, nav/home files, existing auth.
STEP 2 — Scaffold ./oil-club per CONTRACT (STRUCTURE + SCAFFOLD STUBS). Install ALL deps in CONTRACT now. vite base '/oil-club/'.
  `npm run build` passes with stubs. Commit "chore(oil-club): scaffold + contract". Push origin main.
STEP 3 — Wave1 parallel A1, A2, each in worktree: `git worktree add ../mm-<id> -b feat/mm-<id> main`.
  Merge A2 then A1 after `npm run typecheck && npm run build` pass. Push.
STEP 4 — Wave2 parallel A3..A11 (9 agents) from updated main. Merge order A3, A8, A11, A4, A5, A6, A7, A9, A10.
STEP 5 — tasks/INTEGRATION.md. STEP 6 — tasks/DEPLOY.md.
STEP 7 — Final report to user in Persian (≤20 lines): live URL, creds, repo links, done, gaps.
No sub-agents? Execute cards sequentially in same order, reading only CONTRACT.md + current card each time.
```

---

# 🅒 CONTRACT (همه Agentها فقط این و کارت خودشان را می‌خوانند)

```text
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
```

---

# 🅓 کارت‌های Agent

## A1 — Design System
```text
ROLE A1 Design System. Read ONLY docs/oil-club/CONTRACT.md + this card. OWN: src/design/**, public/oil-club/logo*.
1. tokens.css + tailwind.config (colors from CONTRACT, radius 2xl, soft shadows); Vazirmatn 400/500/700/900 via @fontsource (no CDN); dir=rtl.
2. Logo SVG: stylized flame inside an oil drop, yellow/black; wordmark "مشعل‌مهر"; favicon; og-image 1200x630.
3. Backgrounds: yellow gradient + subtle SVG pattern (pipelines, rig silhouettes, flames, opacity ≤.08). Dark sections oil-black with yellow accents.
4. Implement every UI KIT component in CONTRACT: accessible (Radix where listed), RTL-correct icons (mirror arrows),
   44px min touch target, focus rings, Persian digits. Charts via recharts with Persian ticks. MapView via react-leaflet (OSM tiles, Iran center default,
   bundled marker icons, tile-error fallback: show children list + note "نقشه در دسترس نیست").
   ReadAloud: speechSynthesis 'fa-IR' with graceful fallback toast.
5. lib: fmtDate (jalaliday), fmtMoney ("۱۲٬۳۰۰٬۰۰۰ تومان"), faDigits, cn, relTime ("۳ روز پیش").
6. a11y.ts: zustand store persisted 'mm:a11y' {fontScale, highContrast, reduceMotion}; applies classes on <html>.
7. layout/AppShell: header (logo, search, notifications bell w/ count, acting-as chip, avatar menu), desktop sidebar from nav.ts,
   mobile bottom-nav (5 items), page transitions, demo footer badge. NO floating support button (A11 launcher is mounted
   globally by INTEGRATION; keep a 72px bottom-left safe area free on mobile). Header "پشتیبانی" link shows config.SUPPORT_PHONE.
   PublicShell: transparent→solid header on scroll, footer w/ links. AppShell reads user via api.auth.me() — no auth logic here.
8. /design-preview route is NOT added; instead export a Storybook-like `DesignGallery` component for INTEGRATION to mount at /app/settings?gallery=1.
Handoff: docs/oil-club/handoff/A1.md.
```

## A2 — Mock Data & Mock API
```text
ROLE A2 Mock Data + API. Read ONLY CONTRACT.md + this card. OWN: src/mock/**, public/oil-club/img/**.
1. gen/index.mjs (seeded RNG, deterministic) writes data/*.json. Realistic Persian names, cities
   (اهواز، آبادان، ماهشهر، عسلویه، بوشهر، گچساران، تهران، اصفهان، شیراز، کرمانشاه، تبریز، اراک، بندرعباس، مسجدسلیمان), oil companies
   (شرکت ملی مناطق نفت‌خیز جنوب، پالایش نفت آبادان، شرکت ملی گاز، پتروشیمی، نفت فلات قاره، پخش فرآورده‌ها، صندوق بازنشستگی).
2. Volumes: users 40 (+ demo user u1 + father u2), providers 120 (real-ish lat/lng per city), doctors 60, slots 14 days,
   centers 25, tours 10, partners 60, news 30, groups 12, events 15, courses 12, mentors 15, jobs 12, faqs 40, kpis 12 (12-month series),
   rewards 20, badges 24, missions 15, legal 15. Images: generate lightweight SVG placeholders (gradients + icon), no external hotlinks.
3. Demo user u1: mehdi.mohagheghi, "مهدی محققی", m, born 1990-xx (1369), employee, شرکت ملی مناطق نفت‌خیز جنوب, Ahvaz, plan 'plus',
   points 1840 (level مشعل), streak 6, proxyOf ['u2']; members: self, spouse "زهرا", child "آرین" (6y), parent link to u2.
   Father u2: "حسن محققی", retiree, پالایش نفت آبادان, retired 2018, plan 'free'; has hypertension/diabetes vitals, 2 active prescriptions,
   med reminders, a claim in 'needs_docs' and one 'paid'. passwordHash for both via bcryptjs (u2 username hassan.mohagheghi, same demo pwd).
   u1 data story: 1 claim 'reviewing' (7 steps timeline), 1 'paid', 1 'rejected' with reason (appealable); supplementary policy 72% used;
   life + car policies; spouse missing doc deadline in 10 days; 1 confirmed booking (هتل نفت ماهشهر... fictional), 1 open lottery joined;
   active loan 6/24 paid; 3 unpaid bills; wallet 1,250,000; 12 payslips; 1 overdue benefit; 3 service requests; 8 unread notifications.
4. api/: implement `api` exactly per CONTRACT. In-memory db loaded from JSON, overlay from localStorage 'mm:db:v1', persist after mutations.
   Latency 250–600ms random; 3% random failure ONLY when localStorage 'mm:chaos'='1'. Login: bcrypt compare, error message
   'نام کاربری یا رمز عبور اشتباه است'. switchActing allowed only to self or proxyOf. Mutations award points through club.addPoints
   (e.g. submitClaim +30 admin, addVital +10 health, joinEvent +40 social, progressCourse 100% +80 knowledge) and push a notification.
   estimate(): category coverage rules (hospital 90%, outpatient 70%, dental 50%, optic 60%, drug 70%...) capped by remaining ceiling.
   Lottery draw deterministic; winners masked "م*** م***".
   support.createTicket: tracking 'MM-TK-#####', status 'open', push notification for logged-in user; guests allowed (no userId).
5. vitest: login ok/fail, scoping by actingAs, persistence, estimate caps, createTicket as guest. Handoff A2.md.
```

## A3 — Auth, Dashboard, Profile, Family
```text
ROLE A3. Read ONLY CONTRACT.md + this card. OWN: src/features/auth/**.
1. /login: split layout (yellow brand panel w/ illustration + form). react-hook-form+zod, show/hide password, "مرا به خاطر بسپار",
   demo-hint box with "ورود با حساب نمایشی" autofill button, error toast with exact contract message, Enter submits, loading state.
   Also stub buttons "ورود با سامانه سما" / "رمز یکبار مصرف" → toast "در نسخه نمایشی فعال نیست".
2. Guard: RequireAuth wrapper exported for router; redirect to /login?next=.
3. /app dashboard: greeting by time of day + Jalali date; acting-as banner when viewing father ("در حال مشاهده حساب: حسن محققی");
   StatCards (points/level ring, insurance ceiling left, wallet, next appointment); "کارهای فوری" list (missing docs, overdue bill, needs_docs claim);
   grid of feature Widgets imported from each features/*/index.ts (render with ErrorBoundary + Suspense); quick actions; today's missions.
   First login (onboarded=false) → navigate to /app/club?onboarding=1.
4. Profile (edit mobile/avatar, membership card with QR-like SVG & personnelNo), Family (members, add member dialog, proxy accounts list,
   switch acting), Notifications (filter by kind, mark read), Settings (a11y toggles from design/a11y, reset demo data, logout).
Handoff A3.md.
```

## A4 — Health
```text
ROLE A4 Health. Read ONLY CONTRACT.md + this card. OWN: src/features/health/**.
/app/health tabs: prescriptions (cards with items, covered/patient share, "ارسال به داروخانه" → pick pharmacy on MapView → status),
appointments (upcoming/past, cancel w/ ConfirmDialog), records (lab values with range bars, out-of-range highlighted),
vitals (ChartLine per kind, add-vital dialog, BP zones), meds (reminders, stock bar, refill CTA), telemed (video-visit doctors).
/app/health/book: Stepper → member → specialty/city → doctor → slot grid → mode → confirm (+points toast).
/app/health/sos: big red buttons (tel: config.EMERGENCY.ambulance, share location mock, nearest oil-owned hospital on map, emergency contacts, medical ID card).
Member switcher (self/spouse/child/father via acting). Widget: next appointment + active Rx count.
Disclaimer: "اطلاعات سلامت فقط برای خدمت‌رسانی به شماست و در تصمیمات بیمه‌ای استفاده نمی‌شود". Handoff A4.md.
```

## A5 — Insurance (USP — highest polish)
```text
ROLE A5 Insurance — the club's key differentiator; make it the most polished module. Read ONLY CONTRACT.md + this card. OWN: src/features/insurance/**.
1. /app/insurance "کیف بیمه": policy cards (insurer, number, end date countdown, RingProgress ceiling used/remaining, members),
   expiring alert, quick actions, claims summary, "سقف باقی‌مانده خانواده" chart (ChartDonut).
2. claims list: filters by status/member, status Badges with colors, tracking code copy.
3. claims/new: Stepper — policy → member → category → amount + date + provider → docs upload (mock, file names) → review →
   submit → success screen with tracking code + estimate preview (api.insurance.estimate).
4. claims/:id: vertical Timeline of steps, SLA indicator ("روز ۵ از ۱۴ روز استاندارد"), needs_docs → upload CTA,
   rejected → reason + "ثبت اعتراض" dialog → status appealed. Approved vs requested breakdown.
5. providers: MapView + list, filters (kind, city, supplementary accepted, oil-owned), rating & reviews, call/route buttons.
6. calculator: category + amount + policy → covered vs patient (ChartBar), explanation note.
7. dependents: covered family, coverage end, missing docs w/ deadlines, add-dependent request.
8. shop: products (life, accident, travel, car, home, LTC) with group discount badge; compare dialog; "درخواست مشاوره" →
   toast; footer note: "خدمات بیمه از طریق کارگزار دارای مجوز بیمه مرکزی ارائه می‌شود (نمایشی)".
Widget: remaining ceiling ring + latest claim status. Handoff A5.md.
```

## A6 — Welfare & Travel
```text
ROLE A6 Welfare. Read ONLY CONTRACT.md + this card. OWN: src/features/welfare/**.
/app/welfare: hero search (city, kind, dates), center cards (image, rating, subsidized price strikethrough, lotteryOnly tag), map toggle.
center/:id: gallery, amenities, availability calendar (Jalali month grid, left count heat colors), guests, price breakdown → book → code.
bookings: list, cancel. lottery: open lotteries with quota/applicants, odds %, join, drawn results w/ masked winners + "شفافیت قرعه‌کشی"
explanation (seed shown). tours: cards with seats left. housing: plans + register interest. home-services: grid → request dialog.
Widget: upcoming booking or "پیشنهاد سفر". Handoff A6.md.
```

## A7 — Finance, Admin Services, Legal, Discounts
```text
ROLE A7. Read ONLY CONTRACT.md + this card. OWN: src/features/services/**.
/app/finance tabs: payslips (month picker, items/deductions, ChartBar 12-month net, "دانلود" → print-styled view),
benefits (بن‌کارت، عیدی، مطالبات؛ overdue highlighted), loans (products, eligibility calc, request form w/ installment preview, active loan progress),
wallet (balance, top-up dialog, tx list w/ cashback), bills (pay → wallet deduction).
/app/finance/discounts: partner grid, category chips, level-locked offers (show required level), reveal code dialog.
/app/services: request catalog (گواهی اشتغال/کسر از حقوق، تغییر اطلاعات، درخواست کارت درمان...) → dynamic form → tracking code;
requests/:id timeline; certificates (issue → printable card with verifyCode); legal (search, categories, Accordion FAQ, "مشاوره با وکیل" mock booking).
Banner on services: "این درگاه مکمل سامانه‌های سما و صندوق است؛ برخی درخواست‌ها به سامانه مبدأ هدایت می‌شود". Widget: wallet + overdue benefits. Handoff A7.md.
```

## A8 — Club & Gamification
```text
ROLE A8 Club. Read ONLY CONTRACT.md + this card. OWN: src/features/club/**.
/app/club: level card (قطره/چاه/مشعل/طلای سیاه, progress to next, perks), 5-axis radar or bars, streak flame with freeze days
("روز آزاد" explained, no punishment), today's missions, recent ledger.
missions (daily/weekly/onboarding tabs, progress, deep links), badges (grid, locked greyed, earn animation),
leaderboard (regional TEAM league primary; individual top list opt-in, privacy note), rewards (catalog, redeem w/ ConfirmDialog, charity option).
Monthly wheel (framer-motion spin, once per month, deterministic api result). Onboarding (?onboarding=1): 4-step welcome
(value prop → a11y prefs → pick welcome gift → 5 onboarding missions) then completeOnboarding. Confetti on level-up (CSS, respects reduceMotion).
Ethics note visible: "امتیاز سلامت هیچ اثری بر بیمه شما ندارد". Widget: level ring + streak. Handoff A8.md.
```

## A9 — Community, Learning, Career, News
```text
ROLE A9. Read ONLY CONTRACT.md + this card. OWN: src/features/community/**.
/app/community: groups by city/interest, group/:id feed (post, like), events (register, capacity bar), veterans (stories, add story form,
"کانون پیشکسوتان" section). /app/learning: courses w/ categories (incl. «آموزش استفاده از گوشی» for seniors), lesson reader with ReadAloud,
progress. /app/career: mentors (book), jobs list (post-retirement/second career). /app/news: verified news + "راستی‌آزمایی شایعه" cards
(true/false/partly badges). Widget: next event + course progress. Handoff A9.md.
```

## A10 — Landing, Plans, Checkout, Support, Admin, Host Integration
```text
ROLE A10. Read ONLY CONTRACT.md + this card + docs/oil-club/HOST.md. OWN: src/features/landing/** + minimal host edits.
1. Landing "/": hero (yellow gradient, flame logo, headline "مشعل‌مهر؛ همراه همیشگی خانواده بزرگ نفت", CTAs ورود/عضویت),
   animated stats (content.stats), 10 domain cards, insurance spotlight, gamification teaser, "چطور کار می‌کند" 3 steps,
   testimonials (fictional), partners strip, FAQ accordion, gateway note (complements SAMA/piho, does not replace entitlements), footer.
2. /plans: 3 plans, monthly/yearly toggle, comparison table, "۳۰ روز ضمانت بازگشت وجه". /checkout/:planId: summary → mock gateway
   page (fake bank UI) → success with ref. 3. /support: FAQ search (keywords), config.SUPPORT_PHONE + hours, in-person offices map,
   ticket form (api.support.createTicket), and <AssistantPanel inline/> from features/assistant (stub locally until merged). 4. /app/admin: KPI StatCards + charts (MAU, conversion, churn, NPS, claim days), "داده نمایشی" note, link to /app/admin/assistant.
5. Host integration (only if HOST.md shows a host UI): add ONE nav link "باشگاه نفت" → /oil-club/ and optionally one home banner.
   Minimal, reversible; list exact edited files in handoff. Handoff A10.md.
```

## A11 — Assistant "مهریار" (rule-based FAQ + personal answers + human handoff)
```text
ROLE A11. Read ONLY CONTRACT.md + this card. OWN: src/features/assistant/**. Use only design components + api + config.
PRINCIPLE: offline, deterministic, no LLM, no network. Answers come ONLY from the approved KB or api data. Never invent.
Never give medical/drug/legal advice; never claim to be human (intro: "من دستیار خودکار مهریار هستم").
FILES: engine/{normalize.ts, match.ts, guard.ts, intents.ts, types.ts}, kb/faq.fa.ts, ui/{Launcher, Panel, Message,
QuickReplies, HandoffForm, VoiceButton}.tsx, pages/{AssistantPage, AdminKbPage}.tsx, index.ts, __tests__/.
ENGINE BEHIND INTERFACE: `interface AssistantEngine { reply(input:string, ctx:Ctx): Promise<Reply> }`; export
   RuleEngine as default so a RAG/LLM engine can replace it later. Reply{text; kind:'answer'|'clarify'|'fallback'|
   'emergency'|'handoff'; actions?:{label;to?:string;tel?:string;intent?:string}[]; sourceId?:string}.
1. normalize.ts: ي→ی, ك→ک, Arabic/Persian digits→latin for matching, remove diacritics/tatweel/ZWNJ variants, punctuation,
   lowercase latin, collapse spaces; light stemming of common suffixes (ها، های، م، ت، ش، ام، تان). Stopword list (Persian).
2. match.ts: score = keyword hits (weight 3) + token Jaccard vs q (weight 2) + bigram overlap; tolerate 1-char typos via
   Levenshtein ≤1 for tokens ≥4 chars. Thresholds: ≥0.6 answer; 0.35–0.6 clarify with top-3 as quick replies; <0.35 fallback
   (rephrase tips + category chips + "گفتگو با پشتیبان"). Deterministic tie-break by id.
3. guard.ts (runs FIRST, before matching): emergency keywords (درد قفسه سینه، تنگی نفس، سکته، بیهوش، خونریزی، تصادف،
   مسمومیت، خودکشی، ...) → kind 'emergency': red card with tel:config.EMERGENCY.ambulance, link /app/health/sos, and for
   self-harm/crisis words show config.EMERGENCY.social; no other content. Medical-advice intents ("چه دارویی بخورم", dosage)
   → polite refusal + book-appointment action. Mask anything resembling card numbers (16 digits), national ID (10 digits)
   or passwords in stored transcript.
4. intents.ts — PERSONAL (only if logged in; use session.actingAs so father's data shows in proxy mode, prefix
   "برای حساب پدرتان:"): insurance remaining cap, last claim status + missing docs, next appointment, active prescription
   reminders, wallet balance, latest payslip net, loan installments, club points & level, welfare booking/lottery status.
   Each answer is 1–3 short sentences + deep-link action. Guest asking personal → "برای این پاسخ وارد شوید" + /login action.
5. kb/faq.fa.ts: ~90 FAQs, 11 categories (عضویت و اشتراک، ورود و رمز، خانواده و نیابت، بیمه تکمیلی، درمان و نوبت،
   رفاه و سفر، مالی و وام، خدمات اداری، باشگاه و امتیاز، راهنمای استفاده، حریم خصوصی). Short, plain Persian for elderly.
   Must state: "این باشگاه مکمل سما و صندوق است، جایگزین آن‌ها نیست" and "داده سلامت روی بیمه یا امتیاز اثر ندارد".
   Phones always via config (template tokens {SUPPORT_PHONE}, {SUPPORT_HOURS}). Merge 'mm:kb:override' (admin edits) on load.
6. HANDOFF: always-visible "گفتگو با پشتیبان انسانی"; auto-suggest after 2 consecutive fallbacks. HandoffForm: topic,
   mobile (09xxxxxxxxx validate), preferred time → api.support.createTicket with masked transcript → show tracking code +
   config.SUPPORT_PHONE + hours. Never pretend a human has joined.
7. UI: Launcher = round yellow FAB bottom-left (RTL-aware, 56px, aria-label "دستیار مهریار"), hidden on /app/assistant;
   opens Sheet (mobile full-height) / side panel (desktop 400px). Welcome + 6 quick-reply chips by context (route-aware:
   on /app/insurance show insurance chips). Messages: bot left, user right, typing dots (300–700 ms), timestamps Jalali.
   👍/👎 per answer. "پاک کردن گفتگو". Font follows mm:a11y. Persist last 50 messages in 'mm:chat:v1'.
8. VoiceButton: Web Speech API (lang 'fa-IR') only if supported; else hidden. Optional TTS read-aloud of bot answer
   (speechSynthesis) if a fa voice exists. Keyboard & screen-reader accessible (aria-live polite).
9. Pages: /app/assistant full-page chat. /app/admin/assistant: KB table (search, category filter, edit q/a/keywords,
   add/delete → 'mm:kb:override'), unanswered questions list ('mm:chat:unanswered', with count & "افزودن به پرسش‌ها"),
   feedback stats (👍/👎 per FAQ, bar chart), resolution rate KPI. Label "داده نمایشی".
10. index.ts exports routes, Widget (dashboard card "از مهریار بپرسید" + 3 chips), AssistantLauncher, AssistantPanel.
11. vitest: normalize (ي/ك/digits/ZWNJ), typo tolerance, clarify band, emergency precedence over FAQ, medical refusal,
    guest vs personal, proxy prefix, masking, handoff after 2 fallbacks. ≥25 golden Q→faqId cases from real phrasing.
    Handoff A11.md (KB count per category, thresholds, known gaps).
```

---

# 🅔 Integration و QA

```text
ROLE Integration/QA. Read CONTRACT.md, all docs/oil-club/handoff/*.md, HOST.md. OWN: src/app/**, tests/**.
1. Merge remaining branches in order; resolve conflicts preferring contract. Remove worktrees after merge.
2. router.tsx: wire all feature routes + RequireAuth + lazy() per feature + 404 page (Persian) + ErrorBoundary.
   Mount DesignGallery at /app/settings?gallery=1. Mount <AssistantLauncher/> once in both PublicShell and AppShell. Dashboard widgets render from all features.
3. Fix stubs listed in handoffs. Global search in header: client-side over nav items, providers, centers, faqs, news.
4. Quality: typecheck, build, bundle check (manualChunks: react, charts, map; initial JS ≤ 350KB gz). Lighthouse mobile
   (if available) a11y ≥ 90. No console errors on every route.
5. Playwright (tests/e2e.spec.ts, base http://localhost:4173/oil-club/): wrong password shows exact error; demo login → dashboard;
   switch to father → his claim needs_docs visible; submit claim → tracking code; book appointment; book welfare center;
   redeem reward; plans → checkout success; mobile viewport 360 bottom-nav visible;
   assistant: open launcher → ask "سقف بیمه من چقدر مانده" → personal answer; "درد قفسه سینه دارم" → emergency card with
   tel link; guest FAQ answer on /support; 2 nonsense inputs → handoff form → tracking code MM-TK-.
6. README in oil-club/ (Persian+English short): run, build, deploy, demo creds, reset data. Commit "chore(oil-club): integration + e2e". Push.
```

---

# 🅕 Git و Deploy

```text
ROLE Deploy. Read CONTRACT.md, HOST.md, this card. No Docker.
GIT
1. Remotes: origin = https://git.mhka.cloud/app-agent/takapooGaraan-sepehr-mana ; github = https://github.com/amiryousefimo/takapooGaraan-sepehr-mana
   Auth via credential helper/SSH only (ask user if missing; never write tokens to repo or logs). If GitHub repo missing, create with `gh` if available, else ask.
2. Verify .gitignore has node_modules, dist, .env*, *.log, test-results, playwright-report.
3. `git push origin main && git push github main`; tag v0.1.0-demo, push tags to both.
DEPLOY (server of git.mhka.cloud project, per HOST.md)
4. Build: `cd oil-club && npm ci && npm run build` → dist/. If server cannot reach npm registry, build locally/CI and
   rsync/scp dist/ to the release dir (never commit dist).
5. Release dir: /var/www/oil-club/releases/<YYYYmmddHHMM>/ ; `ln -sfn` → /var/www/oil-club/current ; keep last 3 releases.
6. Serving (choose by HOST.md):
   a) nginx present: location /oil-club/ { alias /var/www/oil-club/current/; try_files $uri $uri/ /oil-club/index.html; }
      + cache headers for /assets (1y immutable), no-cache for index.html; gzip on. `nginx -t && systemctl reload nginx`.
   b) Host is Node (express/next): add static mount + SPA fallback for /oil-club in the host server (minimal edit), restart via pm2/systemd.
   c) Cannot touch server routing: set ROUTER_MODE='hash', rebuild, copy dist into host's public/oil-club/.
7. If host has CI (.gitea/workflows or similar), add an oil-club build step only if trivial; otherwise add scripts/deploy-oil-club.sh (idempotent).
SMOKE
8. curl -I <public>/oil-club/ → 200; deep link /oil-club/app/insurance → 200 (index.html); assets 200; run Playwright against public URL
   (login + dashboard only). Rollback: relink previous release.
9. Report (Persian ≤20 lines): URL, creds, commit hash, tag, both repo links, serving method, rollback command, known gaps.
```

---

# 🅖 سناریوی دمو و چک‌لیست پذیرش

## سناریوی ارائه (۸ دقیقه)
| # | گام | پیام کلیدی |
|---|---|---|
| 1 | لندینگ، سپس «ورود» با رمز اشتباه و نمایش پیام خطا | امنیت و پیام شفاف |
| 2 | ورود با `mehdi.mohagheghi` و نمایش داشبورد و «کارهای فوری» | همه‌چیز در یک نگاه |
| 3 | بیمه: کیف بیمه، سقف ۷۲٪، تایم‌لاین خسارت و اعتراض به خسارت ردشده | **مزیت رقابتی اصلی** |
| 4 | ثبت خسارت جدید، کد رهگیری و دریافت امتیاز | سادگی به‌علاوه انگیزه |
| 5 | سوئیچ به حساب پدر: خسارت `needs_docs`، نسخه، یادآور دارو و فشار خون | نیابت و حالت خانواده |
| 6 | رزرو مرکز رفاهی و قرعه‌کشی شفاف | شفافیت |
| 7 | باشگاه: سطح «مشعل»، لیگ مناطق، گردونه و کاتالوگ پاداش | گیمیفیکیشن اخلاقی |
| 8 | تنظیمات: فونت درشت و کنتراست بالا | دسترس‌پذیری برای سالمندان |
| 9 | مهریار: پرسش «سقف بیمه‌ام چقدر مانده؟»، سپس «درد قفسه سینه دارم» و در پایان ارجاع به پشتیبان با کد رهگیری | پاسخ‌گویی ۲۴ ساعته و ایمن |
| 10 | پلن‌ها، پرداخت نمایشی و داشبورد KPI مدیر و محتوای مهریار | مدل درآمد |

## چک‌لیست پذیرش
- [ ] لینک `/oil-club/` باز می‌شود و رفرش روی مسیرهای عمیق خطای 404 نمی‌دهد.
- [ ] رمز اشتباه دقیقاً پیام «نام کاربری یا رمز عبور اشتباه است» را نشان می‌دهد.
- [ ] تمام مسیرهای CONTRACT صفحه دارند و هیچ صفحه خالی یا خطای کنسول وجود ندارد.
- [ ] همه تاریخ‌ها شمسی و همه ارقام فارسی‌اند، چیدمان راست‌به‌چپ است و در عرض ۳۶۰ پیکسل به‌هم نمی‌ریزد.
- [ ] تغییرات (ثبت خسارت، رزرو و…) پس از رفرش باقی می‌مانند و دکمه «بازنشانی داده» حالت اولیه را برمی‌گرداند.
- [ ] سوئیچ به حساب پدر داده‌های او را نشان می‌دهد.
- [ ] مهریار برای کاربر واردشده پاسخ شخصی می‌دهد و در حالت نیابت داده‌های پدر را نشان می‌دهد. پیام اورژانسی همیشه بر پاسخ FAQ مقدم است. ارجاع به انسان کد رهگیری می‌دهد.
- [ ] شماره‌های ۱۱۵، ۱۲۳ و تلفن پشتیبانی از `config.ts` خوانده می‌شوند و پیش از دمو تأیید شده‌اند. هیچ منبع CDN خارجی جز کاشی نقشه وجود ندارد.
- [ ] تست‌های Playwright سبز هستند.
- [ ] کد در هر دو ریپو push شده و تگ `v0.1.0-demo` ثبت شده است.
- [ ] هیچ توکن یا secretی در ریپو نیست؛ رمز دمو فقط در seed و README آمده است.
- [ ] برچسب «نسخه نمایشی — داده‌ها ساختگی است» در همه صفحات دیده می‌شود.

## ⚠️ پیش‌نیازهایی که باید شما فراهم کنید
1. **دسترسی git.mhka.cloud:** آدرس ریپو در تست قبلی خطای 404 داد و احراز هویت ناموفق بود. توکن یا کلید SSH و مسیر درست ریپو لازم است.
2. **GitHub:** توکن دارای دسترسی push به `amiryousefimo`، یا ساخت ریپو از قبل.
3. **دسترسی SSH به سرور دیپلوی** و آدرس عمومی سایت میزبان.
