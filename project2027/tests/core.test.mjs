import test from 'node:test';
import assert from 'node:assert/strict';
import { MemoryAdapter } from '../js/core/db.js';
import { Store } from '../js/core/store.js';
import { Actions } from '../js/core/actions.js';
import * as T from '../js/core/time.js';
import { buildDay, eveningCapacity, periodFor, tasksForDate, dayStats, independentPlay } from '../js/core/schedule.js';
import { selectEvening } from '../js/core/engine.js';
import { lifetimeXp, levelFor, rankFor, streak } from '../js/core/xp.js';
import * as C from '../js/core/calc.js';
import { makeSnapshot, validateSnapshot, previewImport, toCSV } from '../js/core/backup.js';
import { message, contextFor } from '../js/core/coach.js';
// Weekly childcare pattern used by the owner preset (kept out of public defaults).
const preset = { settings: { campaignStart: '2026-12-11', week: { mon: 'home', tue: 'home', wed: 'kindyFull', thu: 'kindyFull', fri: 'kindyShort', sat: 'home', sun: 'home' } } };

async function mk(nowIso = '2026-12-11T20:00:00+10:30', { withPreset = true } = {}) {
  let now = Date.parse(nowIso);
  const store = new Store(new MemoryAdapter(), { now: () => now });
  await store.init();
  if (withPreset) await store.saveSettings(preset.settings);
  const a = new Actions(store);
  return { store, a, setNow: (iso) => { now = Date.parse(iso); }, advance: (ms) => { now += ms; } };
}

// ---- 1. Fresh install ----
test('fresh install: baseline settings, no fake data, campaign day correct', async () => {
  const { store } = await mk('2026-12-11T20:00:00+10:30', { withPreset: false });
  assert.equal(store.settings.campaignStart, '2027-01-01');
  assert.equal(store.today(), '2026-12-11');
  assert.ok(T.campaignDay(store.settings.campaignStart, store.today()) < 1, 'before 1 Jan = training day');
  assert.equal(T.campaignDay('2027-01-01', '2027-01-01'), 1);
  assert.equal(store.all('transactions').length, 0);
  assert.equal(store.all('occurrences').length, 0);
  assert.equal(store.all('xpEvents').length, 0);
  assert.equal(store.settings.profile.targetWeightKg, null);
  assert.equal(store.settings.finance.emergencyTargetCents, null);
  assert.equal(store.all('accounts').every((a) => a.openingCents === null), true, 'balances unknown, not zero');
});

// ---- Time / DST ----
test('Adelaide timezone: DST-aware conversion, Monday weeks', () => {
  assert.equal(T.weekday('2026-12-14'), 0); // Monday
  assert.equal(T.weekStart('2026-12-17'), '2026-12-14');
  const summer = T.zonedTs('2027-01-10', '12:00');
  assert.equal(new Date(summer).toISOString(), '2027-01-10T01:30:00.000Z'); // +10:30 ACDT
  const winter = T.zonedTs('2027-06-10', '12:00');
  assert.equal(new Date(winter).toISOString(), '2027-06-10T02:30:00.000Z'); // +9:30 ACST
  assert.equal(T.localDate(Date.parse('2026-12-11T13:40:00Z')), '2026-12-12'); // after local midnight
});

