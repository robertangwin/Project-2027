// Scheduling engine: builds a day's plan from templates + overrides + calendar,
// generates idempotent occurrence IDs, computes recurrence periods and capacity.
import { weekday, weekStart, addDays, toMin, fromMin, parseDate, daysInMonth, fortnightIndex, monthKey, quarterKey, halfKey, yearKey, daysBetween } from './time.js';
import { DAY_KEYS, MISSION_TYPES } from './defaults.js';

export const STATUS = {
  scheduled: 'Scheduled', active: 'Active', complete: 'Complete', deferred: 'Rescheduled', skipped: 'Skipped',
  excused: 'Excused', overdue: 'Overdue', na: 'Not applicable', missed: 'Missed',
};
const NON_ELIGIBLE = new Set(['excused', 'na', 'deferred']);

export const dayKey = (date) => DAY_KEYS[weekday(date)];

export function templateKeyFor(date, settings, override, events = []) {
  if (override?.templateKey) return override.templateKey;
  const closure = events.some((e) => e.date === date && (e.type === 'kindyClosure' || e.type === 'holiday'));
  if (closure || override?.flags?.kindyHoliday) return 'home';
  return settings.week[dayKey(date)] || 'home';
}

function resolveTitle(b, date, settings) {
  let t = b.title;
  const dk = dayKey(date);
  if (b.dynamic === 'cardio') {
    const c = settings.cardio[dk];
    t = c ? `${c.type} ${c.min} min${c.min < 30 ? ' + personal development' : ''}` : 'Cardio / mobility';
  }
  if (t.includes('{faith}')) t = t.replace('{faith}', settings.faith?.enabled ? `, optional ${settings.faith.label}` : '');
  if (t.includes('{theme}')) t = t.replace('{theme}', settings.themes[weekday(date)] || '');
  return t;
}

/** Next workout in the rotation: the one after the last completed rotation workout before `date`,
 *  or the one already done on `date`. Missed days never skip a workout; the rotation just waits. */
export function rotationKeyFor(date, settings, done = []) {
  const rot = (settings.training?.rotation || []).filter((k) => settings.workoutTemplates?.[k]);
  if (!rot.length) return null;
  const inRot = done.filter((d) => rot.includes(d.key));
  const today = inRot.filter((d) => d.date === date).sort((a, b) => (a.ts || 0) - (b.ts || 0)).pop();
  if (today) return today.key;
  const last = inRot.filter((d) => d.date < date).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (a.ts || 0) - (b.ts || 0))).pop();
  return last ? rot[(rot.indexOf(last.key) + 1) % rot.length] : rot[0];
}

export function eveningBlocks(date, settings, selection, workoutKey) {
  const dk = dayKey(date);
  const ev = settings.evening[dk] || { priorities: [] };
  const start = toMin(settings.childrenBed || '19:00');
  const bed = toMin(settings.sleep.bed || '21:30');
  const prep = bed - 30;
  const out = [];
  const missionTitle = (m) => (m ? `Evening mission: ${labelFor(m, settings)}` : 'Evening mission');
  const rotation = (settings.training?.rotation || []).length > 0;
  const woMin = Math.max(5, settings.training?.minutes || 15);
  if (rotation) {
    // Daily short workout from the rotation (about 15 min), then the evening task.
    const w = workoutKey ? settings.workoutTemplates?.[workoutKey] : null;
    let t = start;
    out.push({ id: 'e_strength', start: fromMin(t), end: fromMin(t + woMin), title: `Workout: ${w?.name || 'next in rotation'}`, cat: 'training', workout: workoutKey || 'rotation', xp: null }); t += woMin;
    if (dk === 'sun') {
      out.push({ id: 'e_review', start: fromMin(t), end: fromMin(t + 15), title: 'Weekly review', cat: 'personal', xp: 'review', review: 'weekly' }); t += 15;
      out.push({ id: 'e_date', start: fromMin(t), end: fromMin(prep), title: 'Movie / date night (protected)', cat: 'relationship', xp: 'dateNight', protected: true, mission: 'date' });
    } else {
      out.push({ id: 'e_mission', start: fromMin(t), end: fromMin(prep), title: missionTitle(selection?.category), cat: MISSION_TYPES[selection?.category]?.cat || 'work', mission: selection?.category || 'pending', protected: MISSION_TYPES[selection?.category]?.protected });
    }
  } else if (dk === 'sun') {
    out.push({ id: 'e_review', start: fromMin(start), end: fromMin(start + 15), title: 'Weekly review', cat: 'personal', xp: 'review', review: 'weekly' });
    out.push({ id: 'e_date', start: fromMin(start + 15), end: fromMin(prep), title: 'Movie / date night (protected)', cat: 'relationship', xp: 'dateNight', protected: true, mission: 'date' });
  } else if (ev.strength) {
    const w = settings.workoutTemplates?.[ev.strength];
    out.push({ id: 'e_strength', start: fromMin(start), end: fromMin(start + 45), title: `Strength: ${w?.name || ev.strength} (incl. warm-up)`, cat: 'training', workout: ev.strength, xp: null });
    out.push({ id: 'e_protein', start: fromMin(start + 45), end: fromMin(start + 60), title: 'Protein + quick shower', cat: 'health' });
    out.push({ id: 'e_mission', start: fromMin(start + 60), end: fromMin(prep), title: missionTitle(selection?.category), cat: MISSION_TYPES[selection?.category]?.cat || 'work', mission: selection?.category || 'pending', protected: MISSION_TYPES[selection?.category]?.protected });
  } else {
    out.push({ id: 'e_settle', start: fromMin(start), end: fromMin(start + 15), title: 'Settle children / prepare', cat: 'family' });
    out.push({ id: 'e_mission', start: fromMin(start + 15), end: fromMin(prep), title: missionTitle(selection?.category), cat: MISSION_TYPES[selection?.category]?.cat || 'work', mission: selection?.category || 'pending', protected: MISSION_TYPES[selection?.category]?.protected });
  }
  out.push({ id: 'e_prep', start: fromMin(prep), end: fromMin(bed), title: "Tomorrow's prep + wind-down", cat: 'sleep' });
  out.push({ id: 'e_lights', start: fromMin(bed), end: fromMin(bed), title: 'Lights out', cat: 'sleep', marker: true });
  return out;
}

