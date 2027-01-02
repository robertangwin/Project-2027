import { h, sheet, toast, bar, chart, formSheet, empty, seg, beep, confirmDialog, xpFloat, readPhoto } from '../dom.js';
import { app } from '../ctx.js';
import { collectionView, editRecord, opt } from '../crud.js';
import { fluidTotals, fastState, recipeTotals, foodDayTotals, progressionSuggestion, personalRecords, bmi, mifflin, rollingAvg, round, isNum } from '../../core/calc.js';
import { localTime, localMinutes, toMin, fmtClock, fmtDuration, addDays, weekStart, localDate, zonedTs, fmtDateShort, daysBetween } from '../../core/time.js';
import { dayKey } from '../../core/schedule.js';
import { moveFor, moveFigure, MOVES, videoUrl } from '../moves.js';
import { lifetimeXp, award, reverse, allXp } from '../../core/xp.js';

const TABS = [['hydration', 'Water'], ['fasting', 'Fasting'], ['nutrition', 'Food'], ['training', 'Training'], ['body', 'Body'], ['sleep', 'Sleep'], ['activity', 'Activity'], ['habits', 'Habits']];

export function healthView(root) {
  const tab = app.route.parts[0] || 'hydration';
  root.append(h('div', { class: 'subnav' }, seg(TABS, tab, (t) => app.go('health/' + t), { label: 'Health sections' })));
  ({ hydration, fasting, nutrition, training, body, sleep: sleepView, activity, habits })[tab]?.(root);
}

// ---------------- Hydration ----------------
export function hydrationCard(date, { compact } = {}) {
  const A = app.actions, S = app.settings;
  const list = A.fluidsOn(date);
  const t = fluidTotals(list);
  const target = A.fluidTarget(date);
  const pct = Math.min(100, (t.total / target) * 100);
  const nowMin = localMinutes(app.store.now(), S.tz);
  const next = S.hydrationMilestones.find(([tm]) => toMin(tm) >= nowMin);
  const add = (ml, type = 'water') => async (e) => {
    const before = allXp(app.store.all('xpEvents'));
    await A.addFluid(ml, type);
    const gain = allXp(app.store.all('xpEvents')) - before;
    if (gain) { xpFloat(gain, e?.clientX, e?.clientY); beep('xp', S.commander.sound); toast('Fluid target reached. No extra credit beyond this — drink to thirst.'); } else beep('ok', S.commander.sound);
  };
  const bottle = h('div', { class: 'bottle', 'aria-hidden': 'true' }, h('div', { class: 'fill', style: { height: pct + '%' } }),
    ...S.hydrationMilestones.filter(([, ml]) => ml < target).map(([tm, ml]) => h('div', { class: 'mark', style: { bottom: (ml / target) * 100 + '%' } }, tm)));
  const custom = h('input', { type: 'number', inputmode: 'numeric', placeholder: 'mL', 'aria-label': 'Custom mL', style: { width: '90px', minHeight: '40px' } });
  const type = h('select', { 'aria-label': 'Beverage type', style: { width: '110px', minHeight: '40px' } }, ['water', 'coffee', 'tea', 'shake', 'milk', 'other'].map((x) => h('option', { value: x }, x)));
  return h('div', { class: 'card' },
    h('div', { class: 'row', style: { alignItems: 'stretch', gap: '14px' } },
      compact ? null : bottle,
      h('div', { class: 'grow col' },
        h('div', { class: 'label' }, 'Hydration'),
        h('div', null, h('span', { class: 'big' }, t.total), h('span', { class: 'muted' }, ` / ${target} mL`)),
        bar(pct, pct >= 100 ? 'ok' : ''),
        h('div', { class: 'tiny muted' }, `Water ${t.water} mL · other ${t.other} mL · ${Math.max(0, target - t.total)} mL remaining`),
        next ? h('div', { class: 'tiny muted' }, `Cue: ${next[1]} mL by ${next[0]} (flexible — no catch-up chugging)`) : null,
        h('div', { class: 'row wrap', style: { gap: '6px', marginTop: '4px' } },
          [250, 400, 500, 1000].map((ml) => h('button', { class: 'btn sm', onclick: add(ml) }, `+${ml}`)),
          h('button', { class: 'btn sm ghost', onclick: async () => { const r = await A.undoFluid(date); toast(r ? `Undid ${r.ml} mL` : 'Nothing to undo'); } }, '↶ Undo')),
        compact ? null : h('div', { class: 'row', style: { gap: '6px' } }, custom, type, h('button', { class: 'btn sm primary', onclick: (e) => { const v = Number(custom.value); if (v > 0 && v < 5000) add(v, type.value)(e); else toast('Enter 1–5000 mL'); } }, 'Add')))));
}

function hydration(root) {
  const A = app.actions, S = app.settings, date = app.today;
  root.append(hydrationCard(date));
  const list = A.fluidsOn(date);
  const tgt = h('input', { type: 'number', value: A.fluidTarget(date), 'aria-label': 'Today target mL' });
  root.append(h('div', { class: 'card' }, h('h3', null, "Today's log"),
    list.length ? h('div', { class: 'list' }, list.map((f) => h('div', { class: 'item' }, h('span', { class: 'time' }, localTime(f.ts, S.tz)), h('div', { class: 'grow' }, `${f.ml} mL `, h('span', { class: 'pill' }, f.type)),
      h('button', { class: 'btn sm ghost', onclick: () => formSheet('Edit entry', [{ key: 'ml', label: 'mL', type: 'number', required: true }, { key: 'type', label: 'Type', type: 'select', options: ['water', 'coffee', 'tea', 'shake', 'milk', 'other'] }], f, (v) => A.editFluid(f.id, v), { onDelete: () => A.deleteFluid(f.id) }) }, 'Edit')))) : empty('💧', 'No fluids logged today.'),
    h('hr'),
    h('div', { class: 'row' }, h('label', { class: 'grow small muted' }, 'Today\'s target (hot day / training) — mL'), h('div', { style: { width: '110px' } }, tgt), h('button', { class: 'btn sm', onclick: async () => { const v = Number(tgt.value); if (!(v > 0)) return; await app.store.saveSettings((s) => { s.fluidOverrides = { ...s.fluidOverrides, [date]: v }; return s; }); await A.checkHydration(date); } }, 'Set')),
    h('p', { class: 'tiny dim' }, 'Milestones are cues, not quotas. Adjust for heat, activity and medical advice. Plain water shown separately from total fluids.')));
  // 14 day chart
  const days = [...Array(14)].map((_, i) => addDays(date, i - 13));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Last 14 days'), chart([{ name: 'Total mL', points: days.map((d) => ({ x: d, y: A.fluidsOn(d).length ? fluidTotals(A.fluidsOn(d)).total : null })) }], { type: 'bar', target: S.targets.fluidMl, title: 'Fluid intake 14 days' })));
}

