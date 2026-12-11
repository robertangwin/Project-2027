import { h, sheet, toast, bar, formSheet, empty, seg, confirmDialog, readPhoto, money } from '../dom.js';
import { app } from '../ctx.js';
import { collectionView, editRecord, opt } from '../crud.js';
import { addDays, weekday, fmtDateShort, daysBetween, WEEKDAY_NAMES } from '../../core/time.js';
import { award, reverse } from '../../core/xp.js';
import { periodFor, occIdFor, fitTasks } from '../../core/schedule.js';
import { CATEGORIES } from '../../core/defaults.js';
import { photoBlock, projectFields } from './work.js';
import { isNum } from '../../core/calc.js';

const TABS = [['family', 'Family'], ['relationship', 'Relationship'], ['household', 'Household'], ['pets', 'Pets'], ['calendar', 'Calendar'], ['inbox', 'Inbox'], ['goals', 'Goals']];
export function lifeView(root) {
  const tab = app.route.parts[0] || 'family';
  root.append(h('div', { class: 'subnav' }, seg(TABS, tab, (t) => app.go('life/' + t), { label: 'Life sections' })));
  ({ family, relationship, household, pets, calendar, inbox, goals })[tab]?.(root);
}

const childOpts = () => [['both', 'Both boys / together'], ...(app.settings.profile.children || []).map((c) => [c.id, c.name || 'Child'])];

// ================= FAMILY =================
const CHECK = [['breakfast', 'Breakfast connection'], ['childled', 'Undistracted child-led play (~60 min across day)'], ['learning', 'Guided learning (~20–30 min)'], ['individual', 'Individual time (~15 min each)'], ['indep', 'Supervised independent/sibling play offered'], ['outdoor', 'Outdoor / active play'], ['lifeskill', 'Safe life skill'], ['dinner', 'Family dinner'], ['stories', 'Bedtime stories (~15 min)']];
const actFields = () => [{ key: 'date', label: 'Date', type: 'date', required: true }, { key: 'child', label: 'With', type: 'select', options: childOpts(), default: 'both' }, { key: 'type', label: 'Type', type: 'select', options: [['learning', 'Learning'], ['play', 'Play'], ['outing', 'Outing / adventure'], ['lifeskill', 'Life skill'], ['memory', 'Memory'], ['other', 'Other']] }, { key: 'title', label: 'Activity', type: 'text', required: true }, { key: 'minutes', label: 'Minutes', type: 'number' }, { key: 'adventure', label: 'Count as adventure / outing (Memory Maker)', type: 'toggle' }, { key: 'note', label: 'Memory note (minimal private detail)', type: 'textarea' }];
async function logActivity(rec) { const r = await app.store.put('familyActivities', rec); await award(app.store, `fa:${r.id}`, 'familyActivity', { date: r.date, label: r.title }); await app.actions.checkAchievements(); return r; }

