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