// ---------------- Fasting ----------------
export function fastingCard({ compact } = {}) {
  const A = app.actions, S = app.settings, st = app.store;
  const f = A.activeFast();
  const today = app.today;
  const plannedTonight = A.plannedFastWindow(today);
  const el = h('div', { class: 'card' });
  const draw = () => {
    const now = st.now();
    const s = fastState(f, now);
    el.replaceChildren(...[h('div', { class: 'label' }, 'Fasting'),
      f ? h('div', null,
        h('div', { class: 'timerbig' }, fmtClock(s.elapsed)),
        h('div', { class: 'small muted' }, `Started ${localTime(f.startTs, S.tz)}${localDate(f.startTs, S.tz) !== today ? ' (yesterday)' : ''} · planned ${f.plannedHours} h → ${localTime(s.plannedEndTs, S.tz)}`),
        bar(s.pct * 100),
        h('div', { class: 'small' }, s.remaining > 0 ? `Next meal in ${fmtDuration(s.remaining)}` : 'Planned window reached — eat on plan. No credit for going longer.'),
        h('div', { class: 'row wrap', style: { marginTop: '8px' } },
          h('button', { class: 'btn sm primary', onclick: async () => { await A.endFast(); toast('Fast ended. Eat well.'); } }, 'End fast / first meal'),
          compact ? null : h('button', { class: 'btn sm ghost', onclick: () => editFast(f) }, 'Correct times')))
        : h('div', null,
          h('div', { class: 'small muted' }, `Planned window ${S.fasting.plannedStart} → ${plannedTonight.endLocal} (${round(plannedTonight.hours, 1)} h). Starts at your last caloric intake.`),
          h('div', { class: 'row wrap', style: { marginTop: '8px' } },
            h('button', { class: 'btn sm primary', onclick: async () => { await A.startFast(); toast('Fast started from now (last calories).'); } }, 'Start now (last calories)'),
            h('button', { class: 'btn sm', onclick: () => formSheet('Start fast at…', [{ key: 'time', label: 'Last calories at', type: 'time', required: true, default: localTime(st.now(), S.tz) }, { key: 'hours', label: 'Planned hours', type: 'number', default: S.targets.fastHours }], {}, async (v) => { let ts = zonedTs(today, v.time, S.tz); if (ts > st.now()) ts = zonedTs(addDays(today, -1), v.time, S.tz); await A.startFast(ts, v.hours); }) }, 'Started earlier…'))),
      compact ? null : h('p', { class: 'tiny dim' }, 'Black coffee, tea and water are conventional calorie-free options. Fasting is not a cancer-prevention or autophagy guarantee. Ending early is fine; dizziness, symptoms or poor recovery are reasons to eat.')].filter(Boolean));
  };
  draw();
  el.dataset.tickfn = '1'; el._tick = () => { if (f) draw(); };
  return el;
}
function editFast(f) {
  const S = app.settings;
  const toLocal = (ts) => ts ? `${localDate(ts, S.tz)}T${localTime(ts, S.tz)}` : '';
  const fromLocal = (v) => v ? zonedTs(v.slice(0, 10), v.slice(11, 16), S.tz) : null;
  formSheet('Correct fast', [{ key: 'start', label: 'Start (last calories)', type: 'datetime-local', required: true }, { key: 'end', label: 'End (first meal)', type: 'datetime-local' }, { key: 'plannedHours', label: 'Planned hours', type: 'number' }, { key: 'note', label: 'Note', type: 'text' }],
    { start: toLocal(f.startTs), end: toLocal(f.endTs), plannedHours: f.plannedHours, note: f.note },
    async (v) => { await app.store.put('fasts', { ...f, startTs: fromLocal(v.start), endTs: fromLocal(v.end), plannedHours: v.plannedHours, note: v.note }); },
    { onDelete: () => app.store.remove('fasts', f.id) });
}
function fasting(root) {
  const S = app.settings;
  if (!S.modules.fasting) { root.append(h('div', { class: 'card' }, 'Fasting module disabled. Enable in Settings → Health.')); return; }
  root.append(fastingCard());
  const list = app.store.all('fasts').filter((f) => f.endTs).sort((a, b) => b.startTs - a.startTs).slice(0, 30);
  root.append(h('div', { class: 'card' }, h('h3', null, 'History'), list.length ? h('div', { class: 'list' }, list.map((f) => h('div', { class: 'item', onclick: () => editFast(f), style: { cursor: 'pointer' } },
    h('div', { class: 'grow' }, `${fmtDateShort(localDate(f.startTs, S.tz))} ${localTime(f.startTs, S.tz)} → ${localTime(f.endTs, S.tz)}`, h('div', { class: 'tiny muted' }, `Planned ${f.plannedHours} h`)),
    h('span', { class: 'mono' }, fmtDuration(f.endTs - f.startTs))))) : empty('⏱️', 'No completed fasts yet.')));
  root.append(h('div', { class: 'card flat small muted' }, `Default plan: ${S.fasting.plannedStart} → ${S.fasting.plannedEnd} (Friday first meal ${S.fasting.fridayFirstMeal}). Non-training nights may finish eating with family dinner. Reflux from late shakes? Train/eat earlier or shorten the fast — no penalty. Edit in Settings → Health.`));
}

// ---------------- Nutrition ----------------
const MAC = [['kcal', 'kcal', 'kcal'], ['protein', 'Protein', 'g'], ['carbs', 'Carbs', 'g'], ['fat', 'Fat', 'g'], ['fibre', 'Fibre', 'g'], ['fruit', 'Fruit', 'serves'], ['veg', 'Veg', 'serves']];
const foodFields = [{ key: 'name', label: 'Food', type: 'text', required: true }, { type: 'heading', label: 'Per 100 g (from label)' }, { key: 'kcal', label: 'kcal / 100 g', type: 'number' }, { key: 'protein', label: 'Protein g / 100 g', type: 'number' }, { key: 'carbs', label: 'Carbs g / 100 g', type: 'number' }, { key: 'fat', label: 'Fat g / 100 g', type: 'number' }, { key: 'fibre', label: 'Fibre g / 100 g', type: 'number' }, { type: 'heading', label: 'Inventory' }, { key: 'serveGrams', label: 'Typical serve (g)', type: 'number' }, { key: 'stockGrams', label: 'In stock (g)', type: 'number' }, { key: 'notes', label: 'Notes', type: 'text' }];
const foodTransform = (r) => ({ ...r, per100: { kcal: r.kcal, protein: r.protein, carbs: r.carbs, fat: r.fat, fibre: r.fibre } });

function nutrition(root) {
  const S = app.settings, A = app.actions, st = app.store, date = app.today;
  if (!S.modules.nutrition) { root.append(h('div', { class: 'card' }, 'Nutrition module disabled in Settings.')); return; }
  const sub = app.ui.nutTab || 'today';
  root.append(seg([['today', 'Today'], ['recipes', 'Recipes'], ['foods', 'Foods'], ['shopping', 'Shopping'], ...(S.modules.alcohol ? [['alcohol', 'Alcohol']] : [])], sub, (v) => { app.ui.nutTab = v; app.render(); }), h('div', { style: { height: '10px' } }));
  if (sub === 'today') {
    const entries = A.foodOn(date);
    const t = foodDayTotals(entries);
    root.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', null, "Today's intake"), h('button', { class: 'btn sm primary', onclick: () => addFoodSheet(date) }, '+ Log food')),
      h('div', { class: 'grid g2' }, MAC.map(([k, l, u]) => { const tg = S.targets[k]; return h('div', null, h('div', { class: 'row between small' }, h('span', null, l), h('span', { class: 'mono' }, `${round(t[k])}${tg ? ' / ' + tg : ''} ${u}`)), bar(tg ? (t[k] / tg) * 100 : 0, t[k] >= tg ? 'ok' : '')); })),
      t.alcoholKcal ? h('div', { class: 'small muted', style: { marginTop: '6px' } }, `Includes ${round(t.alcoholKcal)} kcal from alcohol.`) : null,
      h('p', { class: 'tiny dim' }, 'Targets are a trial estimate (not a prescription). No reward for eating below target. Missed a meal? No shame — adjust and carry on.')));
    const strength = !!(app.actions.workoutKeyFor(date) || S.evening[dayKey(date)]?.strength);
    const meals = S.meals.filter((m) => strength || !m.trainingOnly);
    const shake = S.meals.find((m) => m.trainingOnly);
    const extra = !strength && shake ? Math.round(shake.protein / meals.length) : 0;
    root.append(h('div', { class: 'card' }, h('h3', null, `Meal plan · ${strength ? 'training day' : 'rest day (shake redistributed)'}`),
      h('div', { class: 'list' }, meals.map((m) => { const logged = entries.filter((e) => e.meal === m.label); const p = logged.reduce((s, e) => s + (e.protein || 0), 0); return h('div', { class: 'item' }, h('span', { class: 'time' }, dayKey(date) === 'fri' && m.time === '11:45' ? S.fasting.fridayFirstMeal : m.time), h('div', { class: 'grow' }, m.label, h('div', { class: 'tiny muted' }, `Protein ${round(p)} / ${m.protein + extra} g`)), h('button', { class: 'btn sm', onclick: () => addFoodSheet(date, m.label) }, '+')); }))));
    root.append(h('div', { class: 'card' }, h('h3', null, 'Logged'), entries.length ? h('div', { class: 'list' }, entries.sort((a, b) => a.ts - b.ts).map((e) => h('div', { class: 'item' }, h('span', { class: 'time' }, localTime(e.ts, S.tz)), h('div', { class: 'grow', style: { cursor: 'pointer' }, onclick: () => formSheet('Edit food entry', [{ key: 'name', label: 'Name', type: 'text', required: true }, { key: 'meal', label: 'Meal', type: 'select', options: S.meals.map((m) => m.label).concat(['Snack', 'Alcohol']) }, ...MAC.map(([k, l, u]) => ({ key: k, label: `${l} (${u})`, type: 'number' }))], e, async (v) => { await st.put('foodEntries', { ...e, ...v }); await A.checkNutrition(e.date); }, { onDelete: () => A.deleteFood(e.id) }) }, e.name, h('div', { class: 'tiny muted' }, `${e.meal || ''} · ${round(e.kcal)} kcal · P ${round(e.protein)} C ${round(e.carbs)} F ${round(e.fat)} · tap to edit`)), h('button', { class: 'btn sm ghost', 'aria-label': 'Delete entry', onclick: async () => { if (await confirmDialog('Delete entry?', e.name, { ok: 'Delete', danger: true })) await A.deleteFood(e.id); } }, '✕')))) : empty('🍽️', 'Nothing logged today.')));
  }
  if (sub === 'foods') root.append(collectionView({ coll: 'foods', title: 'Foods (label values)', fields: foodFields, transform: foodTransform, csvName: 'foods', row: (f) => ({ title: f.name, sub: isNum(f.kcal) ? `${f.kcal} kcal · P${f.protein ?? '?'} C${f.carbs ?? '?'} F${f.fat ?? '?'} /100 g` : 'Macros unknown', right: isNum(f.stockGrams) ? `${f.stockGrams} g` : '' }), emptyText: 'No foods yet. Enter values from product labels — no built-in database values are invented.' }));
  if (sub === 'recipes') recipes(root);
  if (sub === 'shopping') shopping(root);
  if (sub === 'alcohol') alcohol(root);
}