function family(root) {
  const st = app.store, S = app.settings, date = app.today;
  const wd = weekday(date);
  root.append(h('div', { class: 'card flat small muted' }, 'A planning aid, not a parenting score. These overlap — they are not separate required hours. Young children need responsive care and age-appropriate supervision; independent play is never isolation or permission to leave them alone.'));
  const kindy = ['kindyFull', 'kindyShort'].includes(app.actions.plan(date).tplKey);
  root.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', null, "Today's family checklist"), kindy ? h('span', { class: 'pill' }, 'Childcare day — adapt') : null),
    h('div', { class: 'list' }, CHECK.map(([k, l]) => { const id = `fc:${date}:${k}`; const on = !!st.get('familyActivities', id); return h('div', { class: `item ${on ? 'done' : ''}` }, h('button', { class: 'check', role: 'checkbox', 'aria-checked': String(on), 'aria-label': l, onclick: () => on ? st.remove('familyActivities', id) : st.put('familyActivities', { id, date, type: 'checklist', key: k, title: l }) }, on ? '✓' : ''), h('div', { class: 'grow t' }, l)); }))));
  const theme = S.themes[wd];
  const sugg = st.where('suggestions', (s) => s.theme === wd);
  root.append(h('div', { class: 'card' }, h('div', { class: 'label' }, `${WEEKDAY_NAMES[wd]} theme`), h('h3', null, theme),
    sugg.length ? h('div', { class: 'list' }, sugg.map((s) => h('div', { class: 'item' }, h('div', { class: 'grow' }, h('div', null, s.title, h('span', { class: 'pill', style: { marginLeft: '6px' } }, `${s.minutes} min`)), h('div', { class: 'tiny muted' }, `${s.materials} — ${s.how}${s.adapt ? ' · ' + s.adapt : ''}`)),
      h('button', { class: 'btn sm', onclick: () => editRecord('familyActivities', actFields(), null, { title: 'Log activity', defaults: { date, child: 'both', type: 'learning', title: s.title, minutes: s.minutes }, onSaved: async (r) => { await award(st, `fa:${r.id}`, 'familyActivity', { date: r.date, label: r.title }); await app.actions.checkAchievements(); } }) }, 'Did it')))) : empty('💡', 'No suggestions for this theme yet.'),
    h('details', { class: 'tiny', style: { marginTop: '8px' } }, h('summary', null, 'Edit suggestion library'), collectionView({ coll: 'suggestions', title: 'Suggestion library', fields: [{ key: 'theme', label: 'Weekday theme', type: 'select', options: S.themes.map((t, i) => [i, `${WEEKDAY_NAMES[i]}: ${t}`]), numericSelect: true }, { key: 'title', label: 'Activity', type: 'text', required: true }, { key: 'minutes', label: 'Minutes', type: 'number' }, { key: 'materials', label: 'Materials (avoid choking hazards)', type: 'text' }, { key: 'how', label: 'How', type: 'textarea' }, { key: 'adapt', label: 'Adaptation', type: 'text' }], row: (s) => ({ title: s.title, sub: WEEKDAY_NAMES[s.theme] }) }))));
  const acts = st.where('familyActivities', (a) => a.type !== 'checklist');
  const adv = acts.filter((a) => a.adventure).length;
  root.append(h('div', { class: 'grid g2' }, h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Activities logged'), h('div', { class: 'v' }, acts.length)), h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Adventures (Memory Maker 50)'), h('div', { class: 'v' }, adv), bar(adv / 50 * 100, 'ok'))));
  root.append(collectionView({ coll: 'familyActivities', title: 'Activity & memory log', filter: (a) => a.type !== 'checklist', csvName: 'family-activities', fields: actFields(), defaults: () => ({ date, child: 'both', type: 'play' }), sort: (a, b) => (a.date < b.date ? 1 : -1),
    onSaved: async (r, prev) => { if (!prev) { await award(st, `fa:${r.id}`, 'familyActivity', { date: r.date, label: r.title }); } await app.actions.checkAchievements(); },
    row: (a) => ({ title: `${a.adventure ? '🗺️ ' : ''}${a.title}`, sub: `${a.date} · ${childOpts().find(([v]) => v === a.child)?.[1] || ''}${a.minutes ? ` · ${a.minutes} min` : ''}`, right: st.where('attachments', (p) => p.linkedId === a.id).length ? '📷' : '' }) }));
  if (S.modules.photos) {
    const last = acts.sort((a, b) => b.createdAt - a.createdAt)[0];
    if (last) root.append(h('div', { class: 'small muted' }, `Photos for latest memory: ${last.title}`), photoBlock('familyActivity', last.id));
  }
  root.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', null, 'Children'), h('button', { class: 'btn sm', onclick: () => editChildren() }, 'Edit')),
    (S.profile.children || []).length ? S.profile.children.map((c) => h('div', { class: 'small' }, `${c.name || 'Child'} — age ${c.ageAtStart ?? '?'} at campaign start${c.notes ? ' · ' + c.notes : ''}`)) : h('div', { class: 'small muted' }, 'No children profiles. Import your preset or add here.'),
    h('div', { class: 'tiny dim', style: { marginTop: '6px' } }, `Wake ${S.childrenWake} · bed ${S.childrenBed}. Adapt to actual needs. Age-appropriate screen & sleep guidance — no grading of children.`)));
}
function editChildren() {
  const S = app.settings;
  const kids = structuredClone(S.profile.children || []);
  const body = h('div');
  const draw = () => body.replaceChildren(...kids.map((k, i) => h('div', { class: 'card flat' }, h('label', { class: 'field' }, h('span', null, 'Name / label'), h('input', { type: 'text', value: k.name || '', oninput: (e) => { k.name = e.target.value; } })), h('label', { class: 'field' }, h('span', null, 'Age at campaign start'), h('input', { type: 'number', value: k.ageAtStart ?? '', oninput: (e) => { k.ageAtStart = e.target.value === '' ? null : Number(e.target.value); } })), h('label', { class: 'field' }, h('span', null, 'Notes (naps, quiet time)'), h('input', { type: 'text', value: k.notes || '', oninput: (e) => { k.notes = e.target.value; } })), h('button', { class: 'btn sm danger', onclick: () => { kids.splice(i, 1); draw(); } }, 'Remove'))), h('button', { class: 'btn sm', onclick: () => { kids.push({ id: 'c' + Date.now().toString(36), name: '', ageAtStart: null }); draw(); } }, '+ Child'));
  draw();
  sheet('Children', body, { actions: [{ label: 'Save', kind: 'primary', onClick: () => app.store.saveSettings((s) => { s.profile.children = kids; return s; }) }] });
}

