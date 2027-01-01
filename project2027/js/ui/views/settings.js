import { h, sheet, toast, formSheet, empty, seg, confirmDialog, formEl, readForm } from '../dom.js';
import { app } from '../ctx.js';
import { CATEGORIES, DAY_KEYS, MISSION_TYPES, defaultSettings, SCHEMA_VERSION, COLLECTIONS } from '../../core/defaults.js';
import { WEEKDAY_NAMES, toMin } from '../../core/time.js';
import { makeSnapshot, validateSnapshot, previewImport, migrateSnapshot, toCSV, download } from '../../core/backup.js';
import { deepMerge, uid } from '../../core/store.js';
import { message, speak } from '../../core/coach.js';
import { eveningCapacity, labelFor, CORE_GOALS } from '../../core/schedule.js';
import { buildIcs } from '../../core/ics.js';

const TABS = [['profile', 'Profile'], ['schedule', 'Schedule'], ['evening', 'Evening'], ['health', 'Health'], ['training', 'Training'], ['commander', 'Commander'], ['xp', 'XP'], ['household', 'Planning'], ['appearance', 'Display'], ['data', 'Data'], ['about', 'About']];
export function settingsView(root) {
  const tab = app.route.parts[0] || 'profile';
  root.append(h('div', { class: 'subnav' }, seg(TABS, tab, (t) => app.go('settings/' + t), { label: 'Settings sections' })));
  ({ profile, schedule, evening, health, training, commander, xp, household, appearance, data, about })[tab]?.(root);
}
const save = (patch) => app.store.saveSettings(patch).then(() => toast('Saved'));
function formCard(title, fields, values, onSave, note) {
  const f = formEl(fields, values);
  const err = h('div', { class: 'badc small' });
  return h('div', { class: 'card' }, h('h3', null, title), note ? h('p', { class: 'small muted' }, note) : null, f, err, h('button', { class: 'btn primary', onclick: async () => { const { values: v, errors } = readForm(f, fields); if (errors.length) { err.textContent = errors.join(' · '); return; } await onSave(v); } }, 'Save'));
}

function profile(root) {
  const S = app.settings, P = S.profile;
  root.append(formCard('Owner profile', [
    { key: 'ownerName', label: 'Name', type: 'text' }, { key: 'ageAtStart', label: 'Age at campaign start', type: 'number' }, { key: 'heightCm', label: 'Height (cm)', type: 'number' }, { key: 'startWeightKg', label: 'Starting weight (kg, owner-reported)', type: 'number', step: '0.1' },
    { key: 'sex', label: 'Sex (for optional resting-energy estimate)', type: 'select', options: [['male', 'Male'], ['female', 'Female']] }, { key: 'waistCm', label: 'Starting waist (cm)', type: 'number' }, { key: 'targetWeightKg', label: 'Final target weight (optional, unset by default)', type: 'number' },
    { key: 'fitnessGoal', label: 'Fitness goal', type: 'textarea' }, { key: 'trainingBackground', label: 'Training background', type: 'text' }, { key: 'partnerName', label: 'Partner name (optional)', type: 'text' },
  ], { ownerName: S.ownerName, ...P }, async (v) => { const { ownerName, ...p } = v; await app.store.saveSettings((s) => { s.ownerName = ownerName; Object.assign(s.profile, p); return s; }); toast('Saved'); }, 'Ages are baseline information, not birthdates. Unknowns stay unset.'));
  root.append(formCard('Campaign', [{ key: 'campaignName', label: 'Campaign name', type: 'text' }, { key: 'campaignStart', label: 'Campaign start (Day 1) — earlier days are training days', type: 'date', required: true }, { key: 'tagline', label: 'Tagline', type: 'text' }, { key: 'taglineClean', label: 'Tagline (clean version)', type: 'text' }, { key: 'business', label: 'Business name', type: 'text' }, { key: 'printers', label: 'Printer names (comma separated)', type: 'text' }, { key: 'degreeComplete', label: 'Degree completed (Scholar)', type: 'toggle' }, { key: 'faithEnabled', label: 'Show optional faith / reflection prompts', type: 'toggle' }, { key: 'faithLabel', label: 'Label (e.g. prayer, reflection, journaling)', type: 'text' }],
    { ...S, business: S.labels.business, printers: (S.labels.printers || []).join(', '), faithEnabled: S.faith.enabled, faithLabel: S.faith.label },
    async (v) => { await app.store.saveSettings((s) => { Object.assign(s, { campaignName: v.campaignName, campaignStart: v.campaignStart, tagline: v.tagline, taglineClean: v.taglineClean, degreeComplete: v.degreeComplete }); s.labels.business = v.business || 'Business'; s.labels.printers = (v.printers || '').split(',').map((x) => x.trim()).filter(Boolean); s.faith = { enabled: v.faithEnabled, label: v.faithLabel || 'reflection' }; return s; }); await app.actions.checkAchievements(); toast('Saved'); }));
}