function addFoodSheet(date, meal) {
  const st = app.store, S = app.settings;
  const recs = st.all('recipes'), foods = st.all('foods');
  const fields = [
    { key: 'source', label: 'From', type: 'select', required: true, options: [['manual', 'Quick add (manual)'], ...recs.map((r) => ['r:' + r.id, '🍲 ' + r.name]), ...foods.map((f) => ['f:' + f.id, '🥫 ' + f.name])], default: 'manual' },
    { key: 'amount', label: 'Servings (recipe) or grams (food)', type: 'number', default: 1 },
    { key: 'meal', label: 'Meal', type: 'select', options: S.meals.map((m) => m.label).concat(['Snack']), default: meal },
    { type: 'heading', label: 'Manual values (quick add)' },
    { key: 'name', label: 'Name', type: 'text' }, { key: 'kcal', label: 'kcal', type: 'number' }, { key: 'protein', label: 'Protein g', type: 'number' }, { key: 'carbs', label: 'Carbs g', type: 'number' }, { key: 'fat', label: 'Fat g', type: 'number' }, { key: 'fibre', label: 'Fibre g', type: 'number' }, { key: 'fruit', label: 'Fruit serves', type: 'number' }, { key: 'veg', label: 'Veg serves', type: 'number' },
  ];
  formSheet('Log food', fields, {}, async (v) => {
    let e = { date, ts: st.now(), meal: v.meal, name: v.name || 'Quick add', kcal: v.kcal || 0, protein: v.protein || 0, carbs: v.carbs || 0, fat: v.fat || 0, fibre: v.fibre || 0, fruit: v.fruit || 0, veg: v.veg || 0 };
    if (v.source?.startsWith('r:')) {
      const r = st.get('recipes', v.source.slice(2)); const t = recipeTotals(r, foods);
      if (!t.perServe) { toast('Recipe needs ingredients and yield before macros can be calculated. Logged as unknown.'); e = { ...e, name: r.name, unknownMacros: true }; }
      else { const n = v.amount || 1; e = { ...e, name: `${r.name} ×${n}`, kcal: t.perServe.kcal * n, protein: t.perServe.protein * n, carbs: t.perServe.carbs * n, fat: t.perServe.fat * n, fibre: t.perServe.fibre * n }; }
      if (r.frozenStock > 0) await st.put('recipes', { ...r, frozenStock: Math.max(0, r.frozenStock - (v.amount || 1)) });
    } else if (v.source?.startsWith('f:')) {
      const f = st.get('foods', v.source.slice(2)); const g = v.amount || f.serveGrams || 100;
      e = { ...e, name: `${f.name} ${g} g`, kcal: (f.kcal || 0) * g / 100, protein: (f.protein || 0) * g / 100, carbs: (f.carbs || 0) * g / 100, fat: (f.fat || 0) * g / 100, fibre: (f.fibre || 0) * g / 100, unknownMacros: !isNum(f.kcal) };
      if (isNum(f.stockGrams)) await st.put('foods', { ...f, stockGrams: Math.max(0, f.stockGrams - g) });
    }
    await app.actions.addFood(e);
  });
}