// ================= RELATIONSHIP =================
function relationship(root) {
  const st = app.store, S = app.settings, date = app.today;
  const connId = `conn:${date}`;
  const conn = st.get('relationship', connId);
  const nextSun = addDays(date, (6 - weekday(date) + 7) % 7);
  const sunOcc = st.get('occurrences', `blk:${nextSun}:e_date`);
  root.append(h('div', { class: 'card flat small muted' }, 'Planned actions only. No scoring of your partner, no intimacy tracking, no chore competition, no implied obligation. Date night can move by agreement — never silently replaced by work.'));
  root.append(h('div', { class: 'card hero' }, h('div', { class: 'row between' }, h('div', null, h('div', { class: 'label' }, 'Daily phone-free connection'), h('div', null, conn ? 'Done today ✓' : 'Not yet today')),
    h('button', { class: `btn ${conn ? '' : 'primary'}`, onclick: async () => { if (conn) { await st.remove('relationship', connId); await reverse(st, connId); } else { await st.put('relationship', { id: connId, date, type: 'connection', title: 'Phone-free connection' }); await award(st, connId, 'connection', { date }); } } }, conn ? 'Undo' : 'Mark done')),
    h('hr'), h('div', { class: 'label' }, 'Next protected date night'), h('div', null, `${WEEKDAY_NAMES[6]} ${fmtDateShort(nextSun)} · ${S.evening.sun.priorities[0] === 'date' ? 'protected' : 'not configured'}${sunOcc ? ' · ' + sunOcc.status : ''}`)));
  root.append(collectionView({ coll: 'relationship', title: 'Dates, check-ins & ideas', filter: (r) => r.type !== 'connection', csvName: 'relationship', defaults: () => ({ date, type: 'idea' }), sort: (a, b) => ((a.date || '') < (b.date || '') ? 1 : -1),
    fields: [{ key: 'type', label: 'Type', type: 'select', options: [['date', 'Date night'], ['checkin', 'Check-in'], ['idea', 'Idea / shared goal'], ['important', 'Important date']] }, { key: 'title', label: 'Title', type: 'text', required: true }, { key: 'date', label: 'Date', type: 'date' }, { key: 'done', label: 'Done', type: 'toggle' }, { key: 'recurYearly', label: 'Repeats yearly (important dates)', type: 'toggle' }, { key: 'note', label: 'Note', type: 'textarea' }],
    onSaved: async (r) => { if (r.type === 'date' && r.done) await award(st, `dateNight:${r.date}`, 'dateNight', { date: r.date }); },
    row: (r) => ({ title: `${{ date: '❤️', checkin: '💬', idea: '💡', important: '📅' }[r.type] || ''} ${r.title}`, sub: `${r.date || ''}${r.done ? ' · done' : ''}` }) }));
  root.append(h('div', { class: 'card' }, h('h3', null, "Partner's availability"), h('p', { class: 'small muted' }, 'Unknown by default. Add work/availability blocks as calendar events (type "Partner schedule") — they appear on your timeline as context and protect both adults\' agreed personal time.'), h('button', { class: 'btn sm', onclick: () => editRecord('calendarEvents', eventFields(), null, { defaults: { date, type: 'partner' } }) }, '+ Partner block')));
}

