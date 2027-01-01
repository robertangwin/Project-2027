// Domain actions: everything that changes state goes through here so the rules
// (idempotent generation, XP uniqueness, linked writes) live in one tested place.
import { buildDay, tasksForDate, dayStats, occIdFor, periodFor, rotationKeyFor, coreStats } from './schedule.js';
import { selectEvening } from './engine.js';
import { award, reverse, evaluateAchievements, countRule, activeEvents, setCountTraining } from './xp.js';
import { MISSION_TYPES } from './defaults.js';
import { fluidTotals, foodDayTotals, vehicleFinancials, bizSummary } from './calc.js';
import { addDays, localDate, zonedTs, toMin, localMinutes } from './time.js';
import { uid } from './store.js';

export class Actions {
  constructor(store) { this.s = store; setCountTraining(store.settings?.countTrainingXp); store.on(() => setCountTraining(store.settings?.countTrainingXp)); }
  get settings() { return this.s.settings; }

  engineData() {
    const s = this.s;
    return { assessments: s.all('assessments'), vehicles: s.all('vehicles'), vehicleJobs: s.all('vehicleJobs'), orders: s.all('orders'), printJobs: s.all('printJobs'), projects: s.all('projects') };
  }
  override(date) { return this.s.get('dayOverrides', date) || null; }
  async setOverride(date, changes) {
    const ex = this.override(date) || { id: date, date, flags: {}, removedBlocks: [], blockEdits: {}, extraBlocks: [], missionMarks: {} };
    const next = { ...ex, ...changes, flags: { ...ex.flags, ...(changes.flags || {}) }, missionMarks: { ...ex.missionMarks, ...(changes.missionMarks || {}) } };
    await this.s.put('dayOverrides', next);
    await this.ensureDay(date);
    return next;
  }

  evening(date) { return selectEvening(date, this.settings, this.engineData(), this.override(date) || {}); }

  plan(date) {
    const override = this.override(date);
    const events = this.s.all('calendarEvents').filter((e) => e.date === date || (e.recurYearly && e.date?.slice(5) === date.slice(5)));
    const selection = this.evening(date);
    return buildDay(date, this.settings, { override, events, selection, workoutKey: this.workoutKeyFor(date) });
  }

  /** Completed workouts as { date, key, ts }, from logged sessions and ticked workout blocks. */
  workoutHistory() {
    const out = this.s.where('workouts', (w) => w.status === 'complete' && w.templateKey).map((w) => ({ date: w.date, key: w.templateKey, ts: w.endTs || w.startTs || 0 }));
    for (const o of this.s.where('occurrences', (o) => o.kind === 'block' && o.sourceId === 'e_strength' && o.status === 'complete' && o.workout)) out.push({ date: o.date, key: o.workout, ts: o.completedAt || 0 });
    return out;
  }
  /** Today's workout from the rotation (null when the rotation is switched off). */
  workoutKeyFor(date) { return rotationKeyFor(date, this.settings, this.workoutHistory()); }

  /** The day's 100%: only the owner's chosen core goals count. Everything else is bonus. */
  core(date) {
    const occ = (id) => this.s.get('occurrences', `blk:${date}:${id}`);
    const fromOcc = (o) => (!o ? null : o.status === 'complete' ? 'done' : ['excused', 'na', 'deferred'].includes(o.status) ? 'excused' : 'open');
    const occs = this.dayOccurrences(date);
    const facts = {};
    facts.water = fluidTotals(this.fluidsOn(date)).total >= this.fluidTarget(date) ? 'done' : 'open';
    const wo = occ('e_strength');
    facts.workout = this.s.where('workouts', (w) => w.date === date && w.status === 'complete').length ? 'done' : (fromOcc(wo) || 'open');
    const morning = occs.filter((o) => o.kind === 'block' && o.section === 'morning');
    const mRel = morning.filter((o) => !['excused', 'na', 'deferred'].includes(o.status));
    facts.morning = morning.length && !mRel.length ? 'excused' : mRel.length && mRel.every((o) => o.status === 'complete') ? 'done' : 'open';
    facts.evening = fromOcc(occ('e_mission') || occ('e_date')) || 'open';
    const bed = occs.find((o) => o.kind === 'block' && o.xpRule === 'bedtime');
    facts.bedtime = bed ? fromOcc(bed) : 'excused';
    const c = coreStats(this.settings.coreGoals || [], facts);
    const all = this.stats(date);
    c.bonus = Math.max(0, all.complete - c.complete);
    c.all = all;
    return c;
  }

