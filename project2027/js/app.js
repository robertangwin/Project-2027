// PROJECT 2027 — bootstrap, router, shell, quick-add, reminders.
import { Store } from './core/store.js';
import { IDBAdapter, MemoryAdapter } from './core/db.js';
import { Actions } from './core/actions.js';
import { app } from './ui/ctx.js';
import { h, sheet, toast, formSheet, beep } from './ui/dom.js';
import { todayView } from './ui/views/today.js';
import { healthView } from './ui/views/health.js';
import { workView, txFields } from './ui/views/work.js';
import { lifeView, eventFields } from './ui/views/life.js';
import { progressView } from './ui/views/progress.js';
import { settingsView } from './ui/views/settings.js';
import { editRecord } from './ui/crud.js';
import { localMinutes, toMin, localDate } from './core/time.js';
import { neutralText, message } from './core/coach.js';
import { fluidTotals } from './core/calc.js';

const ROUTES = {
  today: { title: 'Mission Control', view: todayView, icon: '◎', label: 'Today' },
  health: { title: 'Health', view: healthView, icon: '✚', label: 'Health' },
  work: { title: 'Work & Money', view: workView, icon: '▣', label: 'Work' },
  life: { title: 'Life', view: lifeView, icon: '⌂', label: 'Life' },
  progress: { title: 'Progress', view: progressView, icon: '▲', label: 'Progress' },
  settings: { title: 'Settings', view: settingsView, icon: '⚙', label: 'Settings', hidden: true },
};

function parseRoute() {
  const raw = (location.hash || '#/today').replace(/^#\/?/, '');
  const [path, ...parts] = raw.split('/').filter(Boolean);
  return { path: ROUTES[path] ? path : 'today', parts };
}

let mainEl, titleEl, lastRenderKey = '', lastDay = '', pending = false, renderTimer = null;

function shell() {
  const root = document.getElementById('app');
  titleEl = h('div', { class: 'title' });
  const brand = h('div', { class: 'brand' });
  mainEl = h('main', { id: 'main', tabIndex: -1 });
  const nav = (cls) => Object.entries(ROUTES).filter(([, r]) => !r.hidden || cls === 'sidebar').map(([k, r]) => h('a', { href: `#/${k}`, 'data-route': k }, h('span', { class: 'ic', 'aria-hidden': 'true' }, r.icon), ' ', h('span', null, r.label)));
  root.replaceChildren(
    h('nav', { class: 'sidebar', 'aria-label': 'Main' }, h('div', { class: 'brand', style: { padding: '0 12px 14px' } }, h('b', null, 'PROJECT 2027'), h('div', { class: 'tiny' }, 'Command Centre')), nav('sidebar')),
    h('header', { class: 'topbar' }, h('div', { class: 'grow' }, brand, titleEl), h('button', { class: 'iconbtn', 'aria-label': 'Quick add', onclick: quickAdd, title: 'Quick add (N)', style: { fontSize: '26px', fontWeight: 300 } }, '+'), h('a', { class: 'iconbtn', href: '#/settings', 'aria-label': 'Settings', style: { textDecoration: 'none', color: 'inherit' } }, '⚙')),
    mainEl,
    h('nav', { class: 'tabbar', 'aria-label': 'Main' }, nav('tabbar')),
    h('button', { class: 'fab', 'aria-label': 'Quick add', onclick: quickAdd }, '+'),
  );
  app.ui.brandEl = brand;
}

function applyTheme() {
  const S = app.settings;
  document.documentElement.dataset.theme = S.theme;
  document.documentElement.dataset.motion = S.reducedMotion ? 'reduce' : '';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', S.theme === 'light' ? '#f1f0ec' : '#0a0b0c');
}

async function render() {
  if (document.querySelector('.scrim')) { pending = true; return; }
  pending = false;
  app.route = parseRoute();
  const r = ROUTES[app.route.path];
  applyTheme();
  const S = app.settings;
  app.ui.brandEl.replaceChildren(h('b', null, S.campaignName), ' · ', S.commander.profanity && S.commander.mode === 'military' ? S.tagline : S.taglineClean);
  titleEl.textContent = r.title;
  document.title = `${r.title} · ${S.campaignName}`;
  document.querySelectorAll('[data-route]').forEach((a) => a.setAttribute('aria-current', a.dataset.route === app.route.path ? 'page' : 'false'));
  const key = location.hash;
  const y = key === lastRenderKey ? window.scrollY : 0;
  app.ui.tick = null;
  const frag = h('div');
  try { await r.view(frag); } catch (e) { console.error(e); frag.append(h('div', { class: 'card bad' }, h('h3', null, 'Something went wrong'), h('pre', { class: 'small', style: { whiteSpace: 'pre-wrap' } }, String(e?.stack || e)), h('p', { class: 'small muted' }, 'Your data is safe. Export a backup from Settings → Data and report the error.'))); }
  mainEl.replaceChildren(...frag.childNodes);
  if (key !== lastRenderKey) { window.scrollTo(0, 0); } else window.scrollTo(0, y);
  lastRenderKey = key;
  lastDay = app.store.today();
}
app.render = () => { clearTimeout(renderTimer); renderTimer = setTimeout(render, 30); };

// Re-render deferred while a sheet was open
new MutationObserver(() => { if (pending && !document.querySelector('.scrim')) app.render(); }).observe(document.body, { childList: true });

function quickAdd() {
  const A = app.actions, st = app.store;
  const go = (fn) => () => { s.close(); setTimeout(fn, 60); };
  const Q = (icon, label, fn) => h('button', { class: 'btn', style: { flexDirection: 'column', height: '76px', gap: '2px' }, onclick: fn }, h('span', { style: { fontSize: '22px' } }, icon), h('span', { class: 'tiny' }, label));
  const fast = A.activeFast();
  const body = h('div', { class: 'grid g3' },
    Q('💧', '+250 mL', async () => { await A.addFluid(250); s.close(); toast('+250 mL'); }),
    Q('💧', '+500 mL', async () => { await A.addFluid(500); s.close(); toast('+500 mL'); }),
    Q('⏱️', fast ? 'End fast' : 'Start fast', async () => { fast ? await A.endFast() : await A.startFast(); s.close(); toast(fast ? 'Fast ended' : 'Fast started'); }),
    Q('🍽️', 'Log food', go(() => { app.ui.nutTab = 'today'; app.go('health/nutrition'); })),
    Q('🏋️', 'Workout', go(() => { app.ui.trTab = 'session'; app.go('health/training'); })),
    Q('📥', 'Inbox', go(() => formSheet('Capture to inbox', [{ key: 'title', label: 'What?', type: 'text', required: true }, { key: 'note', label: 'Note', type: 'text' }], {}, (v) => st.put('inbox', { ...v, status: 'open', kind: 'item', created: app.today })))),
    Q('💳', 'Expense', go(() => editRecord('transactions', txFields(), null, { title: 'Add transaction', defaults: { date: app.today, type: 'expense' } }))),
    Q('🛑', 'Want to buy', go(() => { app.ui.finTab = 'consider'; app.go('work/finance'); })),
    Q('📅', 'Event', go(() => editRecord('calendarEvents', eventFields(), null, { defaults: { date: app.today, type: 'appointment' } }))),
    Q('🧒', 'Family activity', go(() => app.go('life/family'))),
    Q('📚', 'Study', go(() => app.go('work/study'))),
    Q('🚗', 'Cars', go(() => app.go('work/cars'))),
  );
  const s = sheet('Quick add', body);
}

// ---------- reminders (in-app; OS notifications only when permitted) ----------
const notified = new Set();
async function notify(kind, arg, coachCtx) {
  const S = app.settings;
  const text = S.notifications.neutral ? neutralText(kind, arg) : (message(coachCtx, S.commander, String(Date.now())) || neutralText(kind, arg));
  toast(kind === 'block' ? `⏰ ${arg}` : text);
  beep('timer', S.commander.sound);
  if (!S.notifications.enabled || !('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) await reg.showNotification(app.settings.campaignName, { body: text, tag: kind + arg, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png' });
    else new Notification(app.settings.campaignName, { body: text });
  } catch { /* unsupported */ }
}
function checkReminders() {
  const S = app.settings, date = app.store.today();
  const now = localMinutes(app.store.now(), S.tz);
  if (S.notifications.blockStart) {
    for (const o of app.actions.dayOccurrences(date)) {
      const m = toMin(o.start);
      if (m == null || o.status !== 'scheduled') continue;
      const k = `b:${o.id}`;
      if (now >= m && now < m + 2 && !notified.has(k)) { notified.add(k); notify('block', o.title, o.cat === 'family' ? 'family' : 'idle'); }
    }
  }
  if (S.notifications.hydration) {
    const tot = fluidTotals(app.actions.fluidsOn(date)).total;
    for (const [t, ml] of S.hydrationMilestones) {
      const m = toMin(t), k = `h:${date}:${t}`;
      if (now >= m && now < m + 2 && tot < ml && !notified.has(k)) { notified.add(k); notify('hydration', '', 'hydration'); }
    }
  }
}

