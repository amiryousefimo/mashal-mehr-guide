# HOST recon — takapooGaraan-sepehr-mana

- Repo: https://git.mhka.cloud/app-agent/takapooGaraan-sepehr-mana (main + rasad-v2). Anonymous `git ls-remote` OK; GitHub remote `amiryousefimo/...` returns "Repository not found".
- Stack: Next.js 14.2.35 (App Router, `output: "standalone"`), React 18.3.1, TypeScript 5.9, next-intl 4.13, Tailwind not used at root (global CSS), `motion`, lucide-react, vazirmatn, xlsx.
- Package manager: npm (`package-lock.json`). CI: none (no `.gitea`/`.github` workflows). Deploy artefacts: `Dockerfile`, `.dockerignore`.
- Serving: Next server; `redirects` `/` -> `/fa`, `rewrites` static `/hackaton` -> `/hackaton/index.html`.
- Static precedent: `public/hackaton/`, `public/dashboard-demo/`, `public/projects/` — a prebuilt SPA dropped in `public/` + one rewrite is the established pattern.
- Locales/i18n: `/fa` and `/en` under `app/[locale]`; theme CSS in `app/globals.css`; auth: none in host (separate apps live under `didban/`, `shahragah/`).
- Host UI files (for the single nav link in A10): `app/[locale]/layout.tsx`, `components/**` (header/footer), `messages/*.json`.
- Recommendation for Deploy: build `oil-club` with `base: '/oil-club/'`, copy `dist/` to `public/oil-club/`, add rewrite `'/oil-club'` and `'/oil-club/:path*'` -> `/oil-club/index.html` (same as `/hackaton`).
- Local toolchain: Node v26.13.1 + npm 11.20 installed during this session; `npm ping` OK. Note: `npm.ps1` is blocked by execution policy — invoke `npm.cmd` in PowerShell.
- Workspace note: this folder is not the host repo (no `.git`). Work is scaffolded standalone at `oil-club/`; pushing to the host `main` needs explicit go-ahead.