  /** Idempotently materialise today's occurrences. Never generates days before first use. */
  async ensureDay(date) {
    if (this.settings.firstUseDate && date < this.settings.firstUseDate) return [];
    const plan = this.plan(date);
    const S = this.settings;
    const firstMin = date === S.firstUseDate && S.firstUseTs ? localMinutes(S.firstUseTs, S.tz) : null;
    for (const b of plan.blocks) {
      if (b.checkable === false) continue;
      // First day: blocks that ended before the app was first opened are not applicable (no fake misses).
      if (firstMin != null && b.endMin <= firstMin && !b.autoStatus) b.autoStatus = { status: 'na', reason: 'Before first use' };
      const ex = this.s.get('occurrences', b.occId);
      const base = { id: b.occId, date, kind: 'block', sourceId: b.id, title: b.title, cat: b.cat, start: b.start, end: b.end, durMin: b.durMin, section: b.section, xpRule: b.xp || null, mission: b.mission || null, workout: b.workout || null, protected: !!b.protected };
      if (!ex) await this.s.put('occurrences', { ...base, status: b.autoStatus?.status || 'scheduled', reason: b.autoStatus?.reason || '' }, { silent: true });
      else {
        // keep user status; refresh title/time (template edits apply to future, not history of completed)
        const upd = ex.status === 'complete' ? {} : { title: base.title, start: base.start, end: base.end, durMin: base.durMin, cat: base.cat, mission: base.mission, workout: base.workout };
        if (b.autoStatus && ex.status === 'scheduled') Object.assign(upd, { status: b.autoStatus.status, reason: b.autoStatus.reason });
        if (!b.autoStatus && ex.status === 'excused' && ex.autoExcused) Object.assign(upd, { status: 'scheduled', reason: '' });
        if (Object.keys(upd).length) await this.s.put('occurrences', { ...ex, ...upd, autoExcused: b.autoStatus ? true : ex.autoExcused }, { silent: true });
      }
    }
    // Remove generated-but-untouched block occurrences that no longer exist in the plan (e.g. template edited today)
    const planIds = new Set(plan.blocks.map((b) => b.occId));
    for (const o of this.s.where('occurrences', (o) => o.date === date && o.kind === 'block' && !planIds.has(o.id) && o.status === 'scheduled' && !o.elapsedMs)) await this.s.remove('occurrences', o.id);
    const tasks = tasksForDate(this.s.all('taskTemplates'), date, this.settings, (id) => this.s.get('occurrences', id));
    for (const t of tasks) {
      if (t.isCarry) continue;
      const ex = this.s.get('occurrences', t.occId);
      // An open period task "lives" on the latest day it is shown, so it counts on its due/overdue day, not the day it first appeared.
      if (ex) { if (ex.date < date && ['scheduled', 'active', 'overdue'].includes(ex.status)) await this.s.put('occurrences', { ...ex, date, due: t.period.due }, { silent: true }); continue; }
      await this.s.ensure('occurrences', { id: t.occId, date, kind: 'task', sourceId: t.template.id, title: t.template.title, cat: t.template.cat || 'household', durMin: t.template.effortMin || 0, periodKey: t.period.key, due: t.period.due, status: 'scheduled', xpRule: t.template.xp || t.template.xpRule || 'chore', start: t.template.time || null });
    }
    return this.dayOccurrences(date);
  }