// ---- 2. Templates ----
test('weekly templates: Monday home + study-first; kindy times; Sunday date; Saturday gaming', async () => {
  const { a, store } = await mk();
  const mon = a.plan('2026-12-14');
  assert.equal(mon.tplKey, 'home');
  assert.equal(independentPlay(mon.blocks), 120);
  const wed = a.plan('2026-12-16');
  assert.equal(wed.tplKey, 'kindyFull');
  assert.ok(wed.blocks.find((b) => b.start === '08:20' && b.end === '09:00'));
  assert.ok(wed.blocks.find((b) => b.start === '14:20' && b.end === '15:00'));
  assert.equal(independentPlay(wed.blocks), 105);
  const thu = a.plan('2026-12-17'); assert.equal(thu.tplKey, 'kindyFull');
  const fri = a.plan('2026-12-18');
  assert.equal(fri.tplKey, 'kindyShort');
  assert.ok(fri.blocks.find((b) => b.start === '11:20' && b.end === '12:00'));
  assert.equal(independentPlay(fri.blocks), 120);
  const sun = a.plan('2026-12-20');
  const date = sun.blocks.find((b) => b.id === 'e_date');
  assert.ok(date && date.protected && date.start === '19:30'); // 15-min workout + weekly review first
  const sat = a.plan('2026-12-19');
  assert.equal(sat.blocks.find((b) => b.id === 'e_mission').mission, 'gaming');
  // Monday study first (study available with work)
  await store.saveSettings({ availability: { study: 'available' } });
  await store.put('subjects', { id: 'sub1', name: 'Subject' });
  await store.put('assessments', { id: 'as1', subjectId: 'sub1', title: 'Essay', due: '2026-12-20', status: 'todo' });
  assert.equal(a.evening('2026-12-14').category, 'study');
  // Kindy holiday override uses home template for that date only
  await a.setOverride('2026-12-16', { flags: { kindyHoliday: true } });
  assert.equal(a.plan('2026-12-16').tplKey, 'home');
  assert.equal(a.plan('2026-12-23').tplKey, 'kindyFull');
});

test('evening capacity with the daily 15-min workout: 10.5h incl. gaming', async () => {
  const { store } = await mk();
  const cap = eveningCapacity(store.settings);
  assert.equal(cap.total, 630);
  assert.equal(cap.gaming, 105);
  assert.equal(cap.work, 525);
  // Rotation off: original schedule (7.5h incl. 1h gaming)
  await store.saveSettings({ training: { rotation: [] } });
  const old = eveningCapacity(store.settings);
  assert.equal(old.total, 450); assert.equal(old.gaming, 60);
});

test('workout rotation: next after last done, waits on missed days, 4-day cycle', async () => {
  const { a, store } = await mk();
  const d1 = '2027-01-01';
  assert.equal(a.workoutKeyFor(d1), 'chestTri');
  assert.equal(a.plan(d1).blocks.find((b) => b.id === 'e_strength').title, 'Workout: Chest & triceps');
  await a.ensureDay(d1);
  await a.setStatus(`blk:${d1}:e_strength`, 'complete');
  assert.equal(a.workoutKeyFor(d1), 'chestTri');
  assert.equal(a.workoutKeyFor('2027-01-02'), 'backBi');
  assert.equal(a.workoutKeyFor('2027-01-05'), 'backBi'); // missed days: still waiting
  await store.put('workouts', { id: 'w1', date: '2027-01-03', templateKey: 'backBi', name: 'Back & biceps', status: 'complete', startTs: 1, endTs: 2, sets: [] });
  assert.equal(a.workoutKeyFor('2027-01-04'), 'legs');
  await store.put('workouts', { id: 'w2', date: '2027-01-04', templateKey: 'legs', name: 'Legs', status: 'complete', startTs: 3, endTs: 4, sets: [] });
  await store.put('workouts', { id: 'w3', date: '2027-01-05', templateKey: 'core', name: 'Core', status: 'complete', startTs: 5, endTs: 6, sets: [] });
  assert.equal(a.workoutKeyFor('2027-01-06'), 'chestTri'); // wraps around
  const tpl = store.settings.workoutTemplates;
  for (const k of ['chestTri', 'backBi', 'legs', 'core']) assert.equal(tpl[k].exercises.length, 5);
  assert.ok(!tpl.upperA, 'old long routines removed');
});

