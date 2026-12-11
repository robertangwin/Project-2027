// Civil-date and timezone helpers. All local dates are 'YYYY-MM-DD' strings in the
// configured IANA zone (default Australia/Adelaide). Timestamps are epoch ms.
// No fixed UTC offsets are used anywhere: offsets are derived from Intl per instant,
// so daylight saving transitions are handled correctly.

export const DEFAULT_TZ = 'Australia/Adelaide';
const fmtCache = new Map();

function formatter(tz) {
  if (!fmtCache.has(tz)) {
    fmtCache.set(tz, new Intl.DateTimeFormat('en-AU', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    }));
  }
  return fmtCache.get(tz);
}

export function zonedParts(ts, tz = DEFAULT_TZ) {
  const o = {};
  for (const p of formatter(tz).formatToParts(new Date(ts))) o[p.type] = p.value;
  return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, min: +o.minute, s: +o.second };
}

const pad = (n, w = 2) => String(n).padStart(w, '0');

export function localDate(ts = Date.now(), tz = DEFAULT_TZ) {
  const p = zonedParts(ts, tz);
  return `${p.y}-${pad(p.m)}-${pad(p.d)}`;
}
export function localTime(ts = Date.now(), tz = DEFAULT_TZ) {
  const p = zonedParts(ts, tz);
  return `${pad(p.h)}:${pad(p.min)}`;
}
export function localMinutes(ts = Date.now(), tz = DEFAULT_TZ) {
  const p = zonedParts(ts, tz);
  return p.h * 60 + p.min + p.s / 60;
}
/** Offset (ms) of tz at instant ts: wall-clock-as-UTC minus actual UTC. */
export function tzOffset(ts, tz = DEFAULT_TZ) {
  const p = zonedParts(ts, tz);
  return Date.UTC(p.y, p.m - 1, p.d, p.h, p.min, p.s) - Math.floor(ts / 1000) * 1000;
}
/** Convert local civil date + 'HH:MM' (or minutes) in tz to an epoch timestamp. */
export function zonedTs(dateStr, time = '00:00', tz = DEFAULT_TZ) {
  const [y, m, d] = parseDate(dateStr);
  const mins = typeof time === 'number' ? time : toMin(time);
  const wall = Date.UTC(y, m - 1, d, 0, 0, 0) + mins * 60000;
  let ts = wall - tzOffset(wall, tz);
  const off2 = tzOffset(ts, tz);
  ts = wall - off2; // second pass settles DST edges
  return ts;
}

export function parseDate(s) { const [y, m, d] = s.split('-').map(Number); return [y, m, d]; }
export function toMin(hhmm) { if (hhmm == null || hhmm === '') return null; const [h, m] = String(hhmm).split(':').map(Number); return h * 60 + (m || 0); }
export function fromMin(min) { min = Math.round(min); const h = Math.floor(min / 60) % 24; return `${pad(h)}:${pad(((min % 60) + 60) % 60)}`; }
function utcDay(s) { const [y, m, d] = parseDate(s); return Date.UTC(y, m - 1, d) / 86400000; }
export function daysBetween(a, b) { return Math.round(utcDay(b) - utcDay(a)); }
export function addDays(s, n) { const t = new Date((utcDay(s) + n) * 86400000); return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`; }
/** 0 = Monday ... 6 = Sunday (Monday-start weeks). */
export function weekday(s) { const t = new Date(utcDay(s) * 86400000).getUTCDay(); return (t + 6) % 7; }
export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const WEEKDAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export function weekStart(s) { return addDays(s, -weekday(s)); }
export function monthKey(s) { return s.slice(0, 7); }
export function quarterKey(s) { const [y, m] = parseDate(s); return `${y}-Q${Math.floor((m - 1) / 3) + 1}`; }
export function halfKey(s) { const [y, m] = parseDate(s); return `${y}-H${m <= 6 ? 1 : 2}`; }
export function yearKey(s) { return s.slice(0, 4); }
export function fortnightIndex(s, anchor) { return Math.floor(daysBetween(anchor, s) / 14); }
export function daysInMonth(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }

/** Campaign day number: start date is Day 1. */
export function campaignDay(start, today) { return daysBetween(start, today) + 1; }

export function fmtDuration(ms) {
  if (ms == null || isNaN(ms)) return '—';
  const neg = ms < 0; ms = Math.abs(ms);
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), s = Math.floor((ms % 60000) / 1000);
  return (neg ? '-' : '') + (h ? `${h}h ${pad(m)}m` : `${m}m ${pad(s)}s`);
}
export function fmtClock(ms) {
  ms = Math.max(0, ms);
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), s = Math.floor((ms % 60000) / 1000);
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
export function fmtDateLong(s) {
  const [y, m, d] = parseDate(s);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${WEEKDAY_NAMES[weekday(s)]} ${d} ${months[m - 1]} ${y}`;
}
export function fmtDateShort(s) {
  if (!s) return '—';
  const [, m, d] = parseDate(s);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d} ${months[m - 1]}`;
}
export function dateRange(from, to) { const out = []; for (let d = from; d <= to; d = addDays(d, 1)) out.push(d); return out; }