  dayOccurrences(date) {
    return this.s.where('occurrences', (o) => o.date === date).sort((a, b) => (a.start || '99') < (b.start || '99') ? -1 : 1);
  }
  /** Open recurring tasks visible today (includes carried items from earlier periods). */
  todaysTasks(date) {
    return tasksForDate(this.s.all('taskTemplates'), date, this.settings, (id) => this.s.get('occurrences', id))
      .map((t) => ({ ...t, occ: this.s.get('occurrences', t.occId) }));
  }

  /** Daily execution: periodic tasks only count once due (or if completed that day). */
  static countable(o) { return !(o.kind === 'task' && o.due && o.due > o.date && o.status !== 'complete'); }
  stats(date) { return dayStats(this.dayOccurrences(date).filter(Actions.countable)); }

  xpKeyFor(o) {
    if (o.workout) return { key: `strength:${o.date}`, rule: 'strength' };
    if (o.mission) {
      const m = MISSION_TYPES[o.mission];
      return m?.xp ? { key: `mission:${o.date}`, rule: m.xp } : null;
    }
    if (!o.xpRule) return null;
    if (o.kind === 'task') return { key: `task:${o.id}`, rule: o.xpRule };
    return { key: `${o.xpRule}:${o.date}`, rule: o.xpRule };
  }

  async setStatus(occId, status, reason = '') {
    const o = this.s.get('occurrences', occId);
    if (!o) throw new Error('No occurrence ' + occId);
    const ts = this.s.now();
    const upd = { ...o, status, reason, autoExcused: false };
    if (status === 'complete') upd.completedAt = ts; else upd.completedAt = null;
    if (o.timerStartTs && status !== 'active') { upd.elapsedMs = (o.elapsedMs || 0) + (ts - o.timerStartTs); upd.timerStartTs = null; }
    await this.s.put('occurrences', upd);
    const k = this.xpKeyFor(upd);
    if (k) {
      if (status === 'complete') await award(this.s, k.key, k.rule, { date: o.date, label: o.title, source: occId });
      else await reverse(this.s, k.key);
    }
    if (o.section === 'morning') await this.checkMorning(o.date);
    await this.checkAchievements();
    return upd;
  }
  async toggle(occId) {
    const o = this.s.get('occurrences', occId);
    return this.setStatus(occId, o.status === 'complete' ? 'scheduled' : 'complete');
  }
  /** One tap for the whole morning routine: ticks every open morning block (or un-ticks them all). */
  async setMorning(date, done) {
    await this.ensureDay(date);
    for (const o of this.dayOccurrences(date).filter((x) => x.kind === 'block' && x.section === 'morning')) {
      if (done && !['complete', 'excused', 'na', 'deferred'].includes(o.status)) await this.setStatus(o.id, 'complete');
      if (!done && o.status === 'complete') await this.setStatus(o.id, 'scheduled');
    }
  }
  async checkMorning(date) {
    const m = this.dayOccurrences(date).filter((o) => o.section === 'morning' && o.kind === 'block');
    const relevant = m.filter((o) => !['excused', 'na', 'deferred'].includes(o.status));
    const done = relevant.length > 0 && relevant.every((o) => o.status === 'complete');
    if (done) await award(this.s, `morning:${date}`, 'morning', { date });
    else await reverse(this.s, `morning:${date}`);
  }

  async startTimer(occId) {
    const o = this.s.get('occurrences', occId);
    if (o.timerStartTs) return o;
    return this.s.put('occurrences', { ...o, timerStartTs: this.s.now(), status: o.status === 'complete' ? o.status : 'active', startedAt: o.startedAt || this.s.now() });
  }
  async stopTimer(occId) {
    const o = this.s.get('occurrences', occId);
    if (!o.timerStartTs) return o;
    return this.s.put('occurrences', { ...o, elapsedMs: (o.elapsedMs || 0) + (this.s.now() - o.timerStartTs), timerStartTs: null, status: o.status === 'active' ? 'scheduled' : o.status });
  }

