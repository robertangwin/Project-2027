# PROJECT 2027 — Command Centre

A private, offline-first, installable personal operating system: day planning and scheduling, evening priorities, health and training, family and household, work and money, XP and reviews, with an optional military-style Commander.

It's plain static files with no build step and no dependencies. Your data stays in IndexedDB on your own device.

```
index.html  manifest.webmanifest  sw.js  css/  icons/
js/app.js                 bootstrap, router, shell, quick-add, reminders
js/core/                  pure, tested domain logic (no DOM)
  time.js                 Australia/Adelaide civil dates, DST-safe conversions
  defaults.js             generic public defaults, templates, seed libraries
  db.js                   storage adapters (IndexedDB + in-memory) — sync-ready interface
  store.js                single source of truth (in-memory mirror, write-through)
  schedule.js             day plans, recurrence, carry-forward, capacity, household fitting
  engine.js               three-choice evening priority engine (explains WHY)
  xp.js                   unique-key XP ledger, levels, ranks, streaks, achievements
  calc.js                 money (integer cents), cars, print business, finance, nutrition, training
  coach.js                Commander template engine (deterministic, offline)
  backup.js               JSON backup/validate/preview/migrate, CSV
  actions.js              every state change goes through here (rules in one place)
js/ui/                    DOM toolkit, schema-driven CRUD, views per module
tests/                    node unit tests + Playwright browser smoke test
docs/                     user guide, manual iPhone checklist, implementation summary, sync notes
```

## Run locally

You need any static HTTP server. ES modules and service workers won't run from `file://`.

```bash
cd project2027
python3 -m http.server 8080        # or: npx serve .
# open http://localhost:8080/
```

## Tests

```bash
node --version                     # Node 18+ (tested on 22)
npm test                           # = node --test tests/*.test.mjs   (29 unit tests, no install needed)
pip install playwright && python3 -m playwright install chromium
python3 tests/e2e_smoke.py         # serves from a sub-path, visits all 37 screens on a 390px iPhone viewport
```

The unit tests cover the spec's acceptance criteria. That includes campaign day, the weekly templates and kindy times, and the evening engine's fallbacks. They also check idempotent generation, XP that can't be farmed, and hydration 400+500+250 = 1150 with undo giving 900. Fasting is tested at 19:45 → 11:45, including across the April DST change. The car example ($1,000 profit, 66.67% ROI, $100/h), the 100 g at $20/kg print cost, transfers and refunds without double counting, backup validation and Commander safety are tested too.

## Deploy to a NEW GitHub Pages site

1. Create a **new** repository, for example `p2027`. Don't reuse an existing household-app repo.
2. Copy the contents of this folder into the repo root. Commit and push to `main`.
3. In the repo, go to **Settings → Pages → Build and deployment**. Choose *Deploy from a branch*, then `main`, then `/ (root)`.
4. The site appears at `https://<username>.github.io/p2027/`.

**Base path:** every URL in the app is relative (`./`). It works at a sub-path like `/p2027/` or at a root domain without any changes, and the manifest `start_url`/`scope` are relative too.

**Updating:** after changing any file, bump `VERSION` in `sw.js`. Installed phones pick up the new version on the next launch, and you may need to close and reopen the app.

**Privacy of the repo:** the public code holds **generic defaults only**. Your name, children, weekly kindy pattern, pets and business names live in the private preset file (`*.private.preset.json`), which `.gitignore` excludes. Never commit backups or presets. On a free plan GitHub Pages sites are public even when the code is fine to publish, but your data is never in the repo. It only exists on your device.

## Install on iPhone

1. Open the GitHub Pages URL in **Safari**.
2. Tap Share, then **Add to Home Screen**, then Add.
3. Open **P2027** from the Home Screen. It runs full-screen and works offline after the first load.
4. In the app, go to **Settings → Data → Import preset file** and pick your private preset from Files.
5. Then go to **Settings → Data → Request persistent storage**.

Safari and the Home Screen app keep **separate storage**, so always use the installed app.

## Offline and platform limits

- The app shell is cached by the service worker, so everything works offline after the first visit.
- Timers are stored as timestamps and recomputed when the app resumes. Closing the app doesn't lose a running timer.
- **Background alarms aren't guaranteed.** iOS suspends closed web apps. OS notifications need permission and the installed app (iOS 16.4+), and they fire only while iOS lets the app run. Use the Clock app for anything critical.
- There's no Apple Health, bank, Shopify/Square or printer integration, so all of those are entered by hand.

## Data, privacy and backups

- Data is stored locally in IndexedDB. It isn't encrypted by default, it's tied to this device and browser, and the browser can evict it or you can clear it.
- There's no login, no telemetry, no trackers, no external AI and no network calls. A strict CSP blocks third-party requests.
- **Back up:** go to Settings → Data → Export backup and save the `.json` to Files or iCloud Drive. You can leave photos out of a backup for privacy. The app reminds you every 7 days by default.
- **Restore:** go to Settings → Data → Restore and pick a file. It's validated (app id, schema version, record ids, duplicates) and you get a preview of counts per collection before choosing **Merge** or **Replace all**. Nothing changes without confirmation.
- **CSV:** you can export any collection from Settings → Data, and most lists have a CSV button too.
- Schema migrations are versioned and non-destructive. They only add stores or fields and never delete data.

## Optional future cross-device sync

The app is local-only on purpose, and GitHub Pages **can't** sync. `js/core/db.js` defines the adapter interface the Store uses: `open, getAll, put, putMany, del, clear, batch, getKV, setKV`. To add sync, write a `RemoteAdapter` (or a local-plus-remote queue) that talks to a **private, authenticated** backend, then pass it to `new Store(adapter)` in `js/app.js`. See `docs/SYNC.md` for the requirements: per-user isolation, conflict handling by `updatedAt`, no public buckets, and no secrets in frontend code.