function recipes(root) {
  const st = app.store, foods = st.all('foods');
  root.append(h('div', { class: 'row between' }, h('h2', { class: 'h' }, 'Recipes & batch meals'), h('button', { class: 'btn sm primary', onclick: () => recipeEditor({ name: '', ingredients: [], yieldServings: null, frozenStock: 0 }) }, '+ Recipe')));
  const list = st.all('recipes');
  if (!list.length) root.append(empty('🍲', 'No recipes.'));
  for (const r of list) {
    const t = recipeTotals(r, foods);
    root.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', null, r.name), h('span', { class: 'pill' }, `${r.frozenStock || 0} in freezer`)),
      t.unknown ? h('div', { class: 'small warnc' }, 'Macros unknown until all ingredients have label values and a yield.') : null,
      t.perServe ? h('div', { class: 'small mono' }, `Per serve: ${round(t.perServe.kcal)} kcal · P ${round(t.perServe.protein)} · C ${round(t.perServe.carbs)} · F ${round(t.perServe.fat)} · yield ${t.servings} (${round(t.totalGrams / t.servings)} g/serve)`) : null,
      h('div', { class: 'row wrap', style: { marginTop: '8px' } },
        h('button', { class: 'btn sm', onclick: () => recipeEditor(r) }, 'Edit'),
        h('button', { class: 'btn sm', onclick: async () => { if (!r.yieldServings) return toast('Set a yield first'); await st.put('recipes', { ...r, frozenStock: (r.frozenStock || 0) + r.yieldServings }); toast(`Batch cooked: +${r.yieldServings} serves`); } }, '🔥 Cooked batch'),
        h('button', { class: 'btn sm', onclick: () => addFoodSheet(app.today) }, 'Log a serve'))));
  }
}
function recipeEditor(r) {
  const st = app.store; const foods = st.all('foods');
  let ings = [...(r.ingredients || [])];
  const name = h('input', { type: 'text', value: r.name, placeholder: 'Recipe name' });
  const yieldI = h('input', { type: 'number', value: r.yieldServings ?? '', placeholder: 'Unset' });
  const notes = h('textarea', null, r.notes || '');
  const rowsEl = h('div');
  const out = h('div', { class: 'small mono muted' });
  const calc = () => { const t = recipeTotals({ ingredients: ings, yieldServings: Number(yieldI.value) || null }, foods); out.textContent = t.unknown ? 'Totals incomplete (unknown ingredient values).' : `Total ${round(t.total.kcal)} kcal · P ${round(t.total.protein)} g${t.perServe ? ` · per serve ${round(t.perServe.kcal)} kcal / P ${round(t.perServe.protein)} g` : ''}`; };
  const draw = () => {
    rowsEl.replaceChildren(...ings.map((ing, i) => h('div', { class: 'row', style: { marginBottom: '6px' } },
      h('select', { class: 'grow', onchange: (e) => { ings[i] = { ...ing, foodId: e.target.value }; calc(); } }, h('option', { value: '' }, 'Choose food…'), foods.map((f) => h('option', { value: f.id, selected: f.id === ing.foodId }, f.name))),
      h('input', { type: 'number', value: ing.grams ?? '', placeholder: 'g', style: { width: '90px' }, oninput: (e) => { ings[i] = { ...ing, grams: e.target.value === '' ? null : Number(e.target.value) }; calc(); } }),
      h('button', { class: 'btn sm ghost', 'aria-label': 'Remove', onclick: () => { ings.splice(i, 1); draw(); } }, '✕'))));
    calc();
  };
  draw();
  sheet(r.id ? 'Edit recipe' : 'New recipe', h('div', null,
    h('label', { class: 'field' }, h('span', null, 'Name'), name),
    h('div', { class: 'label' }, 'Ingredients (grams)'), rowsEl,
    h('button', { class: 'btn sm', onclick: () => { ings.push({ foodId: '', grams: null }); draw(); } }, '+ Ingredient'),
    foods.length ? null : h('p', { class: 'small warnc' }, 'Add foods with label values first (Food → Foods).'),
    h('label', { class: 'field', style: { marginTop: '10px' } }, h('span', null, 'Yield (servings)'), yieldI),
    out, h('label', { class: 'field' }, h('span', null, 'Notes'), notes)), {
    actions: [...(r.id ? [{ label: 'Delete', kind: 'danger', onClick: async () => { if (!(await confirmDialog('Delete recipe?', r.name, { ok: 'Delete', danger: true }))) return false; await st.remove('recipes', r.id); } }] : []),
      { label: 'Save', kind: 'primary', onClick: async () => { if (!name.value.trim()) { toast('Name required'); return false; } await st.put('recipes', { ...r, name: name.value.trim(), ingredients: ings.filter((i) => i.foodId), yieldServings: yieldI.value === '' ? null : Number(yieldI.value), notes: notes.value }); toast('Saved'); } }],
  });
}
function shopping(root) {
  const st = app.store; const recs = st.all('recipes'); const foods = st.all('foods');
  const plan = app.ui.shopPlan = app.ui.shopPlan || {};
  root.append(h('div', { class: 'card' }, h('h3', null, 'Plan batches'), recs.length ? recs.map((r) => h('div', { class: 'row between', style: { marginBottom: '6px' } }, h('span', null, r.name), h('input', { type: 'number', min: 0, value: plan[r.id] || 0, style: { width: '80px' }, 'aria-label': `Batches of ${r.name}`, onchange: (e) => { plan[r.id] = Number(e.target.value) || 0; app.render(); } }))) : empty('🛒', 'No recipes.')));
  const need = {};
  for (const r of recs) for (const ing of r.ingredients || []) if (plan[r.id]) need[ing.foodId] = (need[ing.foodId] || 0) + (ing.grams || 0) * plan[r.id];
  const rows = Object.entries(need).map(([id, g]) => { const f = foods.find((x) => x.id === id); const stock = f?.stockGrams ?? null; return { f, g, stock, buy: stock == null ? g : Math.max(0, g - stock) }; });
  root.append(h('div', { class: 'card' }, h('h3', null, 'Shopping list'), rows.length ? h('table', { class: 't' }, h('tr', null, h('th', null, 'Item'), h('th', { class: 'n' }, 'Need g'), h('th', { class: 'n' }, 'Stock g'), h('th', { class: 'n' }, 'Buy g')), rows.map((r) => h('tr', null, h('td', null, r.f?.name || '?'), h('td', { class: 'n' }, round(r.g)), h('td', { class: 'n' }, r.stock ?? '?'), h('td', { class: 'n' }, round(r.buy))))) : h('p', { class: 'muted small' }, 'Set batch counts above.'),
    h('p', { class: 'tiny dim' }, 'Unknown stock is treated as zero on hand. Update stock in Foods.')));
}
function alcohol(root) {
  const S = app.settings;
  root.append(h('div', { class: 'card flat small' }, 'Tracking only if you choose. No abstinence countdown. If you drink regularly or heavily, talk to a GP before stopping abruptly — withdrawal can be dangerous. Severe symptoms (shaking, confusion, seizures, hallucinations) need urgent medical help.'),
    h('div', { class: 'card' }, h('div', { class: 'row between' }, h('span', null, 'Baseline / goal standard drinks per week'), h('button', { class: 'btn sm', onclick: () => formSheet('Alcohol goals', [{ key: 'baselinePerWeek', label: 'Baseline per week (confirm honestly)', type: 'number' }, { key: 'goalPerWeek', label: 'Reduction goal per week', type: 'number' }], S.alcohol, (v) => app.store.saveSettings({ alcohol: v })) }, 'Edit')), h('div', { class: 'mono' }, `${S.alcohol.baselinePerWeek ?? 'unset'} → ${S.alcohol.goalPerWeek ?? 'unset'}`),
      h('div', { class: 'small muted' }, `This week: ${app.store.where('alcohol', (a) => a.date >= weekStart(app.today)).reduce((s, a) => s + (a.std || 0), 0)} standard drinks`)),
    collectionView({ coll: 'alcohol', title: 'Log', csvName: 'alcohol', defaults: () => ({ date: app.today }), fields: [{ key: 'date', label: 'Date', type: 'date', required: true }, { key: 'drink', label: 'Drink', type: 'text' }, { key: 'std', label: 'Standard drinks', type: 'number' }, { key: 'kcal', label: 'kcal', type: 'number' }, { key: 'note', label: 'Note', type: 'text' }],
      onSaved: async (r) => { if (r.kcal) { const ex = app.store.get('foodEntries', 'alc_' + r.id); await app.store.put('foodEntries', { ...(ex || {}), id: 'alc_' + r.id, date: r.date, ts: app.store.now(), name: `Alcohol: ${r.drink || ''}`, kcal: r.kcal, alcoholKcal: r.kcal, meal: 'Alcohol' }); } },
      sort: (a, b) => (a.date < b.date ? 1 : -1), row: (a) => ({ title: `${a.drink || 'Drink'} · ${a.std ?? '?'} std`, sub: a.date, right: a.kcal ? `${a.kcal} kcal` : '' }) }));
}

// ---------------- Training ----------------
let restTimer = null;
function startRest(sec) {
  restTimer = { end: app.store.now() + sec * 1000, sec };
  app.ui.restTick?.();
}
export function restBanner() {
  const el = h('div', { class: 'card hero', style: { position: 'sticky', top: '118px', zIndex: 5, display: 'none' } });
  const draw = () => {
    if (!restTimer) { el.style.display = 'none'; return; }
    const left = restTimer.end - app.store.now();
    el.style.display = '';
    if (left <= 0) { beep('timer', app.settings.commander.sound); restTimer = null; el.replaceChildren(h('div', { class: 'acc' }, 'Rest complete. Next set — good form.')); setTimeout(() => { el.style.display = 'none'; }, 3000); return; }
    el.replaceChildren(h('div', { class: 'row between' }, h('div', null, h('div', { class: 'label' }, 'Rest'), h('div', { class: 'timerbig' }, fmtClock(left))), h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => { restTimer.end += 30000; draw(); } }, '+30s'), h('button', { class: 'btn sm ghost', onclick: () => { restTimer = null; draw(); } }, 'Skip'))));
  };
  el.dataset.tickfn = '1'; el._tick = draw; app.ui.restTick = draw; draw();
  return el;
}