// ---------- Schedule templates ----------
function schedule(root) {
  const S = app.settings;
  const tplKeys = Object.keys(S.templates);
  root.append(h('div', { class: 'card' }, h('h3', null, 'Weekly pattern'), h('p', { class: 'small muted' }, 'Which daytime template each weekday uses. Childcare closures/holidays switch a single day to Home automatically.'),
    DAY_KEYS.map((dk, i) => h('div', { class: 'row', style: { marginBottom: '6px' } }, h('span', { style: { width: '90px' } }, WEEKDAY_NAMES[i]), h('select', { onchange: (e) => save({ week: { [dk]: e.target.value } }) }, tplKeys.filter((k) => k !== 'morning').map((k) => h('option', { value: k, selected: S.week[dk] === k }, S.templates[k].name))))),
    h('div', { class: 'grid g2', style: { marginTop: '8px' } },
      h('label', { class: 'field' }, h('span', null, 'Owner wake'), h('input', { type: 'time', value: S.sleep.wake, onchange: (e) => save({ sleep: { wake: e.target.value } }) })),
      h('label', { class: 'field' }, h('span', null, 'Owner lights out'), h('input', { type: 'time', value: S.sleep.bed, onchange: (e) => save({ sleep: { bed: e.target.value } }) })),
      h('label', { class: 'field' }, h('span', null, 'Children wake'), h('input', { type: 'time', value: S.childrenWake, onchange: (e) => save({ childrenWake: e.target.value }) })),
      h('label', { class: 'field' }, h('span', null, 'Children bed (evening starts)'), h('input', { type: 'time', value: S.childrenBed, onchange: (e) => save({ childrenBed: e.target.value }) })))));
  const sel = app.ui.tplSel || 'morning';
  root.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', null, 'Edit template'), h('button', { class: 'btn sm', onclick: () => formSheet('New template', [{ key: 'key', label: 'Key (no spaces)', type: 'text', required: true }, { key: 'name', label: 'Name', type: 'text', required: true }, { key: 'copy', label: 'Copy blocks from', type: 'select', options: tplKeys }], {}, async (v) => { const k = v.key.replace(/\W/g, ''); await app.store.saveSettings((s) => { s.templates[k] = { name: v.name, bufferKey: 'home', blocks: structuredClone(s.templates[v.copy || 'home'].blocks).map((b) => ({ ...b, id: k + '_' + b.id })) }; return s; }); app.ui.tplSel = k; }) }, '+ Template')),
    seg(tplKeys.map((k) => [k, S.templates[k].name]), sel, (v) => { app.ui.tplSel = v; app.render(); }),
    templateEditor(sel)));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Cardio / mobility (05:30 block)'), DAY_KEYS.map((dk, i) => { const c = S.cardio[dk]; return h('div', { class: 'row', style: { marginBottom: '6px' } }, h('span', { style: { width: '50px' } }, WEEKDAY_NAMES[i].slice(0, 3)), h('input', { type: 'text', value: c.type, 'aria-label': `${dk} cardio type`, onchange: (e) => save({ cardio: { [dk]: { type: e.target.value } } }) }), h('input', { type: 'number', value: c.min, style: { width: '80px' }, 'aria-label': `${dk} minutes`, onchange: (e) => save({ cardio: { [dk]: { min: Number(e.target.value) } } }) }), h('label', { class: 'row tiny' }, h('input', { type: 'checkbox', checked: c.moderate, onchange: (e) => save({ cardio: { [dk]: { moderate: e.target.checked } } }) }), 'mod')); })));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Learning themes by weekday'), S.themes.map((t, i) => h('div', { class: 'row', style: { marginBottom: '6px' } }, h('span', { style: { width: '50px' } }, WEEKDAY_NAMES[i].slice(0, 3)), h('input', { type: 'text', value: t, onchange: (e) => app.store.saveSettings((s) => { s.themes[i] = e.target.value; return s; }) })))));
}
function templateEditor(key) {
  const S = app.settings;
  const blocks = structuredClone(S.templates[key].blocks);
  const wrap = h('div', { style: { marginTop: '10px' } });
  const draw = () => {
    wrap.replaceChildren(
      h('label', { class: 'field' }, h('span', null, 'Template name'), h('input', { type: 'text', value: S.templates[key].name, onchange: (e) => app.store.saveSettings((s) => { s.templates[key].name = e.target.value; return s; }) })),
      ...blocks.map((b, i) => h('div', { class: 'card flat', style: { padding: '10px' } },
        h('div', { class: 'row' }, h('input', { type: 'time', value: b.start, 'aria-label': 'Start', style: { width: '110px' }, oninput: (e) => { b.start = e.target.value; } }), h('input', { type: 'time', value: b.end, 'aria-label': 'End', style: { width: '110px' }, oninput: (e) => { b.end = e.target.value; } }),
          h('select', { 'aria-label': 'Category', onchange: (e) => { b.cat = e.target.value; } }, Object.entries(CATEGORIES).map(([k, v]) => h('option', { value: k, selected: b.cat === k }, v.label)))),
        h('input', { type: 'text', value: b.title, 'aria-label': 'Title', style: { marginTop: '6px' }, oninput: (e) => { b.title = e.target.value; } }),
        h('div', { class: 'row wrap tiny', style: { marginTop: '6px' } },
          h('label', { class: 'row' }, h('input', { type: 'number', value: b.play || '', placeholder: 'play min', style: { width: '90px', minHeight: '34px' }, oninput: (e) => { b.play = Number(e.target.value) || 0; b.supervised = b.play > 0 || b.supervised; } }), 'indep. play'),
          h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: !!b.buffer, onchange: (e) => { b.buffer = e.target.checked; } }), 'buffer'),
          h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: !!b.fixed, onchange: (e) => { b.fixed = e.target.checked; } }), 'fixed'),
          h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: !!b.essential, onchange: (e) => { b.essential = e.target.checked; } }), 'essential'),
          h('select', { 'aria-label': 'XP rule', style: { width: 'auto', minHeight: '34px' }, onchange: (e) => { b.xp = e.target.value || null; } }, h('option', { value: '' }, 'no XP'), Object.entries(S.xpRules).map(([k, r]) => h('option', { value: k, selected: b.xp === k }, `${r.label} ${r.xp}`))),
          h('button', { class: 'btn sm ghost', onclick: () => { blocks.splice(i, 1); draw(); } }, 'Remove')))),
      h('div', { class: 'row wrap' }, h('button', { class: 'btn sm', onclick: () => { const last = blocks[blocks.length - 1]; blocks.push({ id: key + '_' + Date.now().toString(36), start: last?.end || '09:00', end: last?.end || '09:30', title: 'New block', cat: 'personal' }); draw(); } }, '+ Block'),
        h('button', { class: 'btn primary', onclick: async () => { const bad = blocks.find((b) => toMin(b.end) < toMin(b.start)); if (bad) return toast(`"${bad.title}" ends before it starts`); blocks.sort((a, b) => toMin(a.start) - toMin(b.start)); await app.store.saveSettings((s) => { s.templates[key].blocks = blocks; return s; }); toast('Template saved. Applies to today (unstarted blocks) and future days; completed history is unchanged.'); } }, 'Save template')));
  };
  draw();
  return wrap;
}