// ================= HOUSEHOLD =================
const FREQS = [['daily', 'Daily'], ['days', 'Specific weekdays'], ['weekly', 'Weekly'], ['fortnightly', 'Fortnightly'], ['monthly', 'Monthly'], ['quarterly', 'Quarterly'], ['sixMonthly', 'Six-monthly'], ['yearly', 'Yearly'], ['once', 'Once'], ['asNeeded', 'As needed']];
export const taskFields = () => [
  { key: 'title', label: 'Task', type: 'text', required: true },
  { key: 'active', label: 'Active', type: 'toggle', default: true },
  { key: 'owner', label: 'Responsibility', type: 'select', options: [['mine', 'Mine'], ['notMine', 'Not mine'], ['optional', 'Optional']], default: 'mine' },
  { key: 'cat', label: 'Category', type: 'select', options: Object.entries(CATEGORIES).map(([k, v]) => [k, v.label]), default: 'household' },
  { key: 'freqType', label: 'Frequency', type: 'select', options: FREQS, required: true, default: 'weekly' },
  { key: 'freqDays', label: 'Weekday(s)', type: 'multi', options: WEEKDAY_NAMES.map((d, i) => [i, d.slice(0, 3)]), numeric: true },
  { key: 'freqDom', label: 'Day of month (monthly)', type: 'number' },
  { key: 'freqDate', label: 'Date (once) or MM-DD (yearly)', type: 'text', placeholder: '2027-03-01 or 07-01' },
  { key: 'time', label: 'Preferred time (optional)', type: 'time' },
  { key: 'priority', label: 'Priority (1 high – 5 low)', type: 'number', default: 3 },
  { key: 'effortMin', label: 'Active effort (min)', type: 'number', default: 15 },
  { key: 'waitMin', label: 'Waiting time (min, e.g. laundry cycle)', type: 'number' },
  { key: 'carry', label: 'If missed', type: 'select', options: [['inherit', 'Use global policy'], ['rollForward', 'Roll forward'], ['skip', 'Skip'], ['keepOverdue', 'Keep overdue']], default: 'inherit' },
  { key: 'xpRule', label: 'XP rule', type: 'select', options: () => Object.entries(app.settings.xpRules).map(([k, v]) => [k, `${v.label} (${v.xp})`]), default: 'chore' },
  { key: 'safety', label: 'Safety dependency / note', type: 'text' },
  { key: 'notes', label: 'Notes', type: 'textarea' },
];
export const taskToForm = (t) => ({ ...t, freqType: t.freq?.type, freqDays: t.freq?.days || [], freqDom: t.freq?.dayOfMonth ?? null, freqDate: t.freq?.date || '' });
export const formToTask = (r) => { const { freqType, freqDays, freqDom, freqDate, ...rest } = r; return { ...rest, freq: { type: freqType, days: freqDays?.length ? freqDays : undefined, dayOfMonth: freqDom || undefined, date: freqDate || undefined } }; };

