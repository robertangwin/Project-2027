// XP ledger. Every award has a unique key (e.g. 'morning:2026-12-11'); the record id
// IS the key, so awarding twice is impossible. Undo marks the event reversed and logs
// it in the event history. Re-completing restores the same event (net one award).
import { RANKS, ATTRIBUTES } from './defaults.js';
import { addDays } from './time.js';

export async function award(store, key, ruleKey, { date, label, xp, attr, source } = {}) {
  const rule = store.settings.xpRules[ruleKey] || { xp: 0, attr: 'discipline', label: ruleKey };
  const amount = xp ?? rule.xp;
  if (!amount) return null;
  const ex = store.get('xpEvents', key);
  const ts = store.now();
  if (ex && !ex.reversed) return ex; // already awarded: idempotent
  const rec = ex
    ? { ...ex, reversed: false, history: [...(ex.history || []), { ts, action: 'restored' }] }
    : { id: key, rule: ruleKey, xp: amount, attr: attr || rule.attr, label: label || rule.label, date: date || store.today(), ts, source: source || null, reversed: false, history: [{ ts, action: 'awarded' }] };
  if (!ex) rec.training = rec.date < store.settings.campaignStart; // pre-Day-1 training XP is recorded separately
  return store.put('xpEvents', rec);
}

export async function reverse(store, key, why = 'undo') {
  const ex = store.get('xpEvents', key);
  if (!ex || ex.reversed) return null;
  return store.put('xpEvents', { ...ex, reversed: true, history: [...(ex.history || []), { ts: store.now(), action: 'reversed', why }] });
}

// Training-day XP (before campaign Day 1) is excluded from rank/trophies unless counted.
let countTraining = false;
export const setCountTraining = (v) => { countTraining = !!v; };
export const activeEvents = (events, { includeTraining = countTraining } = {}) => events.filter((e) => !e.reversed && (includeTraining || !e.training));
export const trainingXp = (events) => events.filter((e) => !e.reversed && e.training).reduce((s, e) => s + (e.xp || 0), 0);
export const allXp = (events) => activeEvents(events, { includeTraining: true }).reduce((s, e) => s + (e.xp || 0), 0);
export const lifetimeXp = (events) => activeEvents(events).reduce((s, e) => s + (e.xp || 0), 0);
export const levelFor = (xp, per = 1000) => 1 + Math.floor(Math.max(0, xp) / per);
export function rankFor(level) { let r = RANKS[0][1]; for (const [lv, name] of RANKS) if (level >= lv) r = name; return r; }
export function nextRank(level) { return RANKS.find(([lv]) => lv > level) || null; }

export function attributeXp(events) {
  const out = Object.fromEntries(ATTRIBUTES.map((a) => [a, 0]));
  for (const e of activeEvents(events)) out[e.attr] = (out[e.attr] || 0) + e.xp;
  return out;
}
export const xpOnDate = (events, date) => activeEvents(events).filter((e) => e.date === date).reduce((s, e) => s + e.xp, 0);
export const countRule = (events, rule) => activeEvents(events).filter((e) => e.rule === rule).length;

/**
 * Streak of consecutive days where `hit(date)` is true. Days where `excused(date)`
 * is true are skipped (they neither break nor extend). Stops at firstUse.
 */
export function streak(today, firstUse, hit, excused = () => false) {
  let n = 0, d = today;
  if (!hit(d) && !excused(d)) d = addDays(d, -1); // today still in progress
  while (d >= firstUse) {
    if (hit(d)) n++;
    else if (!excused(d)) break;
    d = addDays(d, -1);
  }
  return n;
}

/** Evaluate achievements; returns defs newly earned (caller persists awards). */
export function evaluateAchievements(defs, awards, metrics) {
  const have = new Set(awards.map((a) => a.defId));
  return defs.filter((d) => !have.has(d.id) && (metrics(d.metric) ?? 0) >= d.threshold);
}