test('daily 100% counts only the 5 core goals; extras are bonus', async () => {
  const { a, store } = await mk();
  const d = '2027-01-02';
  await a.ensureDay(d);
  let c = a.core(d);
  assert.equal(c.total, 5); assert.equal(c.complete, 0); assert.equal(c.pct, 0);
  // water
  await store.put('fluids', { id: 'f1', date: d, ts: 1, ml: a.fluidTarget(d), type: 'water' });
  // workout, evening task, bedtime
  await a.setStatus(`blk:${d}:e_strength`, 'complete');
  await a.setStatus(`blk:${d}:e_mission`, 'complete');
  const bed = a.dayOccurrences(d).find((o) => o.xpRule === 'bedtime');
  await a.setStatus(bed.id, 'complete');
  c = a.core(d);
  assert.equal(c.complete, 4, JSON.stringify(c.items));
  assert.equal(c.pct, 80);
  await a.setMorning(d, true); // one tap ticks the whole routine
  c = a.core(d);
  assert.equal(c.pct, 100);
  assert.ok(a.stats(d).pct < 100, 'all-actions % is still lower — the rest is bonus');
  assert.ok(a.s.get('xpEvents', `morning:${d}`), 'morning XP awarded once');
  await a.setMorning(d, false);
  assert.equal(a.core(d).items.find((i) => i.key === 'morning').state, 'open');
  await a.setMorning(d, true);
  // Illness excuses the workout instead of lowering the score
  const d2 = '2027-01-03';
  await a.setOverride(d2, { flags: { illness: true } });
  assert.equal(a.core(d2).items.find((i) => i.key === 'workout').state, 'excused');
  assert.equal(a.core(d2).eligible, 4);
  // Owner can drop a goal
  await store.saveSettings({ coreGoals: store.settings.coreGoals.map((g) => (g.key === 'morning' ? { ...g, enabled: false } : g)) });
  assert.equal(a.core(d).total, 4);
});

// ---- 3. Engine ----
test('evening engine: unavailable study → ready car; blocked car → third; unknown prompts; Sunday fixed', async () => {
  const { a, store } = await mk();
  const d = '2026-12-14'; // Monday: study, cars, personal
  let r = a.evening(d);
  assert.ok(r.prompts.includes('study'), 'unknown study prompts availability');
  await store.saveSettings({ availability: { study: 'unavailable', cars: 'available' } });
  await store.put('vehicles', { id: 'v1', label: 'Corolla', status: 'repair', purchaseCents: 100000 });
  await store.put('vehicleJobs', { id: 'j1', vehicleId: 'v1', title: 'Replace brake pads', status: 'todo' });
  r = a.evening(d);
  assert.equal(r.category, 'cars');
  assert.match(r.reasons.join(' '), /unavailable/);
  await store.patch('vehicleJobs', 'j1', { blocked: true, blockedReason: 'Awaiting parts' });
  r = a.evening(d);
  assert.equal(r.category, 'personal');
  assert.equal(r.candidates[1].status, 'blocked');
  const sun = a.evening('2026-12-20');
  assert.equal(sun.category, 'date');
  // Override of protected time is flagged, not silent
  await a.setOverride('2026-12-20', { eveningOverride: { category: 'study', reason: 'exam' } });
  const s2 = a.evening('2026-12-20');
  assert.ok(s2.warning && /protected/.test(s2.warning));
});

// ---- 4. Persistence & XP ----
test('task check persists, undo reverses XP, toggling cannot farm, regenerate is idempotent', async () => {
  const { a, store } = await mk('2026-12-14T05:20:00+10:30');
  const d = '2026-12-14';
  await a.ensureDay(d);
  const n1 = store.all('occurrences').length;
  await a.ensureDay(d); await a.ensureDay(d);
  assert.equal(store.all('occurrences').length, n1, 'no duplicate occurrences');
  const id = `blk:${d}:m_cardio`;
  await a.setStatus(id, 'complete');
  assert.equal(lifetimeXp(store.all('xpEvents')), 50);
  for (let i = 0; i < 5; i++) { await a.toggle(id); await a.toggle(id); }
  assert.equal(lifetimeXp(store.all('xpEvents')), 50, 'toggle farming prevented');
  await a.toggle(id); // uncheck
  assert.equal(lifetimeXp(store.all('xpEvents')), 0);
  // persistence across reload with same adapter
  await a.setStatus(id, 'complete');
  const s2 = new Store(store.adapter, { now: () => Date.parse('2026-12-14T06:00:00+10:30') });
  await s2.init();
  assert.equal(s2.get('occurrences', id).status, 'complete');
  assert.equal(lifetimeXp(s2.all('xpEvents')), 50);
});