function household(root) {
  const st = app.store, S = app.settings, date = app.today;
  const tpls = st.where('taskTemplates', (t) => !t.id.startsWith('once_'));
  const groups = ['daily', 'days', 'weekly', 'fortnightly', 'monthly', 'quarterly', 'sixMonthly', 'yearly', 'once', 'asNeeded'];
  const plan = app.actions.plan(date);
  const tasks = app.actions.todaysTasks(date).filter((t) => t.occ?.status !== 'complete' && t.period.due <= date);
  const fit = fitTasks(tasks, plan.blocks, S, plan.tplKey);
  root.append(h('div', { class: 'card hero' }, h('div', { class: 'label' }, 'Today\'s household load'), h('div', { class: 'big' }, `${fit.used} / ${fit.capacity} min`), h('div', { class: 'small muted' }, `Active labour fitted into supervised/buffer windows. Waiting time ${fit.waiting} min. Buffer kept: ${fit.bufferReserve} min.${fit.unplaced.length ? ` ${fit.unplaced.length} task(s) overflow to backlog.` : ''}`),
    h('div', { class: 'row wrap', style: { marginTop: '8px' } }, h('button', { class: 'btn sm', onclick: () => presetPreview() }, `Preset: ${S.householdPreset === 'partnerWorking' ? 'Partner working' : 'Current workload'}`), h('button', { class: 'btn sm primary', onclick: () => editRecord('taskTemplates', taskFields(), null, { defaults: taskToForm({ freq: { type: 'weekly' }, active: true, owner: 'mine', priority: 3, effortMin: 15, xpRule: 'chore', cat: 'household', area: 'household' }), transform: formToTask }) }, '+ Task'))));
  root.append(h('p', { class: 'small muted' }, 'Activate only what applies. No assumption that every task is solely yours. "Done elsewhere" records the current period without duplicating records.'));
  for (const g of groups) {
    const ts = tpls.filter((t) => t.freq?.type === g);
    if (!ts.length) continue;
    const on = ts.filter((t) => t.active && t.owner !== 'notMine').length;
    root.append(h('details', { class: 'sect', open: g === 'daily' }, h('summary', null, FREQS.find(([k]) => k === g)?.[1] || g, h('span', { class: 'pill', style: { marginLeft: '8px' } }, `${on}/${ts.length} active`)),
      h('div', { class: 'body' }, h('div', { class: 'list' }, ts.map((t) => {
        const p = periodFor(t, date, S);
        const occ = p ? st.get('occurrences', occIdFor(t, p)) : null;
        return h('div', { class: 'item' },
          h('input', { type: 'checkbox', class: 'tog', checked: !!t.active, 'aria-label': `Active: ${t.title}`, onchange: (e) => st.put('taskTemplates', { ...t, active: e.target.checked }) }),
          h('div', { class: 'grow', style: { cursor: 'pointer' }, onclick: () => editRecord('taskTemplates', taskFields(), taskToForm(t), { transform: formToTask }) }, h('div', { class: 't' }, t.title, t.preset === 'partnerWorking' ? h('span', { class: 'pill', style: { marginLeft: '6px' } }, 'partner-working preset') : null), h('div', { class: 'tiny muted' }, `${t.owner === 'notMine' ? 'not mine · ' : t.owner === 'optional' ? 'optional · ' : ''}${t.effortMin || 0} min${t.freq.days ? ' · ' + t.freq.days.map((d) => WEEKDAY_NAMES[d].slice(0, 3)).join('/') : ''}${t.lastDone ? ' · last ' + t.lastDone : ''}${p ? ` · due ${p.due}` : ''}`)),
          t.active && p && occ?.status !== 'complete' ? h('button', { class: 'btn sm ghost', onclick: async () => { await app.actions.ensureDay(date); const id = occIdFor(t, p); if (!st.get('occurrences', id)) await st.put('occurrences', { id, date, kind: 'task', sourceId: t.id, title: t.title, cat: t.cat, periodKey: p.key, status: 'scheduled' }); await app.actions.setStatus(id, 'complete', 'Done elsewhere'); await st.put('taskTemplates', { ...t, lastDone: date }); } }, 'Done elsewhere') : occ?.status === 'complete' ? h('span', { class: 'pill ok' }, 'done') : null);
      })))));
  }
}
function presetPreview() {
  const st = app.store, S = app.settings;
  const extra = st.where('taskTemplates', (t) => t.preset === 'partnerWorking');
  const mins = extra.reduce((s, t) => s + (t.freq.type === 'daily' ? (t.effortMin || 0) * 7 : (t.effortMin || 0)), 0);
  const to = S.householdPreset === 'partnerWorking' ? 'current' : 'partnerWorking';
  sheet('Household responsibility preset', h('div', null,
    h('p', null, `Switch to: ${to === 'partnerWorking' ? 'Increased home responsibility (partner working)' : 'Current workload'}`),
    h('div', { class: 'label' }, 'Tasks affected'), extra.map((t) => h('div', { class: 'small' }, `• ${t.title} (${t.freq.type}, ${t.effortMin} min)`)),
    h('p', { class: 'small' }, `Capacity change: ${to === 'partnerWorking' ? '+' : '−'}${mins} min/week of active labour.`),
    h('p', { class: 'tiny dim' }, 'No percentages or assignments are assumed before agreement. Activate individual tasks after enabling. Existing records are not duplicated.')), {
    actions: [{ label: 'Cancel' }, { label: 'Apply', kind: 'primary', onClick: async () => { await st.saveSettings({ householdPreset: to }); if (to === 'partnerWorking') for (const t of extra) await st.put('taskTemplates', { ...t, active: true }); else for (const t of extra) await st.put('taskTemplates', { ...t, active: false }); toast('Preset applied'); } }],
  });
}