function training(root) {
  const S = app.settings, st = app.store, date = app.today;
  const active = st.where('workouts', (w) => w.status === 'active').sort((a, b) => b.startTs - a.startTs)[0];
  const sub = app.ui.trTab || 'session';
  root.append(seg([['session', 'Session'], ['history', 'History'], ['records', 'Records'], ['equipment', 'Equipment'], ['cardio', 'Cardio']], sub, (v) => { app.ui.trTab = v; app.render(); }), h('div', { style: { height: '10px' } }));
  if (sub === 'session') {
    if (active) { if (S.workoutTemplates[active.templateKey]?.simple) simpleLogger(root, active); else { root.append(restBanner()); workoutLogger(root, active); } return; }
    const rotKey = app.actions.workoutKeyFor(date);
    const todayKey = rotKey || S.evening[dayKey(date)]?.strength;
    const doneToday = st.where('workouts', (w) => w.date === date && w.status === 'complete');
    const ov = app.actions.override(date);
    const rot = (S.training?.rotation || []).filter((k) => S.workoutTemplates[k]);
    const tw = todayKey ? S.workoutTemplates[todayKey] : null;
    root.append(h('div', { class: 'card hero' }, h('div', { class: 'label' }, doneToday.length ? 'Today · done ✓' : 'Today'), h('h3', null, tw ? tw.name : 'Rest day — recovery counts'),
      rot.length ? h('div', { class: 'small muted' }, 'Rotation: ', rot.map((k, i) => h('span', { class: k === todayKey ? 'acc' : '' }, (i ? ' → ' : '') + S.workoutTemplates[k].name)), '. Missed a day? It just waits for you.') : null,
      ov?.flags?.illness ? h('div', { class: 'badc small' }, 'Illness flagged. Recovery is the assignment. Do not train through an injury.') : null,
      tw ? h('div', { class: 'list', style: { marginTop: '8px' } }, tw.exercises.map((e) => h('div', { class: 'item', style: { minHeight: '44px', cursor: 'pointer', gap: '10px' }, onclick: () => howTo(e) }, demoThumb(e), h('div', { class: 'grow small' }, e.name, h('div', { class: 'tiny muted' }, repLabel(e))), h('span', { class: 'tiny acc' }, 'How ›')))) : null,
      tw ? h('button', { class: 'btn primary block', style: { marginTop: '10px' }, onclick: () => startWorkout(todayKey) }, doneToday.length ? `Do ${tw.name} again` : `Start ${tw.name}`) : null,
      h('details', { style: { marginTop: '10px' } }, h('summary', { class: 'small muted' }, 'Do a different one today'),
        h('div', { class: 'grid g2', style: { marginTop: '8px' } }, Object.entries(S.workoutTemplates).filter(([k]) => k !== todayKey).map(([k, w]) => h('button', { class: 'btn', onclick: () => startWorkout(k) }, w.name))))));
    root.append(h('div', { class: 'card flat small muted' }, 'Warm up for a minute or two. Go to failure with good form — a set ends when your form breaks, not when it hurts. Stop for chest pain, dizziness, fainting or joint pain and get medical help if needed. Edit exercises and the rotation in Settings → Training.'));
  }
  if (sub === 'history') {
    const ws = st.where('workouts', (w) => w.status !== 'active').sort((a, b) => b.startTs - a.startTs);
    root.append(h('div', { class: 'card' }, h('h3', null, 'Sessions'), ws.length ? h('div', { class: 'list' }, ws.map((w) => h('div', { class: 'item' }, h('div', { class: 'grow' }, `${w.date} · ${w.name}`, h('div', { class: 'tiny muted' }, `${(w.sets || []).filter((s) => s.done).length} sets · ${w.endTs ? fmtDuration(w.endTs - w.startTs) : ''} · ${w.status}${w.notes ? ' · ' + w.notes : ''}`)), h('button', { class: 'btn sm', onclick: async () => { if (st.where('workouts', (x) => x.status === 'active').length) return toast('Finish the active session first.'); await st.put('workouts', { ...w, status: 'active' }); app.ui.trTab = 'session'; app.render(); toast('Reopened — edit sets, then Finish. XP is not awarded twice.'); } }, 'Edit'), h('button', { class: 'btn sm ghost', 'aria-label': 'Delete session', onclick: async () => { if (await confirmDialog('Delete session?', 'XP for this session will be reversed.', { ok: 'Delete', danger: true })) { await st.remove('workouts', w.id); await reverse(st, `strength:${w.date}`, 'session deleted'); } } }, '✕')))) : empty('🏋️', 'No sessions logged yet.')));
    const weeks = [...Array(8)].map((_, i) => weekStart(addDays(date, -7 * (7 - i))));
    root.append(h('div', { class: 'card' }, h('h3', null, 'Sessions per week'), chart([{ name: 'Sessions', points: weeks.map((wk) => ({ x: wk, y: ws.filter((w) => w.status === 'complete' && w.date >= wk && w.date < addDays(wk, 7)).length })) }], { type: 'bar', target: S.targets.strengthPerWeek, title: 'Strength sessions per week' })));
  }
  if (sub === 'records') {
    const pr = personalRecords(st.all('workouts'));
    const names = Object.keys(pr);
    root.append(h('div', { class: 'card' }, h('h3', null, 'Personal records'), names.length ? h('div', { class: 'tablewrap' }, h('table', { class: 't' }, h('tr', null, h('th', null, 'Exercise'), h('th', { class: 'n' }, 'Max kg'), h('th', { class: 'n' }, 'Max reps'), h('th', { class: 'n' }, 'Best set vol'), h('th', { class: 'n' }, 'e1RM*')), names.map((n) => h('tr', null, h('td', null, n), h('td', { class: 'n' }, pr[n].maxLoad), h('td', { class: 'n' }, pr[n].maxReps), h('td', { class: 'n' }, pr[n].maxVol), h('td', { class: 'n' }, pr[n].e1rm || '—')))))
      : empty('🏆', 'Records appear after logged sets.'), h('p', { class: 'tiny dim' }, '*Estimated, informational only. No 1RM testing needed.')));
    const exSel = app.ui.prEx || names[0];
    if (exSel) {
      const pts = st.all('workouts').filter((w) => w.status === 'complete').sort((a, b) => a.date < b.date ? -1 : 1).map((w) => ({ x: w.date, y: Math.max(0, ...(w.sets || []).filter((s) => s.done && s.exName === exSel).map((s) => s.load || 0)) || null }));
      root.append(h('div', { class: 'card' }, h('select', { onchange: (e) => { app.ui.prEx = e.target.value; app.render(); } }, names.map((n) => h('option', { selected: n === exSel }, n))), chart([{ name: 'Top load kg', points: pts }], { title: `Strength trend ${exSel}` })));
    }
  }
  if (sub === 'equipment') root.append(collectionView({ coll: 'equipment', title: 'Equipment inventory', csvName: 'equipment', fields: [{ key: 'name', label: 'Equipment', type: 'text', required: true }, { key: 'available', label: 'Available / supported', type: 'select', options: [['true', 'Yes'], ['false', 'No']], emptyLabel: 'Unknown' }, { key: 'loads', label: 'Available loads (e.g. 2.5–25 kg pairs)', type: 'text' }, { key: 'increment', label: 'Smallest increment (kg)', type: 'number' }, { key: 'notes', label: 'Notes', type: 'text' }],
    transform: (r) => ({ ...r, available: r.available === 'true' || r.available === true ? true : r.available === 'false' || r.available === false ? false : null }),
    row: (e) => ({ title: e.name, sub: `${e.loads || 'loads unset'}${e.increment ? ` · +${e.increment} kg steps` : ''}`, right: e.available === true ? '✓' : e.available === false ? '✕' : '?' }) }));
  if (sub === 'cardio') activity(root, true);
}

/** How-to sheet: looping demo, one-line cue, and an optional YouTube search. */
export function howTo(ex) {
  const key = moveFor(ex);
  const name = ex.name || ex.exName;
  const fig = key ? moveFigure(key, { size: 'lg' }) : null;
  sheet(name, h('div', null,
    fig ? h('div', { class: 'mfstage' }, fig) : h('p', { class: 'small muted' }, 'No demo drawn for this one yet.'),
    key ? h('p', { style: { marginTop: '10px' } }, MOVES[key].cue) : null,
    h('p', { class: 'tiny muted' }, repLabel(ex)),
    h('a', { class: 'btn block', href: videoUrl(name), target: '_blank', rel: 'noopener noreferrer', style: { marginTop: '8px', textDecoration: 'none' } }, '▶ Watch a video (opens YouTube)')));
}
const demoThumb = (ex) => { const k = moveFor(ex); if (!k) return null; const f = moveFigure(k, { size: 'sm' }); return h('button', { class: 'mfbtn', 'aria-label': `How to do ${ex.name || ex.exName}`, onclick: (e) => { e.stopPropagation(); howTo(ex); } }, f); };

export function repLabel(e) {
  const unit = e.unit === 'sec' ? ' (hold)' : '';
  const reps = e.toFailure || e.repMin == null ? 'to failure' + unit : `${e.repMin}–${e.repMax}${e.unit === 'sec' ? 's' : ''}`;
  return `${e.sets} × ${reps}${e.each ? ', each side' : ''}`;
}

async function startWorkout(key) {
  const S = app.settings, st = app.store, date = app.today;
  const w = S.workoutTemplates[key];
  const eq = st.all('equipment');
  const prev = st.where('workouts', (x) => x.templateKey === key && x.status === 'complete').sort((a, b) => b.startTs - a.startTs)[0];
  const sets = [];
  for (const ex of w.exercises) {
    const unsupported = ex.requires && eq.find((e) => e.name === ex.requires)?.available === false;
    const name = unsupported && ex.alt ? ex.alt : ex.name;
    const last = prev?.sets?.filter((s) => s.exId === ex.id) || [];
    for (let i = 1; i <= ex.sets; i++) sets.push({ exId: ex.id, exName: name, setNo: i, planned: ex.toFailure || ex.repMin == null ? 'failure' : `${ex.repMin}–${ex.repMax}${ex.unit === 'sec' ? 's' : ''}`, load: last[i - 1]?.load ?? null, reps: null, rir: null, done: false, substituted: unsupported && !!ex.alt });
  }
  await st.put('workouts', { date, templateKey: key, name: w.name, startTs: st.now(), status: 'active', sets, notes: '' });
  app.ui.trTab = 'session'; app.go('health/training');
}