  /** Reschedule: original marked 'deferred' (compliant change), a one-off task is created on the target date. */
  async reschedule(occId, toDate, toTime, reason) {
    const o = this.s.get('occurrences', occId);
    const tpl = { id: 'once_' + uid(), title: o.title, cat: o.cat, area: 'personal', freq: { type: 'once', date: toDate }, time: toTime || null, priority: 2, effortMin: o.durMin || 15, owner: 'mine', active: true, xpRule: o.xpRule || 'block', carry: 'rollForward', notes: `Rescheduled from ${o.date}${reason ? ': ' + reason : ''}`, fromOcc: occId };
    await this.s.batch([{ coll: 'taskTemplates', put: tpl }, { coll: 'occurrences', put: { ...o, status: 'deferred', reason: reason || 'Rescheduled', deferredTo: toDate } }]);
    const k = this.xpKeyFor(o); if (k) await reverse(this.s, k.key, 'rescheduled');
    if (toDate === this.s.today()) await this.ensureDay(toDate);
    return tpl;
  }

  // ---------- Hydration ----------
  fluidTarget(date) { return this.settings.fluidOverrides?.[date] ?? this.settings.targets.fluidMl; }
  fluidsOn(date) { return this.s.where('fluids', (f) => f.date === date).sort((a, b) => a.ts - b.ts); }
  async addFluid(ml, type = 'water', ts = this.s.now()) {
    const date = localDate(ts, this.settings.tz);
    const seq = this.s.all('fluids').reduce((m, f) => Math.max(m, f.seq || 0), 0) + 1;
    const r = await this.s.put('fluids', { date, ts, ml: Math.round(ml), type, seq });
    await this.checkHydration(date);
    return r;
  }
  async undoFluid(date = this.s.today()) {
    const list = this.fluidsOn(date);
    const last = list.sort((a, b) => (b.seq || 0) - (a.seq || 0) || b.createdAt - a.createdAt)[0];
    if (!last) return null;
    await this.s.remove('fluids', last.id);
    await this.checkHydration(date);
    return last;
  }
  async editFluid(id, changes) { const r = await this.s.patch('fluids', id, changes); await this.checkHydration(r.date); return r; }
  async deleteFluid(id) { const r = this.s.get('fluids', id); await this.s.remove('fluids', id); await this.checkHydration(r.date); }
  async checkHydration(date) {
    const t = fluidTotals(this.fluidsOn(date)).total;
    if (t >= this.fluidTarget(date)) await award(this.s, `hydration:${date}`, 'hydration', { date });
    else await reverse(this.s, `hydration:${date}`, 'below target after edit');
    await this.checkAchievements();
  }

  // ---------- Nutrition ----------
  foodOn(date) { return this.s.where('foodEntries', (f) => f.date === date); }
  async addFood(entry) { const r = await this.s.put('foodEntries', entry); await this.checkNutrition(entry.date); return r; }
  async deleteFood(id) { const r = this.s.get('foodEntries', id); await this.s.remove('foodEntries', id); await this.checkNutrition(r.date); }
  async checkNutrition(date) {
    const t = foodDayTotals(this.foodOn(date));
    if (this.settings.targets.protein && t.protein >= this.settings.targets.protein) await award(this.s, `nutrition:${date}`, 'nutrition', { date });
    else await reverse(this.s, `nutrition:${date}`);
  }

  // ---------- Fasting ----------
  activeFast() { return this.s.where('fasts', (f) => !f.endTs).sort((a, b) => b.startTs - a.startTs)[0] || null; }
  async startFast(startTs = this.s.now(), plannedHours = this.settings.targets.fastHours) {
    const a = this.activeFast();
    if (a) return a;
    return this.s.put('fasts', { startTs, plannedHours, date: localDate(startTs, this.settings.tz) });
  }
  async endFast(endTs = this.s.now()) { const a = this.activeFast(); if (!a) return null; return this.s.put('fasts', { ...a, endTs }); }
  /** Planned fast starting at local time on date (e.g. 19:45) — real elapsed time, DST-safe. */
  plannedFastWindow(date) {
    const f = this.settings.fasting;
    const start = zonedTs(date, f.plannedStart, this.settings.tz);
    const nextDay = addDays(date, 1);
    const fri = new Date(Date.parse(nextDay + 'T00:00:00Z')).getUTCDay() === 5;
    const endLocal = fri && f.fridayFirstMeal ? f.fridayFirstMeal : f.plannedEnd;
    const end = zonedTs(nextDay, endLocal, this.settings.tz);
    return { start, end, hours: (end - start) / 3600000, endLocal };
  }