// ================= PETS =================
function pets(root) {
  const st = app.store;
  root.append(h('p', { class: 'small muted' }, 'Care reminders follow the needs you enter. Reptile and fish feeding frequencies are not prescribed without proper husbandry details. Supervise children around animals.'));
  root.append(collectionView({ coll: 'pets', title: 'Pet profiles', search: false, fields: [{ key: 'name', label: 'Name', type: 'text', required: true }, { key: 'species', label: 'Species', type: 'text' }, { key: 'feeding', label: 'Feeding schedule (as advised)', type: 'text' }, { key: 'care', label: 'Care needs (enclosure, water, temperature…)', type: 'textarea' }, { key: 'vet', label: 'Vet / supplier', type: 'text' }, { key: 'notes', label: 'Notes', type: 'textarea' }],
    row: (p) => h('div', { class: 'item' }, h('div', { class: 'grow' }, h('div', null, p.name, ' ', h('span', { class: 'pill' }, p.species || '?')), h('div', { class: 'tiny muted' }, p.feeding || 'Feeding schedule not set')),
      h('button', { class: 'btn sm', onclick: () => editRecord('taskTemplates', taskFields(), taskToForm({ title: `${p.name}: care task`, freq: { type: 'weekly' }, active: true, owner: 'mine', priority: 2, effortMin: 10, xpRule: 'chore', cat: 'household', area: 'pets', petId: p.id }), { title: 'Add care reminder', transform: formToTask }) }, '+ Reminder')) }));
}

// ================= CALENDAR =================
export const eventFields = () => [{ key: 'title', label: 'Title', type: 'text', required: true }, { key: 'date', label: 'Date', type: 'date', required: true }, { key: 'type', label: 'Type', type: 'select', options: [['appointment', 'Appointment'], ['birthday', 'Birthday'], ['outing', 'Family outing'], ['kindyClosure', 'Childcare closure'], ['holiday', 'School/kindy holiday'], ['partner', 'Partner schedule'], ['illness', 'Illness / recovery'], ['other', 'Other']], default: 'appointment' }, { key: 'start', label: 'Start', type: 'time' }, { key: 'end', label: 'End', type: 'time' }, { key: 'endDate', label: 'Ends (multi-day holidays)', type: 'date' }, { key: 'recurYearly', label: 'Repeats yearly', type: 'toggle' }, { key: 'notes', label: 'Notes', type: 'text' }];
async function afterEvent(e) {
  // Multi-day closures/holidays: expand into per-day events with stable ids (idempotent).
  if (['holiday', 'kindyClosure'].includes(e.type) && e.endDate && e.endDate > e.date) {
    for (let d = addDays(e.date, 1); d <= e.endDate; d = addDays(d, 1)) await app.store.put('calendarEvents', { ...e, id: `${e.id}~${d}`, date: d, parent: e.id, endDate: null });
  }
  if (e.type === 'illness') await app.actions.setOverride(e.date, { flags: { illness: true } });
}
function calendar(root) {
  const st = app.store, date = app.today;
  const evs = st.all('calendarEvents');
  const upcoming = [];
  for (let i = 0; i < 60; i++) { const d = addDays(date, i); const list = evs.filter((e) => e.date === d || (e.recurYearly && e.date.slice(5) === d.slice(5) && e.date <= d)); if (list.length) upcoming.push([d, list]); }
  root.append(h('div', { class: 'row between' }, h('h2', { class: 'h' }, 'Next 60 days'), h('button', { class: 'btn sm primary', onclick: () => editRecord('calendarEvents', eventFields(), null, { defaults: { date, type: 'appointment' }, onSaved: afterEvent }) }, '+ Event')));
  root.append(h('div', { class: 'card' }, upcoming.length ? upcoming.map(([d, list]) => h('div', { style: { marginBottom: '10px' } }, h('div', { class: 'label' }, `${WEEKDAY_NAMES[weekday(d)]} ${fmtDateShort(d)}${d === date ? ' · today' : ''}`), list.map((e) => h('div', { class: 'item', style: { cursor: 'pointer', minHeight: '44px' }, onclick: () => editRecord('calendarEvents', eventFields(), e, { onSaved: afterEvent }) }, h('span', { class: 'time' }, e.start || 'all day'), h('div', { class: 'grow' }, e.title, h('div', { class: 'tiny muted' }, e.type, e.recurYearly ? ' · yearly' : '')))))) : empty('📅', 'No upcoming events. Personal record only — not a shared calendar account.')));
  root.append(h('p', { class: 'tiny dim' }, 'Childcare closures and holidays switch that day to the home template automatically. Timed appointments appear on the timeline with conflicts shown. Birthdays and appointments are only stored when you enter them.'));
}