function evening(root) {
  const S = app.settings;
  const strengthOpts = [['', 'Rest'], ...Object.entries(S.workoutTemplates).map(([k, w]) => [k, w.name])];
  const prioOpts = [['', '—'], ...Object.keys(MISSION_TYPES).filter((k) => !['recovery', 'prep'].includes(k)).map((k) => [k, labelFor(k, S)])];
  const cap = eveningCapacity(S);
  root.append(h('div', { class: 'card' }, h('h3', null, 'Evening routine & three-choice priorities'), h('p', { class: 'small muted' }, `Capacity: ${cap.total / 60} h/week (Sun excluded), of which ${cap.gaming / 60} h protected gaming → ${(cap.work / 60).toFixed(1)} h work.`),
    DAY_KEYS.map((dk, i) => { const ev = S.evening[dk]; return h('div', { class: 'card flat', style: { padding: '10px' } }, h('div', { class: 'row between' }, h('b', null, WEEKDAY_NAMES[i]), ((S.training?.rotation || []).length ? h('span', { class: 'tiny muted' }, 'Workout: next in rotation') : h('select', { style: { width: '150px' }, 'aria-label': `${dk} strength`, onchange: (e) => app.store.saveSettings((s) => { s.evening[dk].strength = e.target.value || null; return s; }) }, strengthOpts.map(([v, l]) => h('option', { value: v, selected: (ev.strength || '') === v }, l))))),
      h('div', { class: 'grid g3', style: { marginTop: '6px' } }, [0, 1, 2].map((p) => h('select', { 'aria-label': `${dk} priority ${p + 1}`, onchange: (e) => app.store.saveSettings((s) => { const arr = [...(s.evening[dk].priorities || [])]; arr[p] = e.target.value; s.evening[dk].priorities = arr.filter(Boolean); return s; }) }, prioOpts.map(([v, l]) => h('option', { value: v, selected: (ev.priorities[p] || '') === v }, `P${p + 1}: ${l}`)))))); }),
    h('p', { class: 'tiny dim' }, 'Engine picks the first eligible item and shows why. Unknown modules prompt for availability rather than being treated as empty. Protected time is never silently replaced.')));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Module availability'), ['study', 'cars', 'spe3dy'].map((k) => h('div', { class: 'row between', style: { marginBottom: '8px' } }, h('span', null, labelFor(k, S)), seg([['available', 'Available'], ['unavailable', 'Unavailable'], ['unknown', 'Unknown']], S.availability[k], (v) => save({ availability: { [k]: v } }))))));
}