export function labelFor(m, settings) {
  if (m === 'spe3dy') return settings.labels?.business || 'Business';
  return MISSION_TYPES[m]?.label || m;
}

/**
 * Build the full plan for a civil date.
 * ctx: { override, events, selection }
 */
export function buildDay(date, settings, ctx = {}) {
  const { override, events = [], selection, workoutKey } = ctx;
  const tplKey = templateKeyFor(date, settings, override, events);
  const T = settings.templates;
  const flags = override?.flags || {};
  let blocks = [
    ...T.morning.blocks.map((b) => ({ ...b, section: 'morning' })),
    ...(T[tplKey]?.blocks || []).map((b) => ({ ...b, section: 'day' })),
    ...eveningBlocks(date, settings, selection, workoutKey).map((b) => ({ ...b, section: 'evening' })),
  ];
  const removed = new Set(override?.removedBlocks || []);
  blocks = blocks.filter((b) => !removed.has(b.id));
  const edits = override?.blockEdits || {};
  blocks = blocks.map((b) => (edits[b.id] ? { ...b, ...edits[b.id], edited: true } : b));
  for (const x of override?.extraBlocks || []) blocks.push({ ...x, section: x.section || sectionFor(toMin(x.start)), extra: true });
  for (const e of events.filter((e) => e.date === date && e.start && e.end && ['appointment', 'outing', 'partner', 'other', 'birthday'].includes(e.type))) {
    blocks.push({ id: 'ev_' + e.id, start: e.start, end: e.end, title: e.title, cat: e.type === 'partner' ? 'relationship' : 'personal', fixed: true, section: sectionFor(toMin(e.start)), event: e.id, checkable: e.type !== 'partner' });
  }
  blocks = blocks.map((b) => {
    const startMin = toMin(b.start), endMin = toMin(b.end);
    const r = { ...b, title: resolveTitle(b, date, settings), startMin, endMin, durMin: Math.max(0, endMin - startMin), occId: `blk:${date}:${b.id}` };
    if (flags.earlyWake && b.section === 'morning' && !b.essential) r.autoStatus = { status: 'excused', reason: 'Child woke early — shortened morning' };
    if ((flags.illness || flags.recovery) && (b.cat === 'training' || b.workout)) r.autoStatus = { status: 'excused', reason: flags.illness ? 'Illness — recovery is the assignment' : 'Planned recovery' };
    if (b.marker) r.checkable = false;
    return r;
  });
  blocks.sort((a, b) => a.startMin - b.startMin || a.endMin - b.endMin);
  return { date, tplKey, tplName: T[tplKey]?.name || tplKey, blocks, conflicts: findConflicts(blocks), flags };
}

export function sectionFor(min) { return min < toMin('07:00') ? 'morning' : min < toMin('19:00') ? 'day' : 'evening'; }

export function findConflicts(blocks) {
  const out = [];
  const timed = blocks.filter((b) => !b.marker && b.durMin > 0);
  for (let i = 0; i < timed.length; i++) for (let j = i + 1; j < timed.length; j++) {
    const a = timed[i], b = timed[j];
    if (b.startMin >= a.endMin) continue;
    if (a.startMin < b.endMin && b.startMin < a.endMin && (a.extra || b.extra || a.event || b.event || a.edited || b.edited)) out.push([a, b]);
  }
  return out;
}