test('excused rest is not penalised; N/A when no eligible tasks', async () => {
  const st = dayStats([{ status: 'complete' }, { status: 'excused' }, { status: 'deferred' }]);
  assert.equal(st.eligible, 1); assert.equal(st.pct, 100);
  assert.equal(dayStats([{ status: 'excused' }]).pct, null);
});

test('recurrence: weekly/monthly generate once; daily habits do not accumulate', async () => {
  const { a, store } = await mk('2026-12-14T08:00:00+10:30');
  const weekly = { id: 'tw', title: 'Weekly', freq: { type: 'weekly', days: [2] }, active: true, owner: 'mine', priority: 3 };
  const daily = { id: 'td', title: 'Daily', freq: { type: 'daily' }, active: true, owner: 'mine', priority: 3 };
  const monthly = { id: 'tm', title: 'Monthly', freq: { type: 'monthly' }, active: true, owner: 'mine', priority: 3 };
  await store.put('taskTemplates', weekly); await store.put('taskTemplates', daily); await store.put('taskTemplates', monthly);
  assert.equal(periodFor(weekly, '2026-12-15', store.settings), null, 'weekly shows from preferred day');
  for (const d of ['2026-12-16', '2026-12-17', '2026-12-18']) await a.ensureDay(d);
  const occ = store.all('occurrences').filter((o) => o.sourceId === 'tw');
  assert.equal(occ.length, 1, 'weekly once per week');
  assert.equal(store.all('occurrences').filter((o) => o.sourceId === 'tm').length, 1, 'monthly once');
  // daily: three days missed, then on day 4 only today's appears
  const t4 = tasksForDate([daily], '2026-12-19', store.settings, (id) => store.get('occurrences', id));
  assert.equal(t4.length, 1);
});

test('no fabricated history before first use', async () => {
  const { a, store } = await mk('2026-12-14T08:00:00+10:30');
  const r = await a.ensureDay('2026-12-11');
  assert.equal(store.settings.firstUseDate, '2026-12-14');
  assert.equal(r.length, 0);
});

// ---- 5. Hydration ----
test('hydration: 400+500+250 = 1150; undo = 900; edit/reload preserved; new day separate', async () => {
  const { a, store, setNow } = await mk('2026-12-14T09:00:00+10:30');
  await a.addFluid(400); await a.addFluid(500); await a.addFluid(250);
  const tot = () => C.fluidTotals(a.fluidsOn('2026-12-14')).total;
  assert.equal(tot(), 1150);
  await a.undoFluid('2026-12-14');
  assert.equal(tot(), 900);
  const first = a.fluidsOn('2026-12-14')[0];
  await a.editFluid(first.id, { ml: 300 });
  assert.equal(tot(), 800);
  const s2 = new Store(store.adapter, { now: () => Date.parse('2026-12-14T10:00:00+10:30') }); await s2.init();
  assert.equal(C.fluidTotals(new Actions(s2).fluidsOn('2026-12-14')).total, 800);
  setNow('2026-12-15T06:00:00+10:30');
  await a.addFluid(400);
  assert.equal(C.fluidTotals(a.fluidsOn('2026-12-15')).total, 400);
  assert.equal(tot(), 800, 'prior day retained');
});