  // ---------- Training ----------
  async completeWorkout(id) {
    const w = this.s.get('workouts', id);
    const done = await this.s.put('workouts', { ...w, status: 'complete', endTs: w.endTs || this.s.now() });
    await award(this.s, `strength:${w.date}`, 'strength', { date: w.date, label: `Strength: ${w.name}`, source: id });
    const occ = this.s.get('occurrences', `blk:${w.date}:e_strength`);
    if (occ && (occ.status !== 'complete' || occ.workout !== w.templateKey)) await this.s.put('occurrences', { ...occ, status: 'complete', completedAt: occ.completedAt || this.s.now(), workout: w.templateKey, title: `Workout: ${w.name}` });
    await this.checkAchievements();
    return done;
  }

  // ---------- Cars ----------
  async markVehicleSold(id, saleCents, saleDate) {
    const v = await this.s.patch('vehicles', id, { status: 'sold', saleCents, saleDate });
    const f = vehicleFinancials(v, this.s.all('vehicleExpenses'), this.s.all('sessions'));
    if (f.profit > 0) await award(this.s, `carSale:${id}`, 'carSale', { date: saleDate, label: `Sold ${v.label || v.make || 'vehicle'}` });
    else await reverse(this.s, `carSale:${id}`, 'not profitable');
    await this.checkAchievements();
    return { v, f };
  }

  // ---------- Sessions (evening missions, study, work) ----------
  async logSession(s) {
    const rec = await this.s.put('sessions', { minutes: 0, ...s });
    return rec;
  }

  // ---------- Achievements ----------
  metric(m) {
    const ev = this.s.all('xpEvents');
    if (m.startsWith('xp:')) return countRule(ev, m.slice(3));
    switch (m) {
      case 'debtsPaid': return this.s.where('debts', (d) => d.paidOff).length;
      case 'profitableCars': return this.s.all('vehicles').filter((v) => { const f = vehicleFinancials(v, this.s.all('vehicleExpenses'), this.s.all('sessions')); return f.sold && f.profit > 0; }).length;
      case 'bizGoal': { const g = this.settings.finance.spe3dyProfitGoalCents; if (g == null) return 0; const b = bizSummary({ orders: this.s.all('orders'), printJobs: this.s.all('printJobs'), bizExpenses: this.s.all('bizExpenses'), sessions: this.s.all('sessions') }, this.settings.finance.tariffCentsPerKwh); return b.net >= g ? 1 : 0; }
      case 'adventures': return this.s.where('familyActivities', (a) => a.adventure).length;
      case 'degree': return this.settings.degreeComplete ? 1 : 0;
      case 'annualReview': return this.s.where('reviews', (r) => r.type === 'annual').length;
      case 'perfectDays': { const days = new Set(this.s.all('occurrences').map((o) => o.date)); let n = 0; for (const d of days) { const st = this.core(d); if (st.pct === 100 && st.eligible >= 3) n++; } return n; }
      case 'sessionsLogged': return this.s.all('sessions').length;
      case 'workoutsLogged': return this.s.where('workouts', (w) => w.status === 'complete').length;
      default: return 0;
    }
  }
  async checkAchievements() {
    const newly = evaluateAchievements(this.s.all('achievementDefs'), this.s.all('achievementAwards'), (m) => this.metric(m));
    for (const d of newly) await this.s.put('achievementAwards', { id: 'ach_' + d.id, defId: d.id, ts: this.s.now(), date: this.s.today() });
    return newly;
  }
}

export { activeEvents };