const stage = (s) => { window.__p27stage = s; };
// Some older Safari builds never answer an IndexedDB request; don't hang on a black screen.
const withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(what + ' did not respond')), ms))]);

async function boot() {
  stage('opening storage');
  let store = new Store(new IDBAdapter());
  try { await withTimeout(store.init(), 10000, 'Storage'); }
  catch (e) {
    console.error(e);
    stage('storage fallback');
    store = new Store(new MemoryAdapter()); // fresh store, so a late IndexedDB answer can't mix in
    await store.init();
    setTimeout(() => toast('⚠ Storage is not working on this device (' + (e && e.message || e) + '). Anything you enter now will NOT be saved. Close and reopen the app to try again.', { ms: 30000 }), 500);
  }
  app.store = store;
  stage('building screens');
  app.actions = new Actions(store);
  shell();
  store.on(() => app.render());
  window.addEventListener('hashchange', render);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
  document.addEventListener('keydown', (e) => { if (e.target.closest('input,textarea,select') || e.metaKey || e.ctrlKey) return; if (e.key === 'n') quickAdd(); const map = { 1: 'today', 2: 'health', 3: 'work', 4: 'life', 5: 'progress' }; if (map[e.key] && !document.querySelector('.scrim')) app.go(map[e.key]); });
  stage('drawing today');
  await render();
  stage('running');
  setInterval(() => { app.ui.tick?.(); if (app.store.today() !== lastDay) app.render(); }, 1000);
  setInterval(checkReminders, 30000);
  await app.actions.checkAchievements();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('SW registration failed', e));
  window.__app = app; // for debugging / tests
}
stage('code loaded');
boot().catch((e) => { console.error(e); if (window.__p27fail) window.__p27fail(e); else throw e; });