// ================= INBOX =================
function inbox(root) {
  const st = app.store;
  const input = h('input', { type: 'text', placeholder: 'Capture anything… (repair, idea, errand)', 'aria-label': 'Capture to inbox' });
  const add = async () => { if (!input.value.trim()) return; await st.put('inbox', { title: input.value.trim(), status: 'open', kind: 'item', created: app.today }); input.value = ''; };
  input.addEventListener('keydown', (e) => e.key === 'Enter' && add());
  root.append(h('div', { class: 'card' }, h('div', { class: 'row' }, input, h('button', { class: 'btn primary', onclick: add }, 'Add'))));
  const items = st.where('inbox', (i) => i.status === 'open' && i.kind !== 'purchase').sort((a, b) => b.createdAt - a.createdAt);
  root.append(h('div', { class: 'card' }, h('h3', null, `Inbox (${items.length})`), items.length ? h('div', { class: 'list' }, items.map((i) => h('div', { class: 'item' },
    h('div', { class: 'grow', style: { cursor: 'pointer' }, onclick: () => editRecord('inbox', [{ key: 'title', label: 'Item', type: 'text', required: true }, { key: 'category', label: 'Category', type: 'select', options: ['repair', 'improvement', 'equipment fault', 'pest control', 'disposal', 'errand', 'idea', 'appointment', 'other'] }, { key: 'costCents', label: 'Cost', type: 'money' }, { key: 'note', label: 'Note', type: 'textarea' }], i) }, h('div', null, i.title), h('div', { class: 'tiny muted' }, `${i.category || ''}${i.costCents ? ' · ' + money(i.costCents) : ''}${st.where('attachments', (a) => a.linkedId === i.id).length ? ' · 📷' : ''}`)),
    h('button', { class: 'btn sm', onclick: () => formSheet('Schedule', [{ key: 'date', label: 'Date', type: 'date', required: true, default: addDays(app.today, 1) }, { key: 'time', label: 'Time', type: 'time' }, { key: 'effortMin', label: 'Minutes', type: 'number', default: 30 }], {}, async (v) => { await st.batch([{ coll: 'taskTemplates', put: { id: 'once_' + i.id, title: i.title, cat: 'household', area: 'inbox', freq: { type: 'once', date: v.date }, time: v.time, effortMin: v.effortMin, priority: 2, owner: 'mine', active: true, xpRule: 'chore', carry: 'rollForward', inboxId: i.id } }, { coll: 'inbox', put: { ...i, status: 'scheduled', scheduledDate: v.date } }]); }) }, 'Schedule'),
    h('button', { class: 'btn sm ghost', onclick: () => sheet(i.title, h('div', { class: 'grid g2' },
      h('button', { class: 'btn', onclick: async () => { await st.put('projects', { name: i.title, status: 'idea', area: 'personal', steps: [] }); await st.put('inbox', { ...i, status: 'done' }); document.querySelector('.scrim')?.remove(); } }, '→ Project'),
      h('button', { class: 'btn', onclick: async () => { await st.put('inbox', { ...i, status: 'done' }); document.querySelector('.scrim')?.remove(); } }, '✓ Done'),
      h('button', { class: 'btn', onclick: async () => { await st.put('inbox', { ...i, status: 'dropped' }); document.querySelector('.scrim')?.remove(); } }, '✕ Drop'),
      h('label', { class: 'btn' }, '📷 Photo', h('input', { type: 'file', accept: 'image/*', class: 'sr', onchange: async (e) => { const f = e.target.files[0]; if (f) { await st.put('attachments', { dataUrl: await readPhoto(f), linkedType: 'inbox', linkedId: i.id, kind: 'inbox' }); toast('Photo attached'); } } })))) }, '⋯')))) : empty('📥', 'Inbox zero.')));
  const backlog = st.where('taskTemplates', (t) => t.freq?.type === 'asNeeded' && t.active);
  if (backlog.length) root.append(h('div', { class: 'card' }, h('h3', null, 'Backlog (as needed)'), backlog.map((t) => h('div', { class: 'small' }, '• ', t.title))));
}

