// Three-choice evening priority engine. Picks the first eligible item from the
// day's ranked list and explains WHY. Protected time is never silently displaced.
import { DAY_KEYS, MISSION_TYPES } from './defaults.js';
import { weekday } from './time.js';
import { labelFor } from './schedule.js';

const OPEN_ORDER = (o) => !['shipped', 'done', 'cancelled'].includes(o.status);

export function actionableStudy(data) {
  return (data.assessments || []).filter((a) => !['done', 'blocked'].includes(a.status)).sort((a, b) => (a.due || '9999') < (b.due || '9999') ? -1 : 1);
}
export function actionableCars(data) {
  const live = new Set((data.vehicles || []).filter((v) => !['sold', 'archived', 'sourcing'].includes(v.status)).map((v) => v.id));
  return (data.vehicleJobs || []).filter((j) => live.has(j.vehicleId) && j.status === 'todo' && !j.blocked && j.partsReady !== false && j.toolsReady !== false)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}
export function actionableBiz(data, date) {
  const orders = (data.orders || []).filter(OPEN_ORDER).sort((a, b) => (a.dueDate || '9999') < (b.dueDate || '9999') ? -1 : 1);
  const jobs = (data.printJobs || []).filter((j) => ['queued', 'failed'].includes(j.status));
  return { orders, jobs, dueToday: orders.filter((o) => o.dueDate && o.dueDate <= date) };
}

export function selectEvening(date, settings, data, override = {}) {
  const dk = DAY_KEYS[weekday(date)];
  const ev = settings.evening[dk] || { priorities: [] };
  const marks = override.missionMarks || {};
  const avail = settings.availability || {};
  const candidates = [];
  const prompts = [];
  for (const cat of ev.priorities) {
    const c = { cat, label: labelFor(cat, settings), status: 'eligible', why: '', next: null };
    const mark = marks[cat];
    if (mark === 'blocked' || mark === 'notNeeded') {
      c.status = 'ineligible'; c.why = mark === 'blocked' ? 'Marked blocked today' : 'Marked not needed today';
    } else if (cat === 'date') {
      c.why = 'Protected Sunday movie/date night — fixed.'; c.status = 'eligible';
    } else if (cat === 'gaming') {
      c.why = 'Protected Saturday gaming — scheduled downtime, no performance gate.';
    } else if (cat === 'personal') {
      const p = (data.projects || []).find((p) => p.status === 'active');
      c.why = 'Personal time is always available by owner choice.'; c.next = p ? `Next: ${p.name}${p.steps?.find((s) => !s.done) ? ' — ' + p.steps.find((s) => !s.done).text : ''}` : null;
    } else if (cat === 'study') {
      const items = actionableStudy(data);
      if (mark === 'needed') { c.why = 'Manually marked needed.'; c.next = items[0] ? `${items[0].title}${items[0].due ? ' (due ' + items[0].due + ')' : ''}` : null; }
      else if (avail.study === 'unavailable') { c.status = 'ineligible'; c.why = 'Study marked unavailable (e.g. between terms).'; }
      else if (items.length) { c.why = `${items.length} actionable assessment(s) unfinished.`; c.next = `${items[0].title}${items[0].due ? ' (due ' + items[0].due + ')' : ''}`; }
      else if (avail.study === 'unknown') { c.status = 'unknown'; c.why = 'Study workload unknown — set availability.'; prompts.push(cat); }
      else { c.status = 'ineligible'; c.why = 'No actionable study work entered.'; }
    } else if (cat === 'cars') {
      const jobs = actionableCars(data);
      const blockedJobs = (data.vehicleJobs || []).filter((j) => j.status === 'todo' && (j.blocked || j.partsReady === false || j.toolsReady === false));
      if (override.flags?.tooTired) { c.status = 'ineligible'; c.why = 'Too tired to work safely on vehicles tonight.'; }
      else if (mark === 'needed') { c.why = 'Manually marked needed.'; c.next = jobs[0]?.title || null; }
      else if (avail.cars === 'unavailable') { c.status = 'ineligible'; c.why = 'Car work marked unavailable.'; }
      else if (jobs.length) { c.why = `${jobs.length} ready job(s): parts/tools available, not blocked.`; c.next = jobs[0].title; }
      else if (blockedJobs.length) { c.status = 'blocked'; c.why = `All car jobs blocked (${blockedJobs.length}) — waiting on parts/tools/conditions.`; }
      else if (avail.cars === 'unknown' && !(data.vehicles || []).length) { c.status = 'unknown'; c.why = 'Car project status unknown — set availability or add a vehicle.'; prompts.push(cat); }
      else { c.status = 'ineligible'; c.why = 'No ready car job.'; }
      if (c.status === 'eligible') c.safety = 'Quiet, safe tasks only at night. No noisy/hazardous work late; stop if too tired.';
    } else if (cat === 'spe3dy') {
      const b = actionableBiz(data, date);
      const n = b.orders.length + b.jobs.length;
      if (mark === 'needed') { c.why = 'Manually marked needed.'; }
      else if (avail.spe3dy === 'unavailable') { c.status = 'ineligible'; c.why = 'Business marked unavailable.'; }
      else if (n) { c.why = `${b.orders.length} open order(s), ${b.jobs.length} queued/failed print(s)${b.dueToday.length ? `, ${b.dueToday.length} due today` : ''}.`; c.next = b.dueToday[0] ? `Order due: ${b.dueToday[0].title || b.dueToday[0].customer || 'order'}` : (b.orders[0]?.title || b.jobs[0]?.title || null); }
      else if (avail.spe3dy === 'unknown') { c.status = 'unknown'; c.why = 'Business workload unknown — set availability or add orders.'; prompts.push(cat); }
      else { c.status = 'ineligible'; c.why = 'No actionable business tasks.'; }
    }
    candidates.push(c);
  }
  let selected = candidates.find((c) => c.status === 'eligible');
  const reasons = [];
  if (selected) {
    const rank = candidates.indexOf(selected) + 1;
    reasons.push(`Priority ${rank}: ${selected.label}. ${selected.why}`);
    candidates.slice(0, rank - 1).forEach((c, i) => reasons.unshift(`Skipped priority ${i + 1} (${c.label}): ${c.why}`));
  } else {
    selected = { cat: 'recovery', label: MISSION_TYPES.recovery.label, status: 'fallback', why: 'All options blocked or unavailable — default to personal time / recovery or next-day preparation.' };
    reasons.push(selected.why);
  }
  let warning = null;
  const auto = selected;
  if (override.eveningOverride?.category) {
    const o = override.eveningOverride;
    if (auto && MISSION_TYPES[auto.cat]?.protected && o.category !== auto.cat) warning = `Override replaces protected ${auto.label}. Only proceed by agreement.`;
    selected = { cat: o.category, label: labelFor(o.category, settings), status: 'override', why: `Manual override: ${o.reason || 'no reason given'}` };
    reasons.push(selected.why);
  }
  return { date, category: selected.cat, selected, auto: auto.cat, candidates, reasons, prompts: [...new Set(prompts)], warning };
}