function health(root) {
  const S = app.settings, T = S.targets;
  root.append(formCard('Daily targets (trial estimates — adjust any time)', [
    { key: 'kcal', label: 'Energy kcal', type: 'number' }, { key: 'protein', label: 'Protein g', type: 'number' }, { key: 'carbs', label: 'Carbohydrate g', type: 'number' }, { key: 'fat', label: 'Fat g', type: 'number' }, { key: 'fibre', label: 'Fibre g', type: 'number' }, { key: 'fruit', label: 'Fruit serves', type: 'number' }, { key: 'veg', label: 'Vegetable serves', type: 'number' }, { key: 'fluidMl', label: 'Fluids mL', type: 'number' }, { key: 'steps', label: 'Steps', type: 'number' }, { key: 'strengthPerWeek', label: 'Strength sessions / week', type: 'number' }, { key: 'cardioMinPerWeek', label: 'Moderate cardio min / week', type: 'number' }, { key: 'fastHours', label: 'Fast hours (if comfortable)', type: 'number' },
  ], T, (v) => save({ targets: v }), 'Not a medical prescription. Macros 170/247/70 ≈ 2,298 kcal — rounding is not penalised.'));
  root.append(formCard('Fasting & meals', [{ key: 'enabled', label: 'Fasting module enabled', type: 'toggle' }, { key: 'plannedStart', label: 'Planned fast start', type: 'time' }, { key: 'plannedEnd', label: 'Planned first meal', type: 'time' }, { key: 'fridayFirstMeal', label: 'Friday first meal', type: 'time' }], S.fasting, async (v) => { await app.store.saveSettings((s) => { s.fasting = { ...s.fasting, ...v }; s.modules.fasting = v.enabled; return s; }); toast('Saved'); }));
  const meals = structuredClone(S.meals);
  root.append(h('div', { class: 'card' }, h('h3', null, 'Meal protein plan'), meals.map((m, i) => h('div', { class: 'row', style: { marginBottom: '6px' } }, h('input', { type: 'time', value: m.time, style: { width: '110px' }, oninput: (e) => { m.time = e.target.value; } }), h('input', { type: 'text', value: m.label, oninput: (e) => { m.label = e.target.value; } }), h('input', { type: 'number', value: m.protein, style: { width: '80px' }, 'aria-label': 'protein g', oninput: (e) => { m.protein = Number(e.target.value); } }))),
    h('button', { class: 'btn primary', onclick: () => save({ meals }) }, 'Save'), h('p', { class: 'tiny dim' }, 'On rest days the post-workout shake protein is redistributed across meals.')));
  const ms = S.hydrationMilestones.map(([t, ml]) => `${t} ${ml}`).join('\n');
  const ta = h('textarea', null, ms);
  root.append(h('div', { class: 'card' }, h('h3', null, 'Hydration cues'), h('p', { class: 'small muted' }, 'One per line: HH:MM cumulative-mL. Cues are flexible, not quotas.'), ta, h('button', { class: 'btn primary', style: { marginTop: '8px' }, onclick: () => { const arr = ta.value.split('\n').map((l) => l.trim().split(/\s+/)).filter((p) => p.length === 2 && /^\d\d:\d\d$/.test(p[0])).map(([t, ml]) => [t, Number(ml)]); app.store.saveSettings((s) => { s.hydrationMilestones = arr; return s; }).then(() => toast('Saved')); } }, 'Save')));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Modules'), [['nutrition', 'Nutrition logging'], ['body', 'Body metrics'], ['bmi', 'Show BMI / resting-energy estimates'], ['photos', 'Photos'], ['alcohol', 'Alcohol tracking (only if you choose)']].map(([k, l]) => h('label', { class: 'togrow' }, h('span', null, l), h('input', { type: 'checkbox', class: 'tog', checked: !!S.modules[k], onchange: (e) => save({ modules: { [k]: e.target.checked } }) })))));
  root.append(formCard('Sleep target', [{ key: 'targetMinH', label: 'Minimum hours', type: 'number' }, { key: 'targetMaxH', label: 'Maximum hours', type: 'number' }, { key: 'idealH', label: 'Ideal hours', type: 'number' }], S.sleep, (v) => save({ sleep: v })));
}

function training(root) {
  const S = app.settings;
  const key = app.ui.woSel || Object.keys(S.workoutTemplates)[0];
  const w = structuredClone(S.workoutTemplates[key]);
  const body = h('div');
  const draw = () => body.replaceChildren(
    ...w.exercises.map((e, i) => h('div', { class: 'card flat', style: { padding: '10px' } },
      h('input', { type: 'text', value: e.name, 'aria-label': 'Exercise', oninput: (ev) => { e.name = ev.target.value; } }),
      h('div', { class: 'grid g4', style: { marginTop: '6px' } },
        ...[['sets', 'Sets'], ['repMin', 'Min reps'], ['repMax', 'Max reps'], ['rest', 'Rest s']].map(([k, l]) => h('label', { class: 'tiny muted' }, l, h('input', { type: 'number', value: e[k] ?? '', placeholder: k === 'repMin' || k === 'repMax' ? 'fail' : '', oninput: (ev) => { e[k] = ev.target.value === '' ? null : Number(ev.target.value); if (k === 'repMin' || k === 'repMax') e.toFailure = e.repMin == null; } })))),
      h('div', { class: 'grid g2', style: { marginTop: '6px' } }, h('input', { type: 'text', value: e.alt || '', placeholder: 'Substitution', oninput: (ev) => { e.alt = ev.target.value; } }), h('input', { type: 'text', value: e.requires || '', placeholder: 'Requires equipment (name)', oninput: (ev) => { e.requires = ev.target.value || null; } })),
      h('div', { class: 'row', style: { marginTop: '6px' } }, h('select', { style: { width: '120px' }, onchange: (ev) => { e.unit = ev.target.value; } }, ['reps', 'sec'].map((u) => h('option', { selected: e.unit === u }, u))), h('label', { class: 'row tiny' }, h('input', { type: 'checkbox', checked: e.each, onchange: (ev) => { e.each = ev.target.checked; } }), 'each side'), h('span', { class: 'grow' }), h('button', { class: 'btn sm ghost', onclick: () => { w.exercises.splice(i, 1); draw(); } }, 'Remove')))),
    h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => { w.exercises.push({ id: 'ex' + Date.now().toString(36), name: 'New exercise', sets: 2, repMin: null, repMax: null, toFailure: true, unit: 'reps', rest: 45 }); draw(); } }, '+ Exercise'), h('button', { class: 'btn primary', onclick: () => app.store.saveSettings((s) => { s.workoutTemplates[key] = w; return s; }).then(() => toast('Routine saved')) }, 'Save routine')));
  draw();
  root.append(h('div', { class: 'card' }, h('h3', null, 'Training routines'), seg(Object.entries(S.workoutTemplates).map(([k, x]) => [k, x.name]), key, (v) => { app.ui.woSel = v; app.render(); }),
    h('label', { class: 'field', style: { marginTop: '10px' } }, h('span', null, 'Routine name'), h('input', { type: 'text', value: w.name, oninput: (e) => { w.name = e.target.value; } })), body,
    h('p', { class: 'tiny dim' }, 'Leave Min/Max reps empty for "to failure". If an exercise "requires" equipment marked unavailable in Equipment, its substitution is used automatically.')));
  rotationCard(root);
}