test('hydration XP once at target, none for excess, reversed if edited below', async () => {
  const { a, store } = await mk('2026-12-14T09:00:00+10:30');
  await a.addFluid(2600); await a.addFluid(1000);
  assert.equal(lifetimeXp(store.all('xpEvents')), 30);
  await a.undoFluid('2026-12-14'); await a.undoFluid('2026-12-14');
  assert.equal(lifetimeXp(store.all('xpEvents')), 0);
});

// ---- 6. Fasting ----
test('fasting: 19:45 → 11:45 next day (16h); later start shifts; early end allowed; DST elapsed real', async () => {
  const { a, store, setNow } = await mk('2026-12-14T19:45:00+10:30');
  const w = a.plannedFastWindow('2026-12-14');
  assert.equal(T.localTime(w.end), '11:45'); assert.equal(w.hours, 16);
  // Friday: first meal 12:00
  assert.equal(a.plannedFastWindow('2026-12-17').endLocal, '12:00');
  const f = await a.startFast(Date.parse('2026-12-14T20:30:00+10:30'), 16);
  const st = C.fastState(f, Date.parse('2026-12-15T11:45:00+10:30'));
  assert.equal(Math.round(st.remaining / 60000), 45);
  assert.equal(T.localTime(st.plannedEndTs), '12:30');
  setNow('2026-12-15T09:00:00+10:30');
  const ended = await a.endFast();
  assert.ok(ended.endTs < st.plannedEndTs);
  assert.equal(store.all('xpEvents').length, 0, 'no reward for fasting duration');
  // DST end (first Sunday in April 2027: 03:00 ACDT -> 02:00 ACST): 19:45 Sat -> 11:45 Sun = 17h real
  const dst = a.plannedFastWindow('2027-04-03');
  assert.equal(dst.hours, 17);
});

// ---- 7. Nutrition / training ----
test('recipe yield and macros; daily totals; progression only with data', () => {
  const foods = [{ id: 'f1', per100: { kcal: 165, protein: 31, carbs: 0, fat: 3.6 } }, { id: 'f2', per100: { kcal: 77, protein: 2, carbs: 17, fat: 0.1 } }];
  const r = C.recipeTotals({ ingredients: [{ foodId: 'f1', grams: 1000 }, { foodId: 'f2', grams: 1000 }], yieldServings: 5 }, foods);
  assert.equal(Math.round(r.total.kcal), 2420);
  assert.equal(Math.round(r.perServe.protein), 66);
  assert.equal(C.recipeTotals({ ingredients: [] }, foods).unknown, true);
  const d = C.foodDayTotals([{ kcal: 500, protein: 50 }, { kcal: 600, protein: 45 }]);
  assert.equal(d.protein, 95);
  const ex = { sets: 3, repMax: 12, unit: 'reps' };
  assert.equal(C.progressionSuggestion(ex, [], 2).action, 'hold');
  const top = [1, 2, 3].map(() => ({ done: true, reps: 12, load: 20 }));
  assert.equal(C.progressionSuggestion(ex, top, 2).load, 22);
  assert.equal(C.progressionSuggestion(ex, [...top.slice(0, 2), { done: true, reps: 10, load: 20 }], 2).action, 'hold');
});

// ---- 8. Cars / business ----
test('car: $1000 + $500 expenses, sold $2500, 10h → $1000 profit, 66.67% ROI, $100/h', () => {
  const v = { id: 'v', purchaseCents: 100000, status: 'listed', plannedSaleCents: 250000, manualHours: 10 };
  const ex = [{ vehicleId: 'v', cents: 50000 }];
  const before = C.vehicleFinancials(v, ex, []);
  assert.equal(before.profit, null, 'no realised profit before sale');
  assert.equal(before.expectedProfit, 100000);
  const after = C.vehicleFinancials({ ...v, status: 'sold', saleCents: 250000 }, ex, []);
  assert.equal(after.profit, 100000);
  assert.equal(Math.round(after.roi * 10000) / 100, 66.67);
  assert.equal(after.perHour, 10000);
  assert.equal(C.vehicleFinancials({ ...v, manualHours: 0, status: 'sold', saleCents: 250000 }, ex, []).perHour, null);
});