// ================= GOALS =================
function goals(root) {
  const st = app.store;
  const fields = [{ key: 'title', label: 'Objective', type: 'text', required: true }, { key: 'category', label: 'Category', type: 'select', options: ['health', 'family', 'relationship', 'business', 'study', 'finance', 'home', 'enjoyment', 'personal', 'faith'] }, { key: 'horizon', label: 'Horizon', type: 'select', options: [['1y', 'Annual'], ['5y', '5-year vision'], ['10y', '10-year vision']], default: '1y' }, { key: 'metric', label: 'Target metric', type: 'text' }, { key: 'unit', label: 'Unit', type: 'text' }, { key: 'baseline', label: 'Baseline (blank = unknown)', type: 'number' }, { key: 'current', label: 'Current', type: 'number' }, { key: 'target', label: 'Target', type: 'number' }, { key: 'deadline', label: 'Deadline', type: 'date' }, { key: 'milestonesText', label: 'Milestones (one per line)', type: 'textarea' }, { key: 'actions', label: 'Actions', type: 'textarea' }, { key: 'status', label: 'Status', type: 'select', options: ['active', 'paused', 'achieved', 'dropped'] }, { key: 'reviewFreq', label: 'Review', type: 'select', options: ['weekly', 'monthly', 'quarterly'] }];
  const transform = (r) => ({ ...r, milestones: (r.milestonesText || '').split('\n').map((x) => x.trim()).filter(Boolean).map((t) => ({ text: t, done: (r.milestones || []).find((m) => m.text === t)?.done || false })) });
  const toForm = (g) => ({ ...g, milestonesText: (g.milestones || []).map((m) => m.text).join('\n') });
  root.append(h('div', { class: 'row between' }, h('h2', { class: 'h' }, 'Goals'), h('button', { class: 'btn sm primary', onclick: () => editRecord('goals', fields, null, { defaults: { status: 'active', horizon: '1y' }, transform }) }, '+ Goal')));
  for (const hz of [['1y', 'Annual'], ['5y', '5-year vision'], ['10y', '10-year vision']]) {
    const gs = st.where('goals', (g) => (g.horizon || '1y') === hz[0]);
    if (!gs.length) continue;
    root.append(h('h2', { class: 'h' }, hz[1]));
    for (const g of gs) {
      const prog = isNum(g.target) && isNum(g.current) ? (isNum(g.baseline) && g.target !== g.baseline ? (g.current - g.baseline) / (g.target - g.baseline) : g.current / g.target) * 100 : null;
      root.append(h('div', { class: 'card', style: { cursor: 'pointer' }, onclick: (e) => { if (e.target.closest('button')) return; editRecord('goals', fields, toForm(g), { transform }); } },
        h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, g.title), h('span', { class: `pill ${g.status === 'achieved' ? 'ok' : ''}` }, g.category || '')),
        prog != null ? h('div', { style: { margin: '6px 0' } }, bar(prog, 'ok'), h('div', { class: 'tiny muted' }, `${g.current} / ${g.target} ${g.unit || ''}`)) : h('div', { class: 'tiny muted' }, g.metric ? `${g.metric}: targets unset` : 'Metric unset — fill in when ready.'),
        (g.milestones || []).map((m, i) => h('div', { class: 'row', style: { margin: '4px 0' } }, h('button', { class: 'check', role: 'checkbox', 'aria-checked': String(!!m.done), style: { width: '26px', height: '26px' }, onclick: () => { const ms = [...g.milestones]; ms[i] = { ...m, done: !m.done }; st.put('goals', { ...g, milestones: ms }); } }, m.done ? '✓' : ''), h('span', { class: 'small' }, m.text))),
        h('div', { class: 'tiny dim' }, `${g.deadline ? 'by ' + g.deadline + ' · ' : ''}review ${g.reviewFreq || 'monthly'}`)));
    }
  }
}