function rotationCard(root) {
  const S = app.settings;
  const rot = (S.training?.rotation || []).filter((k) => S.workoutTemplates[k]);
  const saveRot = (r) => app.store.saveSettings((s) => { s.training = { ...(s.training || {}), rotation: r }; return s; });
  const others = Object.entries(S.workoutTemplates).filter(([k]) => !rot.includes(k));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Workout rotation'),
    h('p', { class: 'small muted' }, 'One workout a day, in this order, then back to the top. A missed day never skips one; it waits for you. With 4 in the rotation each muscle group gets 3 days off.'),
    rot.length ? h('div', { class: 'list' }, rot.map((k, i) => h('div', { class: 'item', style: { minHeight: '44px' } }, h('span', { class: 'mono' }, `${i + 1}.`), h('div', { class: 'grow' }, S.workoutTemplates[k].name),
      h('button', { class: 'btn sm ghost', disabled: i === 0, 'aria-label': 'Move up', onclick: () => { const r = [...rot]; [r[i - 1], r[i]] = [r[i], r[i - 1]]; saveRot(r); } }, '↑'),
      h('button', { class: 'btn sm ghost', disabled: i === rot.length - 1, 'aria-label': 'Move down', onclick: () => { const r = [...rot]; [r[i + 1], r[i]] = [r[i], r[i + 1]]; saveRot(r); } }, '↓'),
      h('button', { class: 'btn sm ghost', 'aria-label': 'Remove from rotation', onclick: () => saveRot(rot.filter((x) => x !== k)) }, '✕')))) : h('p', { class: 'small' }, 'Rotation is off: workouts follow the per-day choice in Settings → Evening.'),
    others.length ? h('div', { class: 'row wrap', style: { marginTop: '8px' } }, others.map(([k, w]) => h('button', { class: 'btn sm', onclick: () => saveRot([...rot, k]) }, `+ ${w.name}`))) : null,
    h('div', { class: 'row wrap', style: { marginTop: '8px' } },
      h('label', { class: 'tiny muted' }, 'Minutes per workout ', h('input', { type: 'number', min: 5, max: 60, style: { width: '80px' }, value: S.training?.minutes || 15, onchange: (e) => app.store.saveSettings((s) => { s.training = { ...(s.training || {}), minutes: Math.max(5, Number(e.target.value) || 15) }; return s; }) })),
      h('button', { class: 'btn sm', onclick: () => app.store.saveSettings((s) => { const k = 'w' + Date.now().toString(36); s.workoutTemplates[k] = { name: 'New routine', simple: true, exercises: [] }; app.ui.woSel = k; return s; }) }, '+ New routine'))));
}

function commander(root) {
  const S = app.settings, C = S.commander;
  const voices = globalThis.speechSynthesis?.getVoices?.() || [];
  root.append(h('div', { class: 'card' }, h('h3', null, 'The Commander'),
    h('div', { class: 'label' }, 'Mode'), seg([['off', 'Off'], ['standard', 'Standard'], ['military', 'Military']], C.mode, (v) => save({ commander: { mode: v } })),
    h('label', { class: 'togrow' }, h('span', null, 'Profanity'), h('input', { type: 'checkbox', class: 'tog', checked: C.profanity, onchange: (e) => save({ commander: { profanity: e.target.checked } }) })),
    h('label', { class: 'togrow' }, h('span', null, 'Sound effects'), h('input', { type: 'checkbox', class: 'tog', checked: C.sound, onchange: (e) => save({ commander: { sound: e.target.checked } }) })),
    h('label', { class: 'togrow' }, h('span', null, 'Speak messages (device voices)'), h('input', { type: 'checkbox', class: 'tog', checked: C.speech, onchange: (e) => save({ commander: { speech: e.target.checked } }) })),
    h('label', { class: 'field' }, h('span', null, 'Voice'), h('select', { onchange: (e) => save({ commander: { voiceURI: e.target.value } }) }, h('option', { value: '' }, 'Default'), voices.map((v) => h('option', { value: v.voiceURI, selected: v.voiceURI === C.voiceURI }, `${v.name} (${v.lang})`)))),
    h('label', { class: 'field' }, h('span', null, `Speech rate ${C.rate}`), h('input', { type: 'range', min: 0.6, max: 1.6, step: 0.1, value: C.rate, onchange: (e) => save({ commander: { rate: Number(e.target.value) } }) })),
    h('button', { class: 'btn', onclick: () => { const m = message('procrastinating', app.settings.commander, String(Date.now())); toast(m || 'Commander is off'); speak(m, { ...app.settings.commander, speech: true }); } }, '▶ Test message'),
    h('p', { class: 'tiny dim' }, 'Deterministic offline templates — not AI. Safety rules always override intensity: never pushes through pain, illness, compulsive fasting, excess water, withdrawal or punishing caregiving. Never insults identity or humiliates.')));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Notifications'),
    h('p', { class: 'small muted' }, 'In-app timers and reminders run while the app is open and are recomputed from timestamps when you return. OS notifications need permission; on iPhone they require the app to be installed to the Home Screen (iOS 16.4+). iOS suspends closed apps, so background alarms are NOT guaranteed — use the Clock app for anything critical.'),
    h('label', { class: 'togrow' }, h('span', null, 'Enable notifications'), h('input', { type: 'checkbox', class: 'tog', checked: S.notifications.enabled, onchange: async (e) => { if (e.target.checked && 'Notification' in window) { const p = await Notification.requestPermission(); if (p !== 'granted') { toast('Permission not granted'); e.target.checked = false; return; } } else if (e.target.checked) { toast('Notifications not supported in this browser'); e.target.checked = false; return; } save({ notifications: { enabled: e.target.checked } }); } })),
    h('label', { class: 'togrow' }, h('span', null, 'Neutral lock-screen wording (no profanity)'), h('input', { type: 'checkbox', class: 'tog', checked: S.notifications.neutral, onchange: (e) => save({ notifications: { neutral: e.target.checked } }) })),
    h('label', { class: 'togrow' }, h('span', null, 'Block start reminders'), h('input', { type: 'checkbox', class: 'tog', checked: S.notifications.blockStart, onchange: (e) => save({ notifications: { blockStart: e.target.checked } }) })),
    h('label', { class: 'togrow' }, h('span', null, 'Hydration cues'), h('input', { type: 'checkbox', class: 'tog', checked: S.notifications.hydration, onchange: (e) => save({ notifications: { hydration: e.target.checked } }) })),
    h('div', { class: 'small muted' }, `Permission: ${'Notification' in window ? Notification.permission : 'unsupported'}`)));
  root.append(icsCard());
}