test('car sale XP once per vehicle', async () => {
  const { a, store } = await mk();
  await store.put('vehicles', { id: 'v1', purchaseCents: 100000, status: 'listed' });
  await a.markVehicleSold('v1', 250000, '2026-12-11');
  await a.markVehicleSold('v1', 250000, '2026-12-11');
  assert.equal(lifetimeXp(store.all('xpEvents')), 300);
});

test('print: 100 g at $20/kg = $2.00 material', () => {
  assert.equal(C.materialCents(100, 2000), 200);
  assert.equal(C.electricityCents(1.5, 30), 45);
  assert.equal(C.electricityCents(1.5, null), null);
});

test('finance: transfer and refund do not double count', () => {
  const accts = [{ id: 'a', openingCents: 100000 }, { id: 'b', openingCents: 0 }, { id: 'c', openingCents: null }];
  const txs = [
    { date: '2026-12-11', type: 'income', cents: 50000, accountId: 'a' },
    { date: '2026-12-11', type: 'expense', cents: 20000, accountId: 'a', category: 'Groceries' },
    { date: '2026-12-12', type: 'refund', cents: 5000, accountId: 'a', category: 'Groceries' },
    { date: '2026-12-12', type: 'transfer', cents: 30000, accountId: 'a', toAccountId: 'b' },
  ];
  const cf = C.cashflow(txs);
  assert.equal(cf.income, 50000); assert.equal(cf.expenses, 20000); assert.equal(cf.netSpend, 15000); assert.equal(cf.byCat.Groceries, 15000);
  const bal = C.accountBalances(accts, txs);
  assert.equal(bal.a, 105000); assert.equal(bal.b, 30000); assert.equal(bal.c, null, 'unknown stays unknown');
  assert.equal(C.nextBillDate({ nextDue: '2026-11-30', freq: 'monthly' }, '2026-12-11'), '2026-12-30');
});

// ---- 9. Household preset preview ----
test('household partner-working preset adds tasks without duplicating records', async () => {
  const { a, store } = await mk('2026-12-17T08:00:00+10:30');
  const before = a.todaysTasks('2026-12-17').length;
  await store.saveSettings({ householdPreset: 'partnerWorking' });
  await store.put('taskTemplates', { ...store.all('taskTemplates').find((t) => t.preset === 'partnerWorking' && t.freq.type === 'daily'), active: true });
  const after = a.todaysTasks('2026-12-17').length;
  assert.ok(after > before);
  await a.ensureDay('2026-12-17'); await a.ensureDay('2026-12-17');
  const ids = store.all('occurrences').map((o) => o.id);
  assert.equal(new Set(ids).size, ids.length);
});

// ---- 10. Completion reflected once ----
test('workout completion awards strength once even if block also checked', async () => {
  const { a, store } = await mk('2026-12-14T19:30:00+10:30');
  await a.ensureDay('2026-12-14');
  await store.put('workouts', { id: 'w1', date: '2026-12-14', name: 'Upper A', sets: [], status: 'active' });
  await a.completeWorkout('w1');
  await a.setStatus('blk:2026-12-14:e_strength', 'complete');
  assert.equal(store.all('xpEvents').filter((e) => e.rule === 'strength' && !e.reversed).length, 1);
});

test('morning routine milestone awarded once when all morning blocks done; early wake excuses non-essentials', async () => {
  const { a, store } = await mk('2026-12-14T06:50:00+10:30');
  await a.setOverride('2026-12-14', { flags: { earlyWake: true } });
  const morning = a.dayOccurrences('2026-12-14').filter((o) => o.section === 'morning');
  assert.ok(morning.some((o) => o.status === 'excused'));
  for (const o of morning.filter((o) => o.status !== 'excused')) await a.setStatus(o.id, 'complete');
  assert.ok(store.get('xpEvents', 'morning:2026-12-14') && !store.get('xpEvents', 'morning:2026-12-14').reversed);
});