/** Weekly evening mission capacity (minutes) excluding Sunday. */
export function eveningCapacity(settings) {
  let total = 0, gaming = 0;
  const perDay = {};
  for (const dk of DAY_KEYS) {
    if (dk === 'sun') continue;
    const start = toMin(settings.childrenBed), prep = toMin(settings.sleep.bed) - 30;
    const ev = settings.evening[dk];
    const min = (settings.training?.rotation || []).length ? prep - (start + Math.max(5, settings.training.minutes || 15)) : ev.strength ? prep - (start + 60) : prep - (start + 15);
    perDay[dk] = min; total += min;
    if (ev.priorities?.[0] === 'gaming') gaming += min;
  }
  return { total, gaming, work: total - gaming, perDay };
}

export function independentPlay(blocks) { return blocks.reduce((s, b) => s + (b.play || 0), 0); }

// ---------- Recurrence ----------
function lastOfMonth(y, m) { return `${y}-${String(m).padStart(2, '0')}-${String(daysInMonth(y, m)).padStart(2, '0')}`; }

/** Returns the period a task template belongs to on `date`, or null if not shown that day. */
export function periodFor(t, date, settings) {
  const f = t.freq || { type: 'daily' };
  const [y, m] = parseDate(date);
  const wd = weekday(date);
  let p = null;
  switch (f.type) {
    case 'daily': p = { key: date, start: date, end: date, showFrom: date, due: date }; break;
    case 'days': if ((f.days || []).includes(wd)) p = { key: date, start: date, end: date, showFrom: date, due: date }; break;
    case 'weekly': {
      const ws = weekStart(date); const pref = f.days?.length ? Math.min(...f.days) : 0;
      p = { key: 'W' + ws, start: ws, end: addDays(ws, 6), showFrom: addDays(ws, pref), due: addDays(ws, pref) }; break;
    }
    case 'fortnightly': {
      const anchor = f.anchor || settings.fortnightAnchor; const idx = fortnightIndex(date, anchor);
      const start = addDays(anchor, idx * 14);
      p = { key: 'F' + start, start, end: addDays(start, 13), showFrom: addDays(start, f.offset || 0), due: addDays(start, 13) }; break;
    }
    case 'monthly': {
      const start = `${monthKey(date)}-01`, end = lastOfMonth(y, m);
      const dom = f.dayOfMonth ? Math.min(f.dayOfMonth, daysInMonth(y, m)) : null;
      const sf = dom ? `${monthKey(date)}-${String(dom).padStart(2, '0')}` : start;
      p = { key: 'M' + monthKey(date), start, end, showFrom: sf, due: dom ? sf : end }; break;
    }
    case 'quarterly': {
      const q = Math.floor((m - 1) / 3); const sm = q * 3 + 1;
      const start = `${y}-${String(sm).padStart(2, '0')}-01`, end = lastOfMonth(y, sm + 2);
      p = { key: quarterKey(date), start, end, showFrom: start, due: end }; break;
    }
    case 'sixMonthly': {
      const sm = m <= 6 ? 1 : 7; const start = `${y}-${String(sm).padStart(2, '0')}-01`, end = lastOfMonth(y, sm + 5);
      p = { key: halfKey(date), start, end, showFrom: start, due: end }; break;
    }
    case 'yearly': {
      const start = `${y}-01-01`, end = `${y}-12-31`;
      const dd = f.date ? `${y}-${f.date}` : null; // 'MM-DD'
      p = { key: 'Y' + yearKey(date), start, end, showFrom: dd ? addDays(dd, -(f.leadDays ?? 14)) : start, due: dd || end }; break;
    }
    case 'once': if (f.date && date >= f.date) p = { key: 'once', start: f.date, end: f.date, showFrom: f.date, due: f.date }; break;
    default: p = null; // asNeeded / backlog
  }
  if (!p || date < p.showFrom) return null;
  return p;
}

export const occIdFor = (t, period) => `tt:${t.id}:${period.key}`;