function icsCard() {
  const S = app.settings;
  const mode = h('select', null, h('option', { value: 'key' }, 'Key moments (wake, cardio, drop-off/pickup, meals, training, evening mission, wind-down)'), h('option', { value: 'all' }, 'Every block'));
  const alert = h('select', null, [0, 5, 10, 15].map((m) => h('option', { value: m }, m ? `${m} min before` : 'At start time')));
  const neutral = h('input', { type: 'checkbox', class: 'tog', checked: S.notifications.neutral });
  return h('div', { class: 'card hero' }, h('h3', null, 'Reliable alerts: add your plan to iPhone Calendar'),
    h('p', { class: 'small muted' }, 'iOS Calendar alerts fire even when this app is closed. This creates weekly repeating events for your current plan. Nothing is uploaded — the file is made on this device.'),
    h('label', { class: 'field' }, h('span', null, 'Which blocks'), mode), h('label', { class: 'field' }, h('span', null, 'Alert'), alert), h('label', { class: 'togrow' }, h('span', null, 'Neutral titles (for lock screen)'), neutral),
    h('button', { class: 'btn primary block', onclick: () => { const start = app.today > S.campaignStart ? app.today : S.campaignStart; const { text, count } = buildIcs(S, { mode: mode.value, alertMin: Number(alert.value), neutral: neutral.checked, startDate: start }); download(`project2027-schedule-${start}.ics`, text, 'text/calendar'); toast(`${count} weekly events exported. Open the file and choose "Add All".`, { ms: 6000 }); } }, '📅 Export to Calendar (.ics)'),
    h('p', { class: 'tiny dim' }, 'Tip: create a calendar called "P2027" first and add the events to it, so you can delete and re-import cleanly after changing your schedule. Calendar events don\'t update by themselves when you edit the plan.'));
}

function coreGoalsCard(root) {
  const S = app.settings;
  const goals = S.coreGoals || [];
  const byKey = new Map(goals.map((g) => [g.key, g]));
  const set = (key, enabled) => app.store.saveSettings((s) => { const list = Object.keys(CORE_GOALS).map((k) => ({ ...(byKey.get(k) || { key: k }), key: k, enabled: k === key ? enabled : byKey.get(k)?.enabled !== false && byKey.has(k) })); s.coreGoals = list; return s; });
  root.append(h('div', { class: 'card' }, h('h3', null, "What counts toward 100%"), h('p', { class: 'small muted' }, 'Finish these and the day is 100%. Everything else you tick is bonus XP and never lowers your score.'),
    Object.entries(CORE_GOALS).map(([k, label]) => h('label', { class: 'togrow' }, h('span', null, label), h('input', { type: 'checkbox', class: 'tog', checked: byKey.has(k) && byKey.get(k).enabled !== false, onchange: (e) => set(k, e.target.checked) })))));
}

function xp(root) {
  const S = app.settings;
  coreGoalsCard(root);
  const rules = structuredClone(S.xpRules);
  root.append(h('div', { class: 'card' }, h('h3', null, 'XP values'), h('p', { class: 'small muted' }, 'Edits apply to future awards; existing ledger entries are not re-awarded retroactively.'),
    h('div', { class: 'tablewrap' }, h('table', { class: 't' }, h('tr', null, h('th', null, 'Action'), h('th', null, 'Attribute'), h('th', { class: 'n' }, 'XP')),
      Object.entries(rules).map(([k, r]) => h('tr', null, h('td', null, r.label), h('td', null, h('select', { style: { minHeight: '36px' }, onchange: (e) => { r.attr = e.target.value; } }, ['strength', 'health', 'wealth', 'knowledge', 'discipline', 'fatherhood', 'relationship', 'environment'].map((a) => h('option', { selected: r.attr === a }, a)))), h('td', { class: 'n' }, h('input', { type: 'number', value: r.xp, style: { width: '80px', minHeight: '36px' }, oninput: (e) => { r.xp = Number(e.target.value) || 0; } })))))),
    h('label', { class: 'togrow' }, h('span', null, 'Count training-day XP (before Day 1) toward rank & trophies'), h('input', { type: 'checkbox', class: 'tog', checked: !!S.countTrainingXp, onchange: (e) => save({ countTrainingXp: e.target.checked }) })),
    h('label', { class: 'field', style: { marginTop: '10px' } }, h('span', null, 'XP per level'), h('input', { type: 'number', id: 'lvxp', value: S.levelXp })),
    h('button', { class: 'btn primary', onclick: () => app.store.saveSettings((s) => { s.xpRules = rules; s.levelXp = Math.max(100, Number(document.getElementById('lvxp').value) || 1000); return s; }).then(() => toast('Saved')) }, 'Save')));
}