test('reschedule marks original deferred (compliant) and creates one-off', async () => {
  const { a, store } = await mk('2026-12-14T10:00:00+10:30');
  await a.ensureDay('2026-12-14');
  const id = 'blk:2026-12-14:m_review';
  await a.reschedule(id, '2026-12-15', '14:30', 'Appointment ran late');
  assert.equal(store.get('occurrences', id).status, 'deferred');
  const t = a.todaysTasks('2026-12-15').find((t) => t.template.fromOcc === id);
  assert.ok(t);
});

// ---- Levels / streak ----
test('levels, ranks, streaks respect excused days', () => {
  assert.equal(levelFor(0), 1); assert.equal(levelFor(4999), 5); assert.equal(rankFor(5), 'Private'); assert.equal(rankFor(100), 'General');
  const hit = new Set(['2026-12-11', '2026-12-12', '2026-12-14']);
  assert.equal(streak('2026-12-14', '2026-12-11', (d) => hit.has(d), (d) => d === '2026-12-13'), 3);
});

// ---- 11. Backup ----
test('backup export/validate/preview/restore and photo exclusion', async () => {
  const { a, store } = await mk();
  await a.addFluid(500);
  await store.put('attachments', { id: 'p1', dataUrl: 'data:image/png;base64,AAA' });
  const snap = makeSnapshot(store);
  assert.equal(validateSnapshot(JSON.parse(JSON.stringify(snap))).ok, true);
  assert.equal(makeSnapshot(store, { includePhotos: false }).collections.attachments.length, 0);
  assert.equal(validateSnapshot({ app: 'other' }).ok, false);
  assert.equal(validateSnapshot({ ...snap, schemaVersion: 999 }).ok, false);
  const { store: s2 } = await mk();
  const prev = previewImport(s2, snap);
  assert.ok(prev.find((r) => r.coll === 'fluids').new === 1);
  await s2.replaceAll(snap);
  assert.equal(s2.all('fluids').length, 1);
  assert.ok(toCSV([{ a: 1, b: 'x,y' }]).includes('"x,y"'));
});

// ---- 12. Coach safety ----
test('coach: safety overrides intensity; profanity toggle; off mode', () => {
  assert.equal(contextFor({ illness: true, current: { workout: true } }), 'illness');
  const p = message('procrastinating', { mode: 'military', profanity: true }, 'x');
  const c = message('procrastinating', { mode: 'military', profanity: false }, 'x');
  assert.ok(!/fuck/i.test(c));
  assert.ok(typeof p === 'string');
  assert.equal(message('idle', { mode: 'off' }), null);
});

test('body metrics informational: BMI 25.7, Mifflin ≈ 1803', () => {
  assert.equal(Math.round(C.bmi(85, 182) * 10) / 10, 25.7);
  assert.equal(Math.round(C.mifflin(85, 182, 38)), 1803);
  assert.equal(C.macroKcal(170, 247, 70), 2298);
});

test('first day: blocks before first open are N/A, not missed; not-yet-due periodic tasks excluded', async () => {
  const { a } = await mk('2026-12-11T20:00:00+10:30');
  await a.ensureDay('2026-12-11');
  const occ = a.dayOccurrences('2026-12-11');
  const morning = occ.find((o) => o.id.endsWith(':m_wake'));
  assert.equal(morning.status, 'na');
  const evening = occ.find((o) => o.id.endsWith(':e_prep'));
  assert.equal(evening.status, 'scheduled');
  const st = a.stats('2026-12-11');
  const monthly = occ.filter((o) => o.kind === 'task' && o.due > '2026-12-11');
  assert.ok(monthly.length > 0);
  assert.ok(st.eligible < occ.length - monthly.length + 1, 'not-yet-due periodic tasks not in denominator');
});