function workoutLogger(root, w) {
  const S = app.settings, st = app.store;
  const tpl = S.workoutTemplates[w.templateKey];
  const eq = st.all('equipment');
  const prevW = st.where('workouts', (x) => x.templateKey === w.templateKey && x.status === 'complete' && x.id !== w.id).sort((a, b) => b.startTs - a.startTs)[0];
  const save = (silent = true) => st.put('workouts', w, { silent });
  const elapsedEl = h('span', { class: 'mono' });
  const tick = () => { const m = (st.now() - w.startTs) / 60000; elapsedEl.textContent = fmtClock(st.now() - w.startTs); if (m > 45 && !w.warned45) { w.warned45 = true; save(); toast('Past 45 min. Consider rescheduling lower-priority accessories — never rush rest or form.', { ms: 6000 }); } };
  elapsedEl.dataset.tickfn = '1'; elapsedEl._tick = tick; tick();
  root.append(h('div', { class: 'card hero' }, h('div', { class: 'row between' }, h('div', null, h('div', { class: 'label' }, 'Active session'), h('h3', { style: { margin: 0 } }, w.name)), h('div', { class: 'big' }, elapsedEl)),
    h('div', { class: 'small muted' }, 'Warm up first. Clean reps, 1–3 in reserve. Tap ✓ on a set to start the rest timer.')));
  for (const ex of tpl.exercises) {
    const rows = w.sets.filter((s) => s.exId === ex.id);
    if (!rows.length) continue;
    const prevSets = prevW?.sets?.filter((s) => s.exId === ex.id) || [];
    const incr = eq.find((e) => e.name === 'Dumbbells')?.increment;
    const sug = progressionSuggestion(ex, prevSets, incr);
    const cur = rows[0].exName;
    const card = h('div', { class: 'card' },
      h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, cur, rows[0].substituted ? h('span', { class: 'pill warn', style: { marginLeft: '6px' } }, 'sub') : null),
        h('span', { class: 'small muted' }, `${repLabel(ex)} · ${ex.rest}s`)),
      prevSets.length ? h('div', { class: 'tiny muted' }, 'Last: ', prevSets.filter((s) => s.done).map((s) => `${s.load ?? '—'}×${s.reps ?? '—'}`).join(', ')) : h('div', { class: 'tiny muted' }, 'No previous data — pick a load you can do with good form.'),
      h('div', { class: `tiny ${sug.action === 'increase' ? 'ok' : sug.action === 'reduce' ? 'warnc' : 'muted'}` }, '➜ ', sug.why, sug.action === 'increase' && sug.load ? h('button', { class: 'btn sm', style: { marginLeft: '6px', minHeight: '28px' }, onclick: () => { rows.forEach((r) => { if (!r.done) r.load = sug.load; }); save(false); } }, 'Approve') : null),
      h('div', { class: 'setrow tiny muted', style: { marginTop: '8px' } }, h('span', null, 'Set'), h('span', null, 'kg'), h('span', null, ex.unit === 'sec' ? 'sec' : 'reps'), h('span', null, 'RIR'), h('span')),
      rows.map((s) => {
        const mk = (k, ph) => h('input', { type: 'number', inputmode: 'decimal', value: s[k] ?? '', placeholder: ph, 'aria-label': `${cur} set ${s.setNo} ${k}`, oninput: (e) => { s[k] = e.target.value === '' ? null : Number(e.target.value); save(); } });
        const chk = h('button', { class: 'check', role: 'checkbox', 'aria-checked': String(s.done), 'aria-label': `Set ${s.setNo} done`, onclick: () => { s.done = !s.done; chk.setAttribute('aria-checked', String(s.done)); chk.textContent = s.done ? '✓' : ''; save(); if (s.done) { startRest(ex.rest); beep('ok', S.commander.sound); } } }, s.done ? '✓' : '');
        return h('div', { class: 'setrow' }, h('span', { class: 'n' }, s.setNo), mk('load', prevSets[s.setNo - 1]?.load ?? 'kg'), mk('reps', s.planned), mk('rir', '1–3'), chk);
      }),
      h('div', { class: 'row wrap', style: { marginTop: '4px' } },
        h('button', { class: 'btn sm ghost', onclick: () => { const last = rows[rows.length - 1]; w.sets.splice(w.sets.indexOf(last) + 1, 0, { ...last, setNo: last.setNo + 1, reps: null, rir: null, done: false }); save(false); } }, '+ Set'),
        rows.length > 1 ? h('button', { class: 'btn sm ghost', onclick: () => { const last = rows[rows.length - 1]; if (!last.done) { w.sets.splice(w.sets.indexOf(last), 1); save(false); } } }, '− Set') : null,
        ex.alt ? h('button', { class: 'btn sm ghost', onclick: () => { const nn = cur === ex.name ? ex.alt : ex.name; rows.forEach((r) => { r.exName = nn; r.substituted = nn !== ex.name; }); save(false); } }, `⇄ ${cur === ex.name ? ex.alt : ex.name}`) : null,
        h('button', { class: 'btn sm ghost', onclick: () => { rows.forEach((r) => r.formIssue = !r.formIssue); save(false); toast(rows[0].formIssue ? 'Form/recovery issue noted — next time suggests holding or reducing.' : 'Flag cleared'); } }, rows[0].formIssue ? '⚑ Form flagged' : '⚑ Form issue')));
    root.append(card);
  }
  const notes = h('textarea', { placeholder: 'Notes, difficulty, how you felt…', oninput: (e) => { w.notes = e.target.value; save(); } }, w.notes || '');
  root.append(h('div', { class: 'card' }, h('label', { class: 'field' }, h('span', null, 'Session notes'), notes),
    h('div', { class: 'grid g2' },
      h('button', { class: 'btn primary', onclick: async () => { const done = w.sets.filter((s) => s.done).length; if (!done && !(await confirmDialog('No sets ticked', 'Finish anyway?'))) return; await save(); await app.actions.completeWorkout(w.id); beep('xp', S.commander.sound); toast('Session logged. Protein and a quick shower.'); } }, '✓ Finish session'),
      h('button', { class: 'btn', onclick: async () => { const remaining = tpl.exercises.slice(-2).map((e) => e.id); w.sets = w.sets.filter((s) => s.done || !remaining.includes(s.exId)); await save(false); toast('Shortened: last accessories removed for today.'); } }, '✂ Shorten (drop accessories)'),
      h('button', { class: 'btn danger', onclick: async () => { if (await confirmDialog('Stop safely?', 'Stopping is always allowed. Partial sets are kept. Seek medical help for chest pain, fainting or serious symptoms.', { ok: 'Stop' })) { w.status = 'stopped'; w.endTs = st.now(); await save(false); } } }, '■ Stop safely'),
      h('button', { class: 'btn ghost', onclick: async () => { if (await confirmDialog('Discard session?', 'Deletes this in-progress session.', { ok: 'Discard', danger: true })) await st.remove('workouts', w.id); } }, 'Discard'))));
}