function household(root) {
  const S = app.settings;
  root.append(formCard('Planning rules', [
    { key: 'carryPolicy', label: 'Missed recurring tasks (non-daily)', type: 'select', options: [['rollForward', 'Roll forward'], ['skip', 'Skip'], ['keepOverdue', 'Keep overdue']], required: true },
    { key: 'home', label: 'Buffer on home days (min)', type: 'number' }, { key: 'kindy', label: 'Buffer on childcare days (min)', type: 'number' },
    { key: 'fortnightAnchor', label: 'Fortnight anchor date', type: 'date' }, { key: 'impulseHours', label: 'Impulse-purchase consideration (hours)', type: 'number' }, { key: 'reminderDays', label: 'Backup reminder every (days)', type: 'number' },
  ], { carryPolicy: S.carryPolicy, ...S.buffers, fortnightAnchor: S.fortnightAnchor, impulseHours: S.finance.impulseHours, reminderDays: S.backup.reminderDays },
  (v) => app.store.saveSettings((s) => { s.carryPolicy = v.carryPolicy; s.buffers.home = v.home ?? 60; s.buffers.kindy = v.kindy ?? 30; s.fortnightAnchor = v.fortnightAnchor || s.fortnightAnchor; s.finance.impulseHours = v.impulseHours ?? 24; s.backup.reminderDays = v.reminderDays ?? 7; return s; }).then(() => toast('Saved')),
  'Daily habits never accumulate when missed. Planned recovery and legitimate disruptions count as compliant plan changes.'));
  const rd = structuredClone(S.reviewDates);
  root.append(h('div', { class: 'card' }, h('h3', null, 'Review dates'), rd.map((r) => h('div', { class: 'row', style: { marginBottom: '6px' } }, h('input', { type: 'date', value: r.date, style: { width: '170px' }, oninput: (e) => { r.date = e.target.value; } }), h('input', { type: 'text', value: r.label, oninput: (e) => { r.label = e.target.value; } }))), h('button', { class: 'btn primary', onclick: () => save({ reviewDates: rd }) }, 'Save')));
}

function appearance(root) {
  const S = app.settings;
  root.append(h('div', { class: 'card' }, h('h3', null, 'Display'),
    h('div', { class: 'label' }, 'Theme'), seg([['dark', 'Dark'], ['light', 'Light']], S.theme, (v) => save({ theme: v })),
    h('div', { class: 'label', style: { marginTop: '10px' } }, 'Today view'), seg([['simple', 'Simple'], ['expanded', 'Expanded']], S.viewMode, (v) => save({ viewMode: v })),
    h('label', { class: 'togrow' }, h('span', null, 'Reduce motion (also follows system setting)'), h('input', { type: 'checkbox', class: 'tog', checked: S.reducedMotion, onchange: (e) => save({ reducedMotion: e.target.checked }) }))));
}

// ---------- Data ----------
function data(root) {
  const st = app.store, S = app.settings;
  const incPhotos = h('input', { type: 'checkbox', class: 'tog', checked: true });
  const estimate = h('div', { class: 'small muted' }, 'Checking storage…');
  navigator.storage?.estimate?.().then((e) => { estimate.textContent = `Using ${(e.usage / 1048576).toFixed(2)} MB of ~${(e.quota / 1048576).toFixed(0)} MB available.`; }).catch(() => { estimate.textContent = 'Storage estimate unavailable.'; });
  const persisted = h('span');
  navigator.storage?.persisted?.().then((p) => { persisted.textContent = p ? 'Persistent storage granted ✓' : 'Not persistent — browser may evict data under pressure.'; });
  root.append(h('div', { class: 'card hero' }, h('h3', null, 'Backup'), h('p', { class: 'small' }, `Last backup: ${S.backup.lastAt ? S.backup.lastAt.replace('T', ' ').slice(0, 16) : 'never'}`),
    h('label', { class: 'togrow' }, h('span', null, 'Include photos in backup'), incPhotos),
    h('div', { class: 'grid g2' }, h('button', { class: 'btn primary', onclick: async () => { const snap = makeSnapshot(st, { includePhotos: incPhotos.checked }); download(`project2027-backup-${st.today()}.json`, JSON.stringify(snap)); await st.saveSettings({ backup: { lastAt: new Date(st.now()).toISOString() } }); toast('Backup downloaded. Save it to Files / iCloud Drive.'); } }, '⬇ Export backup'),
      h('label', { class: 'btn' }, '⬆ Restore / import…', h('input', { type: 'file', accept: 'application/json,.json', class: 'sr', onchange: (e) => importFile(e.target.files[0]) })))));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Private preset'), h('p', { class: 'small muted' }, 'Your personal defaults (profile, children, weekly childcare pattern, pets, business names) live in a private preset file that is NOT published with the app. Import it once on each device.'),
    h('label', { class: 'btn' }, 'Import preset file…', h('input', { type: 'file', accept: 'application/json,.json', class: 'sr', onchange: (e) => importFile(e.target.files[0]) })), S.presetLoaded ? h('div', { class: 'small ok', style: { marginTop: '6px' } }, `Loaded: ${S.presetLoaded}`) : null));
  const sel = h('select', null, COLLECTIONS.filter((c) => !['attachments', 'meta'].includes(c)).map((c) => h('option', { value: c }, `${c} (${st.all(c).length})`)));
  root.append(h('div', { class: 'card' }, h('h3', null, 'CSV export'), h('div', { class: 'row' }, sel, h('button', { class: 'btn', onclick: () => download(`${sel.value}-${st.today()}.csv`, toCSV(st.all(sel.value)), 'text/csv') }, 'Export'))));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Storage & privacy'), estimate, h('div', { class: 'small muted' }, persisted),
    h('button', { class: 'btn sm', style: { marginTop: '6px' }, onclick: async () => { const ok = await navigator.storage?.persist?.(); toast(ok ? 'Persistent storage granted' : 'Browser declined persistence (installing to Home Screen helps)'); app.render(); } }, 'Request persistent storage'),
    h('ul', { class: 'small muted' }, h('li', null, 'Data lives only in this browser on this device (IndexedDB). It is not encrypted by default and can be removed by the browser or by clearing website data.'), h('li', null, 'No login, no telemetry, no trackers, no external AI. Nothing is transmitted.'), h('li', null, 'Safari and the Home Screen app keep separate storage on iPhone — use the installed app consistently.'), h('li', null, 'Cross-device sync is not enabled. GitHub Pages cannot sync. See README for an optional private backend.'))));
  root.append(h('div', { class: 'card bad' }, h('h3', null, 'Danger zone'), h('p', { class: 'small muted' }, 'Erases ALL data on this device. Export a backup first.'),
    h('button', { class: 'btn danger', onclick: async () => {
      if (!(await confirmDialog('Erase everything?', 'All records, history and settings on this device will be deleted.', { ok: 'Continue', danger: true }))) return;
      if (!(await confirmDialog('Are you absolutely sure?', 'This cannot be undone.', { ok: 'Erase all data', danger: true }))) return;
      await st.replaceAll({ settings: { ...defaultSettings(), firstUseDate: st.today() }, collections: {} }); await st.seed(); location.reload();
    } }, 'Erase all data')));
}

