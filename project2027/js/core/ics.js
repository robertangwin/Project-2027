// Calendar export: turns the weekly plan into recurring iCalendar events with alerts,
// so iPhone Calendar can notify reliably even when the web app is closed.
import { DAY_KEYS } from './defaults.js';
import { buildDay } from './schedule.js';
import { addDays, weekday } from './time.js';

const BYDAY = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const dt = (date, hhmm) => `${date.replace(/-/g, '')}T${hhmm.replace(':', '')}00`;

// Australia/Adelaide: ACST +09:30, ACDT +10:30 (first Sun Oct → first Sun Apr)
const VTZ_ADELAIDE = [
  'BEGIN:VTIMEZONE', 'TZID:Australia/Adelaide',
  'BEGIN:STANDARD', 'DTSTART:19700405T030000', 'RRULE:FREQ=YEARLY;BYMONTH=4;BYDAY=1SU', 'TZOFFSETFROM:+1030', 'TZOFFSETTO:+0930', 'TZNAME:ACST', 'END:STANDARD',
  'BEGIN:DAYLIGHT', 'DTSTART:19701004T020000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=1SU', 'TZOFFSETFROM:+0930', 'TZOFFSETTO:+1030', 'TZNAME:ACDT', 'END:DAYLIGHT',
  'END:VTIMEZONE',
];

/** Is this block worth a phone alert in "key moments" mode? */
export function isKeyMoment(b) {
  return !!(b.fixed || b.protected || b.workout || b.mission || b.essential && b.id === 'm_wake' || ['e_prep', 'e_review', 'm_biz', 'm_cardio'].includes(b.id) || b.meal);
}

/**
 * Build an .ics with one weekly-recurring event per block per weekday.
 * opts: { mode: 'key'|'all', alertMin: 0, neutral: bool, startDate: 'YYYY-MM-DD', calName }
 */
export function buildIcs(settings, opts = {}) {
  const { mode = 'key', alertMin = 0, neutral = false, startDate, calName = `${settings.campaignName} schedule` } = opts;
  const tz = settings.tz || 'Australia/Adelaide';
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PROJECT 2027//Command Centre//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${esc(calName)}`, `X-WR-TIMEZONE:${tz}`];
  if (tz === 'Australia/Adelaide') lines.push(...VTZ_ADELAIDE);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  let count = 0;
  for (let i = 0; i < 7; i++) {
    const date = addDays(startDate, (i - weekday(startDate) + 7) % 7); // first occurrence of each weekday on/after start
    const dk = DAY_KEYS[weekday(date)];
    // Evening mission label is generic in a recurring export (the engine decides on the night).
    const plan = buildDay(date, settings, { selection: { category: settings.evening[dk]?.priorities?.[0] } });
    for (const b of plan.blocks) {
      if (mode === 'key' && !isKeyMoment(b)) continue;
      const title = neutral ? (b.mission ? 'Evening session' : b.cat === 'family' ? 'Family time' : 'Next block') : b.mission && !b.protected ? 'Evening mission — open app for tonight\'s pick' : b.title;
      const end = b.durMin > 0 ? b.end : b.start;
      lines.push('BEGIN:VEVENT', `UID:p2027-${dk}-${b.id}@project2027`, `DTSTAMP:${stamp}`,
        `DTSTART;TZID=${tz}:${dt(date, b.start)}`, `DTEND;TZID=${tz}:${dt(date, b.durMin > 0 ? end : b.start)}`,
        `RRULE:FREQ=WEEKLY;BYDAY=${BYDAY[weekday(date)]}`, `SUMMARY:${esc(title)}`,
        `DESCRIPTION:${esc(b.mission ? 'Open PROJECT 2027 to see tonight\'s selected mission and why.' : 'PROJECT 2027')}`,
        'TRANSP:TRANSPARENT',
        'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)}`, `TRIGGER:-PT${Math.max(0, alertMin)}M`, 'END:VALARM',
        'END:VEVENT');
      count++;
    }
  }
  lines.push('END:VCALENDAR');
  return { text: lines.join('\r\n') + '\r\n', count };
}
