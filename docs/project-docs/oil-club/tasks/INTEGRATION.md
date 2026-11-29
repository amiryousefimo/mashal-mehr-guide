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