test('training days: XP before Day 1 recorded but excluded from rank/trophies by default', async () => {
  const { a, store, setNow } = await mk('2026-12-28T09:00:00+10:30', { withPreset: false });
  await a.addFluid(2600);
  const ev = store.all('xpEvents');
  assert.equal(ev[0].training, true);
  const X = await import('../js/core/xp.js');
  assert.equal(X.lifetimeXp(ev), 0);
  assert.equal(X.trainingXp(ev), 30);
  assert.equal(X.allXp(ev), 30);
  setNow('2027-01-01T09:00:00+10:30');
  await a.addFluid(2600);
  assert.equal(X.lifetimeXp(store.all('xpEvents')), 30, 'Day 1 XP counts');
  await store.saveSettings({ countTrainingXp: true });
  assert.equal(X.lifetimeXp(store.all('xpEvents')), 60, 'toggle counts training XP');
});

test('migration: old 11 Dec start moves to 1 Jan once, with new review dates', async () => {
  const ad = new MemoryAdapter(); await ad.open();
  await ad.setKV('settings', { campaignStart: '2026-12-11', firstUseDate: '2026-12-11', reviewDates: [{ date: '2026-12-20', label: 'First review' }] });
  const s = new Store(ad, { now: () => Date.parse('2026-12-28T09:00:00+10:30') }); await s.init();
  assert.equal(s.settings.campaignStart, '2027-01-01');
  assert.equal(s.settings.reviewDates[0].date, '2027-01-10');
  assert.equal(T.daysBetween('2027-01-01', s.settings.reviewDates[1].date), 30);
  assert.equal(T.daysBetween('2027-01-01', s.settings.reviewDates[2].date), 100);
  await s.saveSettings({ campaignStart: '2026-12-11' }); // owner deliberately sets it back
  const s2 = new Store(ad, { now: () => Date.now() }); await s2.init();
  assert.equal(s2.settings.campaignStart, '2026-12-11', 'migration runs only once');
});

test('calendar export: weekly recurring events with alerts, Adelaide timezone', async () => {
  const { store } = await mk('2026-12-28T09:00:00+10:30');
  const { buildIcs } = await import('../js/core/ics.js');
  const { text, count } = buildIcs(store.settings, { mode: 'key', startDate: '2027-01-01' });
  assert.ok(count > 20);
  assert.match(text, /BEGIN:VTIMEZONE\r\nTZID:Australia\/Adelaide/);
  assert.match(text, /DTSTART;TZID=Australia\/Adelaide:20270106T082000\r\nDTEND;TZID=Australia\/Adelaide:20270106T090000\r\nRRULE:FREQ=WEEKLY;BYDAY=WE/, 'Wed drop-off');
  assert.equal((text.match(/BEGIN:VEVENT/g) || []).length, (text.match(/BEGIN:VALARM/g) || []).length);
  const neutral = buildIcs(store.settings, { mode: 'all', neutral: true, startDate: '2027-01-01' }).text;
  assert.ok(!/fuck/i.test(neutral));
});

test('every default exercise has a how-to demo; renamed exercises still match by name', async () => {
  const { moveFor, MOVES } = await import('../js/ui/moves.js');
  const { defaultWorkouts } = await import('../js/core/defaults.js');
  for (const w of Object.values(defaultWorkouts())) for (const e of w.exercises) {
    const k = moveFor(e);
    assert.ok(k && MOVES[k] && MOVES[k].cue, `${e.name} has a demo`);
    assert.equal(MOVES[k].frames.length, 2);
  }
  assert.equal(moveFor({ id: 'x', name: 'Incline push-ups' }), 'pushup');
  assert.equal(moveFor({ id: 'x', name: 'Rear delt fly' }), 'reverseFly');
  assert.equal(moveFor({ id: 'bb4', name: 'Zottman curl' }), 'curl');
  assert.equal(moveFor({ id: 'x', name: 'Something new' }), null);
});