/** Quick workout: one tick per exercise. Reps are optional. Finishes itself when everything is ticked. */
function simpleLogger(root, w) {
  const S = app.settings, st = app.store;
  const tpl = S.workoutTemplates[w.templateKey];
  const save = (silent = true) => st.put('workouts', w, { silent });
  const elapsedEl = h('span', { class: 'mono' });
  const tick = () => { elapsedEl.textContent = fmtClock(st.now() - w.startTs); };
  elapsedEl.dataset.tickfn = '1'; elapsedEl._tick = tick; tick();
  const finish = async () => { await save(); await app.actions.completeWorkout(w.id); beep('xp', S.commander.sound); toast(`${w.name} done. Core goal ticked.`); };
  const exs = tpl.exercises.filter((ex) => w.sets.some((s) => s.exId === ex.id));
  const doneCount = () => exs.filter((ex) => w.sets.filter((s) => s.exId === ex.id).every((s) => s.done)).length;
  const countEl = h('span', { class: 'pill' });
  const upd = () => { countEl.textContent = `${doneCount()}/${exs.length}`; };
  upd();
  root.append(h('div', { class: 'card hero' }, h('div', { class: 'row between' }, h('div', null, h('div', { class: 'label' }, 'Workout'), h('h3', { style: { margin: 0 } }, w.name)), h('div', { class: 'big' }, elapsedEl)),
    h('div', { class: 'row between', style: { marginTop: '6px' } }, h('div', { class: 'small muted' }, 'Each exercise: sets to failure, good form. Tick it when done. Tap a figure to see how.'), countEl)));
  root.append(h('div', { class: 'card' }, h('div', { class: 'list' }, exs.map((ex) => {
    const rows = w.sets.filter((s) => s.exId === ex.id);
    const name = rows[0].exName;
    const isDone = () => rows.every((r) => r.done);
    const chk = h('button', { class: 'check', role: 'checkbox', 'aria-checked': String(isDone()), 'aria-label': `${name} done`, style: { width: '40px', height: '40px' }, onclick: async () => {
      const v = !isDone(); rows.forEach((r) => { r.done = v; }); chk.setAttribute('aria-checked', String(v)); chk.textContent = v ? '✓' : ''; upd(); await save();
      if (v) beep('ok', S.commander.sound);
      if (doneCount() === exs.length) await finish();
    } }, isDone() ? '✓' : '');
    const reps = h('details', null, h('summary', { class: 'tiny muted' }, 'Log reps (optional)'), h('div', { class: 'row wrap', style: { marginTop: '4px' } }, rows.map((r) => h('input', { type: 'number', inputmode: 'numeric', style: { width: '80px' }, value: r.reps ?? '', placeholder: `Set ${r.setNo}`, 'aria-label': `${name} set ${r.setNo} ${ex.unit === 'sec' ? 'seconds' : 'reps'}`, oninput: (e) => { r.reps = e.target.value === '' ? null : Number(e.target.value); save(); } }))));
    return h('div', { class: 'item', style: { alignItems: 'flex-start' } }, chk, h('div', { class: 'grow' }, h('div', { style: { fontWeight: 600 } }, name), h('div', { class: 'tiny muted' }, repLabel(ex), ' · ', h('a', { href: '#', onclick: (e) => { e.preventDefault(); howTo(ex); } }, 'how to')), reps), demoThumb(ex));
  }))));
  root.append(h('div', { class: 'grid g2' },
    h('button', { class: 'btn primary', onclick: finish }, 'Finish workout'),
    h('button', { class: 'btn ghost', onclick: async () => { if (await confirmDialog('Discard workout?', 'Deletes this in-progress workout.', { ok: 'Discard', danger: true })) await st.remove('workouts', w.id); } }, 'Discard')));
}