/** Recurring task items for a date, with carry-forward policy applied. */
export function tasksForDate(templates, date, settings, getOcc) {
  const out = [];
  for (const t of templates) {
    if (!t.active || t.owner === 'notMine') continue;
    if (t.preset === 'partnerWorking' && settings.householdPreset !== 'partnerWorking') continue;
    let p = periodFor(t, date, settings);
    if (!p) continue;
    // A period's preferred day that fell before first use is not "overdue": due moves to period end.
    if (settings.firstUseDate && p.due < settings.firstUseDate && t.freq.type !== 'once') p = { ...p, due: p.end };
    const id = occIdFor(t, p);
    const occ = getOcc(id);
    // A once-task stays visible until resolved, but drops off after its day if done.
    if (t.freq.type === 'once' && occ && ['complete', 'skipped', 'excused', 'na', 'deferred'].includes(occ.status) && occ.date !== date) continue;
    const policy = t.carry && t.carry !== 'inherit' ? t.carry : settings.carryPolicy;
    if (t.freq.type === 'once' && date > p.due && policy === 'skip') continue;
    const item = { occId: id, template: t, period: p, overdue: date > p.due, occ };
    // Carry-forward from the previous period (non-daily only; daily habits never accumulate)
    if (!['daily', 'days', 'once'].includes(t.freq.type)) {
      const prevP = periodFor(t, addDays(p.start, -1), settings) || periodFor({ ...t, freq: { ...t.freq, days: undefined, dayOfMonth: undefined, date: undefined } }, addDays(p.start, -1), settings);
      if (prevP) {
        const prevOcc = getOcc(occIdFor(t, prevP));
        const prevOpen = prevOcc && !['complete', 'skipped', 'excused', 'na', 'deferred'].includes(prevOcc.status);
        if (prevOpen) {
          if (policy === 'rollForward') item.carriedFrom = prevP.key;
          else if (policy === 'keepOverdue') out.push({ occId: prevOcc.id, template: t, period: prevP, overdue: true, occ: prevOcc, isCarry: true });
        }
      }
    }
    out.push(item);
  }
  return out;
}

// ---------- Execution statistics ----------
export function dayStats(occs) {
  const c = { total: occs.length, complete: 0, excused: 0, deferred: 0, skipped: 0, na: 0, open: 0, missed: 0, plannedMin: 0, actualMin: 0 };
  for (const o of occs) {
    if (o.status === 'complete') c.complete++;
    else if (o.status === 'excused') c.excused++;
    else if (o.status === 'deferred') c.deferred++;
    else if (o.status === 'skipped') c.skipped++;
    else if (o.status === 'na') c.na++;
    else if (o.status === 'missed') c.missed++;
    else c.open++;
    c.plannedMin += o.durMin || 0;
    if (o.elapsedMs) c.actualMin += Math.round(o.elapsedMs / 60000);
  }
  c.eligible = occs.filter((o) => !NON_ELIGIBLE.has(o.status)).length;
  c.pct = c.eligible ? Math.round((c.complete / c.eligible) * 1000) / 10 : null; // null => N/A
  return c;
}

// ---------- Daily 100% (core goals) ----------
export const CORE_GOALS = {
  water: 'Water target hit',
  workout: "Today's workout done",
  morning: 'Morning routine',
  evening: 'Evening task',
  bedtime: 'Bedtime routine',
};
/** Percent of the owner's chosen core goals. facts: { [key]: 'done' | 'open' | 'excused' }. */
export function coreStats(goals, facts) {
  const items = goals.filter((g) => g.enabled !== false && CORE_GOALS[g.key]).map((g) => ({ key: g.key, label: g.label || CORE_GOALS[g.key], state: facts[g.key] || 'open' }));
  const eligible = items.filter((i) => i.state !== 'excused');
  const complete = eligible.filter((i) => i.state === 'done').length;
  return { items, total: items.length, eligible: eligible.length, complete, pct: eligible.length ? Math.round((complete / eligible.length) * 1000) / 10 : null };
}

// ---------- Household planner ----------
/** Greedy fit of task effort into supervised + buffer windows, preserving buffer. */
export function fitTasks(tasks, blocks, settings, tplKey) {
  const bufferReserve = settings.buffers?.[settings.templates[tplKey]?.bufferKey] ?? 0;
  const windows = blocks.filter((b) => b.supervised || b.buffer).map((b) => ({ id: b.id, title: b.title, start: b.start, cap: b.durMin, used: 0, items: [] }));
  // Reserve buffer from buffer windows first
  let reserve = bufferReserve;
  for (const w of windows.filter((w) => blocks.find((b) => b.id === w.id)?.buffer)) { const r = Math.min(reserve, w.cap); w.reserved = r; w.cap -= r; reserve -= r; }
  const sorted = [...tasks].sort((a, b) => (b.overdue - a.overdue) || (a.template.priority - b.template.priority) || (a.period.due < b.period.due ? -1 : 1));
  const unplaced = [];
  for (const t of sorted) {
    const need = t.template.effortMin || 0;
    const w = windows.find((w) => w.cap - w.used >= need);
    if (w) { w.used += need; w.items.push(t); t.window = w.id; } else unplaced.push(t);
  }
  const capacity = windows.reduce((s, w) => s + w.cap, 0);
  const used = windows.reduce((s, w) => s + w.used, 0);
  const waiting = tasks.reduce((s, t) => s + (t.template.waitMin || 0), 0);
  return { windows, unplaced, capacity, used, waiting, bufferReserve };
}

export function elapsedCampaignDays(start, date) { return daysBetween(start, date); }