export async function importFile(file) {
  if (!file) return;
  const st = app.store;
  let obj;
  try { obj = JSON.parse(await file.text()); } catch { toast('Not valid JSON.'); return; }
  const v = validateSnapshot(obj);
  if (!v.ok) { sheet('Import rejected', h('div', null, h('p', null, 'The file failed validation. Nothing was changed.'), v.errors.map((e) => h('div', { class: 'small badc' }, '• ', e)))); return; }
  if (obj.kind === 'preset') {
    const recs = Object.entries(obj.collections || {}).map(([c, rows]) => `${rows.length} ${c}`).join(', ');
    sheet('Import private preset', h('div', null, h('p', null, `Preset: ${obj.name || file.name}`), h('p', { class: 'small muted' }, `Updates settings (profile, schedule pattern, labels)${recs ? ` and adds: ${recs}` : ''}. Existing history is kept.`)), {
      actions: [{ label: 'Cancel' }, { label: 'Apply preset', kind: 'primary', onClick: async () => {
        await st.saveSettings((s) => { const m = deepMerge(s, obj.settings || {}); m.presetLoaded = obj.name || file.name; m.firstUseDate = s.firstUseDate; return m; });
        for (const [c, rows] of Object.entries(obj.collections || {})) if (COLLECTIONS.includes(c)) for (const r of rows) await st.ensure(c, { ...r, id: r.id || uid() });
        st.emit({ op: 'preset' }); toast('Preset applied');
      } }],
    });
    return;
  }
  const snap = migrateSnapshot(obj);
  const prev = previewImport(st, snap);
  sheet('Restore backup — preview', h('div', null,
    h('p', { class: 'small' }, `Exported ${snap.exportedAt} · schema v${snap.schemaVersion}${snap.includesPhotos ? '' : ' · photos excluded'}`),
    v.errors.length ? v.errors.map((e) => h('div', { class: 'small warnc' }, '• ', e)) : null,
    h('div', { class: 'tablewrap' }, h('table', { class: 't' }, h('tr', null, h('th', null, 'Collection'), h('th', { class: 'n' }, 'On device'), h('th', { class: 'n' }, 'In file'), h('th', { class: 'n' }, 'New')), prev.map((r) => h('tr', null, h('td', null, r.coll), h('td', { class: 'n' }, r.current), h('td', { class: 'n' }, r.incoming), h('td', { class: 'n' }, r.new))))),
    h('p', { class: 'small muted' }, 'Merge adds/updates records by id and keeps everything else. Replace wipes this device and restores the file exactly.')), {
    actions: [{ label: 'Cancel' },
      { label: 'Merge', onClick: async () => { await st.mergeAll(snap); toast('Merged'); } },
      { label: 'Replace all', kind: 'danger', onClick: async () => { if (!(await confirmDialog('Replace all data?', 'Everything on this device will be replaced by the backup.', { ok: 'Replace', danger: true }))) return false; await st.replaceAll(snap); toast('Restored'); } }],
  });
}

function about(root) {
  const S = app.settings;
  root.append(h('div', { class: 'card' }, h('h3', null, `${S.campaignName} — Command Centre`), h('p', { class: 'small muted' }, `Schema v${SCHEMA_VERSION} · storage: ${app.store.adapter.kind} · timezone ${S.tz}`),
    h('p', { class: 'small' }, 'A personal operating system, not a punishment system. It tells you what needs doing next, makes execution easy, tracks results honestly, and protects health, family, privacy and recovery.'),
    h('h2', { class: 'h' }, 'Honest limitations'),
    h('ul', { class: 'small muted' }, h('li', null, 'No cross-device sync (local-only by design).'), h('li', null, 'Background alarms are not guaranteed on iOS; timers recompute from timestamps on resume.'), h('li', null, 'No Apple Health, bank, Shopify/Square or printer integration — manual entry.'), h('li', null, 'Health figures are estimates, not medical advice. Financial figures are estimates, not professional advice.'), h('li', null, 'The Commander is a rule-based template engine, not AI.')),
    h('p', { class: 'small' }, 'Medical emergency: call 000. Chest pain, fainting or serious symptoms during exercise — stop and seek help.')));
}