// ---------------- Body ----------------
function body(root) {
  const S = app.settings, st = app.store, P = S.profile;
  if (!S.modules.body) { root.append(h('div', { class: 'card' }, 'Body metrics disabled in Settings.')); return; }
  const ents = st.all('body').sort((a, b) => a.date < b.date ? -1 : 1);
  const w = ents.filter((e) => isNum(e.weightKg)).map((e) => ({ date: e.date, value: e.weightKg }));
  const avg = rollingAvg(w, 7);
  const latest = w[w.length - 1]?.value ?? P.startWeightKg;
  const age = P.ageAtStart != null ? P.ageAtStart + Math.floor(daysBetween(S.campaignStart, app.today) / 365.25) : null;
  const b = S.modules.bmi ? bmi(latest, P.heightCm) : null;
  const rmr = mifflin(latest, P.heightCm, age, P.sex || 'male');
  root.append(h('div', { class: 'grid g2' },
    h('div', { class: 'stat' }, h('div', { class: 'label' }, '7-day avg weight'), h('div', { class: 'v' }, avg.length ? `${round(avg[avg.length - 1].avg, 1)} kg` : P.startWeightKg ? `${P.startWeightKg} kg (baseline)` : 'Unset')),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Latest waist'), h('div', { class: 'v' }, (() => { const x = ents.filter((e) => isNum(e.waistCm)).pop(); return x ? `${x.waistCm} cm` : 'Unset'; })())),
    b ? h('div', { class: 'stat' }, h('div', { class: 'label' }, 'BMI (info only)'), h('div', { class: 'v' }, round(b, 1))) : null,
    rmr ? h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Est. resting kcal'), h('div', { class: 'v' }, Math.round(rmr))) : null),
    h('p', { class: 'tiny dim' }, 'Estimates are informational, not diagnostic labels or measurements. Body weight carries no moral meaning. Weigh under the same conditions; trends matter more than single readings.'));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Weight trend'), chart([{ name: 'Weight', points: w.map((p) => ({ x: p.date, y: p.value })), color: 'var(--dim)' }, { name: '7-day avg', points: avg.map((p) => ({ x: p.date, y: round(p.avg, 2) })) }], { title: 'Weight trend' })));
  const waist = ents.filter((e) => isNum(e.waistCm));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Waist trend'), chart([{ name: 'Waist cm', points: waist.map((e) => ({ x: e.date, y: e.waistCm })), color: 'var(--info)' }], { title: 'Waist trend' })));
  root.append(healthReview());
  root.append(collectionView({ coll: 'body', title: 'Measurements', csvName: 'body', defaults: () => ({ date: app.today }), sort: (a, b) => (a.date < b.date ? 1 : -1),
    fields: [{ key: 'date', label: 'Date', type: 'date', required: true }, { key: 'weightKg', label: 'Weight kg', type: 'number', step: '0.1' }, { key: 'waistCm', label: 'Waist cm', type: 'number', step: '0.1' }, { key: 'chestCm', label: 'Chest cm', type: 'number' }, { key: 'armCm', label: 'Arm cm', type: 'number' }, { key: 'shoulderCm', label: 'Shoulders cm', type: 'number' }, { key: 'energy', label: 'Energy (1–5)', type: 'number' }, { key: 'recovery', label: 'Recovery (1–5)', type: 'number' }, { key: 'conditions', label: 'Conditions (e.g. after toilet, before food)', type: 'text' }, { key: 'note', label: 'Note', type: 'text' }],
    row: (e) => ({ title: e.date, sub: [isNum(e.weightKg) && `${e.weightKg} kg`, isNum(e.waistCm) && `waist ${e.waistCm}`, isNum(e.energy) && `energy ${e.energy}/5`].filter(Boolean).join(' · ') || '—', right: e.photoId ? '📷' : '' }) }));
  if (S.modules.photos) root.append(h('div', { class: 'card' }, h('h3', null, 'Private progress photo'), h('p', { class: 'small muted' }, 'Stored only on this device. Can be excluded from backups.'), h('input', { type: 'file', accept: 'image/*', onchange: async (e) => { const f = e.target.files[0]; if (!f) return; const dataUrl = await readPhoto(f); const a = await st.put('attachments', { dataUrl, kind: 'body', linkedType: 'body', date: app.today }); const ex = st.where('body', (b) => b.date === app.today)[0]; await st.put('body', { ...(ex || { date: app.today }), photoId: a.id }); toast('Photo saved privately'); } }),
    h('div', { class: 'row wrap', style: { marginTop: '8px' } }, st.where('attachments', (a) => a.kind === 'body').slice(-8).map((a) => h('img', { class: 'photo', src: a.dataUrl, alt: `Progress photo ${a.date}` })))));
}
function healthReview() {
  const st = app.store, today = app.today;
  const ents = st.all('body');
  const win = (from, to, k) => { const v = ents.filter((e) => e.date >= from && e.date <= to && isNum(e[k])).map((e) => e[k]); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const a = addDays(today, -21), b = addDays(today, -42);
  const waistNow = win(addDays(a, 1), today, 'waistCm'), waistPrev = win(addDays(b, 1), a, 'waistCm');
  const wNow = win(addDays(today, -7), today, 'weightKg'), wPrev = win(addDays(today, -28), addDays(today, -21), 'weightKg');
  const pr = personalRecords(st.all('workouts').filter((w) => w.date > a)), prPrev = personalRecords(st.all('workouts').filter((w) => w.date <= a && w.date > b));
  const common = Object.keys(pr).filter((k) => prPrev[k]);
  const strengthUp = common.length ? common.filter((k) => pr[k].e1rm > prPrev[k].e1rm).length / common.length >= 0.5 : null;
  let msg;
  if (waistNow == null || waistPrev == null || strengthUp == null) msg = 'Insufficient data for a 3-week review (need waist entries and workouts across 6 weeks). Keep logging.';
  else if (waistNow < waistPrev && strengthUp) msg = 'Waist trending down and strength trending up: maintain the current plan.';
  else if (waistNow >= waistPrev && !strengthUp) msg = 'Neither waist nor strength improved with consistent data. Review nutrition and training (not an automatic calorie cut).';
  else msg = 'Mixed signals. Keep consistent for another block before changing anything.';
  if (wNow != null && wPrev != null && (wPrev - wNow) / wPrev > 0.01 * 3) msg += ' Weight is dropping quickly — check intake is adequate and energy is good.';
  return h('div', { class: 'card flat' }, h('div', { class: 'label' }, '3-week health review'), h('div', { class: 'small' }, msg), h('div', { class: 'tiny dim' }, 'No guaranteed timelines. Not medical advice.'));
}

// ---------------- Sleep ----------------
function sleepView(root) {
  const S = app.settings, st = app.store;
  const ents = st.all('sleep').sort((a, b) => a.date < b.date ? -1 : 1);
  const last = ents[ents.length - 1];
  root.append(h('div', { class: 'card hero' }, h('div', { class: 'label' }, 'Sleep target'), h('div', { class: 'big' }, `${S.sleep.targetMinH}–${S.sleep.targetMaxH} h`), h('div', { class: 'small muted' }, `Ideal ~${S.sleep.idealH} h. Default opportunity ${S.sleep.bed} → ${S.sleep.wake} (${round(((24 * 60 - toMin(S.sleep.bed)) + toMin(S.sleep.wake)) / 60, 1)} h). Disrupted night? Wake later — adequate sleep beats the 05:00 target.`),
    last ? h('div', { class: 'small', style: { marginTop: '6px' } }, `Last: ${last.date} · ${round(last.hours, 2)} h · quality ${last.quality ?? '?'}/5${last.interrupted ? ' · interrupted' : ''}`) : null));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Duration (14 nights)'), chart([{ name: 'Hours', points: ents.slice(-14).map((e) => ({ x: e.date, y: round(e.hours, 2) })) }], { type: 'bar', target: S.sleep.idealH, title: 'Sleep hours' })));
  root.append(collectionView({ coll: 'sleep', title: 'Sleep log', csvName: 'sleep', defaults: () => ({ date: app.today, bed: S.sleep.bed, wake: S.sleep.wake }), sort: (a, b) => (a.date < b.date ? 1 : -1),
    fields: [{ key: 'date', label: 'Wake date', type: 'date', required: true }, { key: 'bed', label: 'Bedtime (previous evening)', type: 'time', required: true }, { key: 'wake', label: 'Wake time', type: 'time', required: true }, { key: 'awakeMin', label: 'Minutes awake overnight', type: 'number' }, { key: 'interrupted', label: 'Interrupted (parenting night)', type: 'toggle' }, { key: 'quality', label: 'Quality (1–5)', type: 'number' }, { key: 'note', label: 'Note', type: 'text' }],
    transform: (r) => { const bedTs = zonedTs(addDays(r.date, toMin(r.bed) > 12 * 60 ? -1 : 0), r.bed, S.tz); const wakeTs = zonedTs(r.date, r.wake, S.tz); return { ...r, bedTs, wakeTs, hours: Math.max(0, (wakeTs - bedTs) / 3600000 - (r.awakeMin || 0) / 60) }; },
    onSaved: async (r) => { if (r.hours >= S.sleep.targetMinH && r.hours <= S.sleep.targetMaxH + 1) await award(st, `sleep:${r.date}`, 'sleep', { date: r.date }); else await reverse(st, `sleep:${r.date}`); },
    row: (e) => ({ title: `${e.date} · ${round(e.hours, 2)} h`, sub: `${e.bed} → ${e.wake}${e.interrupted ? ' · interrupted' : ''}${e.quality ? ` · Q${e.quality}` : ''}` }) }));
}

// ---------------- Activity ----------------
function activity(root, cardioOnly) {
  const S = app.settings, st = app.store, date = app.today;
  const ws = weekStart(date);
  const wk = st.where('activity', (a) => a.date >= ws && a.date <= addDays(ws, 6));
  const modMin = wk.filter((a) => a.moderate).reduce((s, a) => s + (a.minutes || 0), 0);
  const stepsToday = st.where('activity', (a) => a.date === date).reduce((s, a) => s + (a.steps || 0), 0);
  root.append(h('div', { class: 'grid g2' },
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Moderate min this week'), h('div', { class: 'v' }, `${modMin} / ${S.targets.cardioMinPerWeek}`), bar((modMin / S.targets.cardioMinPerWeek) * 100, modMin >= S.targets.cardioMinPerWeek ? 'ok' : '')),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Steps today'), h('div', { class: 'v' }, stepsToday || '—'), h('div', { class: 'tiny muted' }, `Aspiration ${S.targets.steps}; adapt to circumstances`))));
  const c = S.cardio[dayKey(date)];
  if (c) root.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('div', null, h('div', { class: 'label' }, "Today's cardio"), h('div', null, `${c.type} · ${c.min} min`)), h('button', { class: 'btn sm primary', onclick: async () => { await st.put('activity', { date, type: c.type, minutes: c.min, moderate: c.moderate }); const occ = st.get('occurrences', `blk:${date}:m_cardio`); if (occ && occ.status !== 'complete') await app.actions.setStatus(occ.id, 'complete'); toast('Logged'); } }, 'Log as done')),
    h('p', { class: 'tiny dim' }, 'Sunday walk can move to daytime to protect recovery. Manual logging — a PWA cannot read Apple Health.')));
  root.append(collectionView({ coll: 'activity', title: cardioOnly ? 'Cardio & activity log' : 'Activity log', csvName: 'activity', defaults: () => ({ date, moderate: true }), sort: (a, b) => (a.date < b.date ? 1 : -1),
    fields: [{ key: 'date', label: 'Date', type: 'date', required: true }, { key: 'type', label: 'Type', type: 'text', required: true }, { key: 'minutes', label: 'Minutes', type: 'number' }, { key: 'moderate', label: 'Moderate intensity or higher', type: 'toggle' }, { key: 'steps', label: 'Steps', type: 'number' }, { key: 'note', label: 'Note', type: 'text' }],
    row: (a) => ({ title: `${a.type || 'Activity'}${a.minutes ? ` · ${a.minutes} min` : ''}`, sub: `${a.date}${a.moderate ? ' · moderate' : ''}`, right: a.steps ? `${a.steps} steps` : '' }) }));
}

// ---------------- Habits ----------------
function habits(root) {
  const st = app.store, date = app.today;
  root.append(h('p', { class: 'small muted' }, 'Replacement habits. Tick “kept” when you chose the replacement today. No shame for a slip — note it and move on.'));
  const hs = st.where('habits', (x) => x.active);
  root.append(h('div', { class: 'card' }, hs.length ? h('div', { class: 'list' }, hs.map((x) => {
    const id = `hl:${x.id}:${date}`; const log = st.get('habitLogs', id);
    const set = async (status) => { if (log?.status === status) { await st.remove('habitLogs', id); await reverse(st, `habit:${x.id}:${date}`); return; } await st.put('habitLogs', { id, habitId: x.id, date, status }); if (status === 'kept') await award(st, `habit:${x.id}:${date}`, 'habit', { date, label: x.to }); else await reverse(st, `habit:${x.id}:${date}`); };
    return h('div', { class: 'item' }, h('div', { class: 'grow' }, h('div', { class: 'small muted' }, x.from, ' →'), h('div', null, x.to)),
      h('button', { class: 'chip', 'aria-pressed': String(log?.status === 'kept'), onclick: () => set('kept') }, 'Kept'), h('button', { class: 'chip', 'aria-pressed': String(log?.status === 'slipped'), onclick: () => set('slipped') }, 'Slip'));
  })) : empty('🔁', 'No active habits.')));
  root.append(collectionView({ coll: 'habits', title: 'Manage habits', fields: [{ key: 'from', label: 'Old habit', type: 'text', required: true }, { key: 'to', label: 'Replacement', type: 'text', required: true }, { key: 'active', label: 'Active', type: 'toggle', default: true }], row: (x) => ({ title: x.to, sub: `instead of ${x.from}`, right: x.active ? 'on' : 'off' }), search: false }));
}
