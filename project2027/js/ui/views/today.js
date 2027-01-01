import { h, sheet, toast, ring, bar, xpFloat, beep, confirmDialog, formSheet, empty, seg } from '../dom.js';
import { app } from '../ctx.js';
import { CATEGORIES, MISSION_TYPES } from '../../core/defaults.js';
import { localMinutes, localTime, fmtDateLong, campaignDay, fmtClock, toMin, fromMin, addDays, fmtDuration, daysBetween } from '../../core/time.js';
import { STATUS, fitTasks, eveningCapacity, labelFor, independentPlay } from '../../core/schedule.js';
import { lifetimeXp, levelFor, rankFor, xpOnDate, allXp, trainingXp } from '../../core/xp.js';
import { taskFields, taskToForm, formToTask } from './life.js';
import { editRecord } from '../crud.js';
import { message, contextFor, speak } from '../../core/coach.js';
import { fluidTotals } from '../../core/calc.js';
import { hydrationCard, fastingCard } from './health.js';
import { award } from '../../core/xp.js';

const catColor = (c) => CATEGORIES[c]?.color || '#777';

export async function todayView(root) {
  const { store, actions } = app;
  const date = store.today();
  const S = store.settings;
  await actions.ensureDay(date);
  const plan = actions.plan(date);
  const occs = actions.dayOccurrences(date);
  const occMap = new Map(occs.map((o) => [o.id, o]));
  const stats = actions.stats(date);
  const core = actions.core(date);
  const nowMin = localMinutes(store.now(), S.tz);
  const events = store.all('xpEvents');
  const lifetime = lifetimeXp(events), level = levelFor(lifetime, S.levelXp), rank = rankFor(level);
  const ov = actions.override(date) || {};
  const sel = actions.evening(date);
  const tasks = actions.todaysTasks(date);
  const openTasks = tasks.filter((t) => !['complete', 'skipped', 'excused', 'na', 'deferred'].includes(t.occ?.status) && t.period.due <= date);
  const laterTasks = tasks.filter((t) => t.period.due > date && t.occ?.status !== 'complete');
  const dueTasks = tasks.filter((t) => !laterTasks.includes(t));
  const fit = fitTasks(openTasks, plan.blocks, S, plan.tplKey);
  const checkBlocks = plan.blocks.filter((b) => b.checkable !== false);
  const current = plan.blocks.find((b) => b.startMin <= nowMin && nowMin < b.endMin && !b.marker);
  const upcoming = checkBlocks.filter((b) => { const o = occMap.get(b.occId); return o && !['complete', 'skipped', 'excused', 'na', 'deferred'].includes(o.status) && b.endMin > nowMin; });
  const next = upcoming[0];
  const overdue = checkBlocks.filter((b) => { const o = occMap.get(b.occId); return o && o.status === 'scheduled' && b.endMin <= nowMin && b.durMin > 0; }).length + openTasks.filter((t) => t.overdue || t.carriedFrom).length;
  const fl = fluidTotals(actions.fluidsOn(date));
  const expectedFluid = (S.hydrationMilestones.filter(([t]) => toMin(t) <= nowMin).pop() || [0, 0])[1];
  const dayComplete = core.eligible > 0 && core.complete === core.eligible;
  const ctxName = contextFor({ illness: ov.flags?.illness, earlyWake: ov.flags?.earlyWake, section: current?.section, dayComplete, current, nowMin, bedMin: toMin(S.sleep.bed), hydrationBehind: expectedFluid - fl.total, overdue, idleMin: 0 });
  const msg = message(ctxName, S.commander, date + (current?.id || ''));
  const view = S.viewMode || 'simple';
  const bedMs = Math.max(0, (toMin(S.sleep.bed) - nowMin) * 60000);

  // ---------- HERO ----------
  const clockEl = h('span', { class: 'mono' }, localTime(store.now(), S.tz));
  app.ui.tick = () => { clockEl.textContent = localTime(store.now(), S.tz); document.querySelectorAll('[data-timer]').forEach((el) => { const o = store.get('occurrences', el.dataset.timer); if (o?.timerStartTs) el.textContent = fmtClock((o.elapsedMs || 0) + store.now() - o.timerStartTs); }); document.querySelectorAll('[data-tickfn]').forEach((el) => el._tick?.()); };
  const day = campaignDay(S.campaignStart, date);
  root.append(
    h('div', { class: 'card hero' },
      h('div', { class: 'row between' },
        h('div', { class: 'grow' },
          h('div', { class: 'label' }, fmtDateLong(date), ' · ', clockEl),
          h('div', { class: 'huge', style: { margin: '6px 0 2px', fontSize: day >= 1 ? null : 'clamp(28px, 9vw, 44px)' } }, day >= 1 ? `DAY ${day}` : 'TRAINING'),
          day < 1 ? h('div', { class: 'small acc', style: { fontFamily: 'var(--font-head)', letterSpacing: '.1em' } }, `T−${1 - day} TO DAY 1 · ${S.campaignStart}`) : null,
          h('div', { class: 'small muted' }, plan.tplName, plan.flags?.earlyWake ? ' · early wake' : '', plan.flags?.illness ? ' · illness' : '', plan.flags?.recovery ? ' · recovery' : ''),
          h('div', { class: 'row wrap', style: { marginTop: '8px', gap: '6px' } },
            h('span', { class: 'pill acc' }, `${rank} · L${level}`),
            h('span', { class: 'pill' }, day < 1 ? `+${xpOnDate(events.map((e) => ({ ...e, training: false })), date)} training XP` : `+${xpOnDate(events, date)} XP today`),
            h('span', { class: 'pill' }, bedMs > 0 ? `${fmtDuration(bedMs)} to lights out` : 'Lights out'))),
        ring(core.pct, core.pct == null ? 'N/A' : `${Math.round(core.pct)}%`, `${core.complete}/${core.eligible} core`)),
    ),
  );
  root.append(coreCard(date, core));
  if (msg) root.append(h('div', { class: 'commander', style: { marginBottom: '10px' } }, h('div', { class: 'badge', 'aria-hidden': 'true' }, 'CO'), h('div', { class: 'grow' }, h('div', { class: 'label' }, 'Commander'), h('div', { class: 'msg' }, msg)), S.commander.speech ? h('button', { class: 'iconbtn', 'aria-label': 'Speak message', onclick: () => speak(msg, S.commander) }, '🔊') : null));

  // ---------- Banners ----------
  const banners = [];
  const lastBackup = S.backup.lastAt;
  if (!lastBackup || daysBetween(lastBackup.slice(0, 10), date) >= S.backup.reminderDays) banners.push(h('div', { class: 'banner' }, '💾', h('div', { class: 'grow' }, lastBackup ? `Last backup ${daysBetween(lastBackup.slice(0, 10), date)} days ago.` : 'No backup yet. Browser storage can be cleared — export one.'), h('button', { class: 'btn sm', onclick: () => app.go('settings/data') }, 'Backup')));
  for (const p of sel.prompts) banners.push(h('div', { class: 'banner' }, '❓', h('div', { class: 'grow' }, `${labelFor(p, S)} workload unknown. Is it available?`), availabilityButtons(p)));
  if (plan.conflicts.length) banners.push(h('div', { class: 'banner', style: { borderColor: 'var(--bad)' } }, '⚠️', h('div', { class: 'grow' }, `Schedule conflict: ${plan.conflicts.map(([a, b]) => `${a.title} ↔ ${b.title}`).join('; ')}`)));
  const reviewDue = S.reviewDates.find((r) => r.date === date);
  if (reviewDue) banners.push(h('div', { class: 'banner' }, '🎖️', h('div', { class: 'grow' }, `${reviewDue.label} today.`), h('button', { class: 'btn sm', onclick: () => app.go('progress/reviews') }, 'Open')));
  if (!S.presetLoaded && !S.ownerName) banners.push(h('div', { class: 'banner' }, '🪪', h('div', { class: 'grow' }, 'Generic defaults active. Import your private preset to load your profile and weekly pattern.'), h('button', { class: 'btn sm', onclick: () => app.go('settings/data') }, 'Import')));
  root.append(...banners);

  // ---------- NEXT UP ----------
  const nextCard = h('div', { class: 'card' });
  if (current && !current.marker) {
    const o = occMap.get(current.occId);
    nextCard.append(h('div', { class: 'label' }, 'Now · ', current.start, '–', current.end), h('h3', { style: { margin: '4px 0' } }, current.title),
      h('div', { class: 'small muted' }, `${Math.max(0, Math.round(current.endMin - nowMin))} min remaining in block`),
      o ? blockActions(o, current) : null);
  }
  if (next && next !== current) {
    nextCard.append(current ? h('hr') : null, h('div', { class: 'label' }, 'Next action · ', next.start), h('div', { class: 'row' }, h('i', { class: 'catbar', style: { width: '4px', height: '28px', background: catColor(next.cat), borderRadius: '4px' } }), h('div', { class: 'grow', style: { fontWeight: 600 } }, next.title), h('span', { class: 'mono small muted' }, `in ${Math.max(0, Math.round(next.startMin - nowMin))}m`)));
  }
  if (!current && !next) nextCard.append(h('div', { class: 'label' }, 'Next action'), h('div', null, dayComplete ? 'Core goals done. 100%. Anything else is bonus.' : 'No more timed blocks today.'), h('button', { class: 'btn sm', style: { marginTop: '8px' }, onclick: () => debrief(date) }, 'End-of-day debrief'));
  // Next 3 actionable
  const next3 = [...upcoming.filter((b) => b !== current).slice(0, 3).map((b) => ({ kind: 'b', b })), ...fit.windows.flatMap((w) => w.items).slice(0, 3).map((t) => ({ kind: 't', t }))].slice(0, 3);
  if (next3.length) nextCard.append(h('hr'), h('div', { class: 'label' }, 'Next 3 actionable'), h('div', { class: 'list' }, next3.map((x) => x.kind === 'b' ? occRow(occMap.get(x.b.occId), x.b, nowMin) : taskRow(x.t))));
  root.append(nextCard);

  // ---------- Quick strip ----------
  root.append(h('h2', { class: 'h' }, 'Quick actions'));
  root.append(h('div', { class: 'grid md2' }, hydrationCard(date, { compact: true }), S.modules.fasting ? fastingCard({ compact: true }) : null));
  root.append(eveningCard(date, sel));
  root.append(prioritiesCard(date, ov));

  // ---------- Day tools ----------
  const inboxOpen = store.where('inbox', (i) => i.status === 'open').length;
  root.append(h('div', { class: 'card flat' }, h('div', { class: 'row wrap' },
    flagChip(date, ov, 'earlyWake', '👶 Kids up early'),
    flagChip(date, ov, 'illness', '🤒 Illness'),
    flagChip(date, ov, 'recovery', '🛌 Recovery'),
    flagChip(date, ov, 'kindyHoliday', '🏖️ Childcare closed'),
    flagChip(date, ov, 'tooTired', '😴 Too tired for car work'),
    h('button', { class: 'chip', onclick: () => addBlockSheet(date) }, '＋ Block'),
    h('button', { class: 'chip', onclick: () => app.go('life/inbox') }, `📥 Inbox ${inboxOpen}`),
    h('button', { class: 'chip', onclick: () => briefing(date) }, '📋 Briefing'),
    h('button', { class: 'chip', onclick: () => debrief(date) }, '🧾 Debrief'))),
    h('div', { class: 'row between', style: { margin: '14px 2px 0' } }, h('h2', { class: 'h', style: { margin: 0 } }, 'Timeline'), seg([['simple', 'Simple'], ['expanded', 'Expanded']], view, async (v) => { await store.saveSettings({ viewMode: v }); })));

  // ---------- Timeline ----------
  const sections = [['morning', 'Morning'], ['day', plan.tplKey === 'home' ? 'Family / daytime' : 'Childcare day / daytime'], ['evening', 'Evening']];
  for (const [key, label] of sections) {
    const bl = plan.blocks.filter((b) => b.section === key);
    const st = bl.filter((b) => b.checkable !== false).map((b) => occMap.get(b.occId)).filter(Boolean);
    const done = st.filter((o) => o.status === 'complete').length;
    const isCur = current?.section === key || (!current && key === (nowMin < 420 ? 'morning' : nowMin < 1140 ? 'day' : 'evening'));
    const extra = key === 'day' ? h('div', { class: 'small muted', style: { padding: '4px 2px 8px' } }, `Independent-play opportunities: ${independentPlay(bl)} min (flexible, supervised, never compulsory). Buffer reserved: ${fit.bufferReserve} min.`) : null;
    root.append(h('details', { class: 'sect', open: view === 'expanded' || isCur },
      h('summary', null, label, h('span', { class: 'pill', style: { marginLeft: '8px' } }, `${done}/${st.length}`)),
      h('div', { class: 'body' }, extra, h('div', { class: 'list' }, bl.map((b) => b.checkable === false ? markerRow(b) : occRow(occMap.get(b.occId), b, nowMin))))));
  }
  // Recurring tasks
  const doneTasks = dueTasks.filter((t) => t.occ?.status === 'complete').length;
  root.append(h('details', { class: 'sect', open: view === 'expanded' },
    h('summary', null, 'Recurring tasks', h('span', { class: 'pill', style: { marginLeft: '8px' } }, `${doneTasks}/${dueTasks.length}`), overdue ? h('span', { class: 'pill bad', style: { marginLeft: '6px' } }, `${overdue} overdue`) : null),
    h('div', { class: 'body' },
      h('div', { class: 'small muted', style: { margin: '0 2px 8px' } }, `Fits ${fit.used}/${fit.capacity} min of supervised/buffer windows. Waiting time (laundry etc.): ${fit.waiting} min.`, fit.unplaced.length ? h('span', { class: 'warnc' }, ` ${fit.unplaced.length} won't fit today — kept in backlog.`) : null),
      dueTasks.length ? h('div', { class: 'list' }, dueTasks.map((t) => taskRow(t, fit))) : empty('🧹', 'No recurring tasks due today. Activate tasks in Life → Household.'),
      laterTasks.length ? h('details', { style: { marginTop: '8px' } }, h('summary', { class: 'small muted', style: { cursor: 'pointer', padding: '6px 2px' } }, `Later this period (${laterTasks.length}) — not counted until due`), h('div', { class: 'list' }, laterTasks.map((t) => taskRow(t, fit)))) : null)));
  const cap = eveningCapacity(S);
  root.append(h('p', { class: 'tiny dim', style: { textAlign: 'center', marginTop: '16px' } }, `Weekly evening mission capacity ${cap.total / 60} h incl. protected gaming (${(cap.work / 60).toFixed(1)} h work). Not unlimited.`));
}

function availabilityButtons(cat) {
  const set = async (v) => { await app.store.saveSettings({ availability: { [cat]: v } }); toast(`${labelFor(cat, app.settings)}: ${v}`); };
  return h('div', { class: 'row' }, h('button', { class: 'btn sm', onclick: () => set('available') }, 'Yes'), h('button', { class: 'btn sm ghost', onclick: () => set('unavailable') }, 'No'));
}

function flagChip(date, ov, flag, label) {
  const on = !!ov.flags?.[flag];
  return h('button', { class: 'chip', 'aria-pressed': String(on), onclick: async () => {
    await app.actions.setOverride(date, { flags: { [flag]: !on } });
    if (!on && flag === 'illness') toast('Recovery is the assignment. Training excused — no penalty.');
    if (!on && flag === 'earlyWake') toast('Shortened morning: non-essentials excused.');
  } }, label);
}

function markerRow(b) { return h('div', { class: 'item' }, h('span', { class: 'time' }, b.start), h('div', { class: 'grow muted' }, '— ', b.title, ' —')); }

export function occRow(o, b, nowMin) {
  if (!o) return h('div');
  const done = o.status === 'complete';
  const resolved = ['excused', 'skipped', 'na', 'deferred'].includes(o.status);
  const isNow = b && b.startMin <= nowMin && nowMin < b.endMin;
  const past = b && b.endMin <= nowMin;
  const timer = o.timerStartTs ? h('span', { class: 'pill acc mono', 'data-timer': o.id }, fmtClock((o.elapsedMs || 0) + app.store.now() - o.timerStartTs)) : o.elapsedMs ? h('span', { class: 'pill mono' }, fmtDuration(o.elapsedMs)) : null;
  const check = h('button', { class: 'check', role: 'checkbox', 'aria-checked': done ? 'true' : resolved ? 'mixed' : 'false', 'aria-label': `${done ? 'Uncheck' : 'Complete'} ${o.title}`, onclick: async (e) => {
    if (o.workout && !done) { app.go('health/training'); return; }
    if (o.mission && !done && !['date', 'gaming', 'recovery', 'prep'].includes(o.mission) && o.mission !== 'pending') { missionSheet(o); return; }
    const before = allXp(app.store.all('xpEvents'));
    await app.actions.toggle(o.id);
    const gain = allXp(app.store.all('xpEvents')) - before;
    if (gain > 0) { xpFloat(gain, e.clientX, e.clientY); beep('xp', app.settings.commander.sound); } else if (!done) beep('ok', app.settings.commander.sound);
  } }, done ? '✓' : resolved ? '–' : '');
  return h('div', { class: `item ${done || resolved ? 'done' : ''} ${isNow ? 'now' : ''} ${past ? 'past' : ''}` },
    check,
    h('span', { class: 'time' }, o.start || ''),
    h('i', { class: 'catbar', style: { background: catColor(o.cat) } }),
    h('div', { class: 'grow' }, h('div', { class: 't' }, o.title, o.protected ? ' 🛡️' : ''),
      h('div', { class: 'tiny muted' }, o.end ? `${o.start}–${o.end}` : '', resolved ? ` · ${STATUS[o.status]}${o.reason ? ': ' + o.reason : ''}` : '', past && o.status === 'scheduled' && b?.durMin ? ' · overdue' : '')),
    timer,
    h('button', { class: 'more', 'aria-label': `Options for ${o.title}`, onclick: () => occMenu(o) }, '⋯'));
}

function blockActions(o, b) {
  return h('div', { class: 'row wrap', style: { marginTop: '10px' } },
    o.timerStartTs ? h('button', { class: 'btn sm', onclick: () => app.actions.stopTimer(o.id) }, '⏸ Stop timer') : h('button', { class: 'btn sm', onclick: () => app.actions.startTimer(o.id) }, '▶ Start timer'),
    o.status !== 'complete' ? h('button', { class: 'btn sm primary', onclick: async () => { if (o.workout) return app.go('health/training'); if (o.mission && !['date', 'gaming', 'recovery', 'prep', 'pending'].includes(o.mission)) return missionSheet(o); await app.actions.setStatus(o.id, 'complete'); beep('xp', app.settings.commander.sound); } }, '✓ Done') : null,
    h('button', { class: 'btn sm ghost', onclick: () => occMenu(o) }, 'More'));
}

function taskRow(t, fit) {
  const o = t.occ || app.store.get('occurrences', t.occId);
  const tpl = t.template;
  const done = o?.status === 'complete';
  const resolved = ['excused', 'skipped', 'na', 'deferred'].includes(o?.status);
  const win = fit?.windows.find((w) => w.items.includes(t));
  return h('div', { class: `item ${done || resolved ? 'done' : ''}` },
    h('button', { class: 'check', role: 'checkbox', 'aria-checked': done ? 'true' : resolved ? 'mixed' : 'false', 'aria-label': `Complete ${tpl.title}`, onclick: async (e) => {
      if (!o) { await app.actions.ensureDay(app.today); }
      const before = allXp(app.store.all('xpEvents'));
      await app.actions.toggle(t.occId);
      const gain = allXp(app.store.all('xpEvents')) - before;
      if (gain > 0) xpFloat(gain, e.clientX, e.clientY);
      await app.store.patch('taskTemplates', tpl.id, { lastDone: done ? tpl.lastDone || null : app.today });
    } }, done ? '✓' : resolved ? '–' : ''),
    h('i', { class: 'catbar', style: { background: catColor(tpl.cat || 'household') } }),
    h('div', { class: 'grow' }, h('div', { class: 't' }, tpl.title),
      h('div', { class: 'tiny muted' }, `${tpl.effortMin || 0} min`, tpl.waitMin ? ` (+${tpl.waitMin} wait)` : '', ` · ${tpl.freq.type}`, win ? ` · fits ${win.start}` : '', t.overdue || t.carriedFrom ? h('span', { class: 'badc' }, ' · overdue') : '', tpl.safety ? ` · ⚠ ${tpl.safety}` : '')),
    o ? h('button', { class: 'more', 'aria-label': `Options for ${tpl.title}`, onclick: () => occMenu(o) }, '⋯') : null);
}

export function occMenu(o) {
  const A = app.actions;
  const reasonInput = h('input', { type: 'text', placeholder: 'Reason (optional)', value: o.reason || '' });
  const set = (st) => async () => { await A.setStatus(o.id, st, reasonInput.value); if (st === 'skipped') toast('Identify what went wrong. Reschedule it. Move forward.'); };
  const body = h('div', null,
    h('div', { class: 'small muted', style: { marginBottom: '8px' } }, `${o.start ? o.start + '–' + (o.end || '') + ' · ' : ''}Status: ${STATUS[o.status] || o.status}${o.elapsedMs ? ' · logged ' + fmtDuration(o.elapsedMs) : ''}`),
    h('label', { class: 'field' }, h('span', null, 'Reason'), reasonInput),
    h('div', { class: 'grid g2' },
      o.timerStartTs ? h('button', { class: 'btn', onclick: async () => { await A.stopTimer(o.id); m.close(); } }, '⏸ Stop timer') : h('button', { class: 'btn', onclick: async () => { await A.startTimer(o.id); m.close(); } }, '▶ Start timer'),
      h('button', { class: 'btn primary', onclick: async () => { await set('complete')(); m.close(); } }, '✓ Complete'),
      h('button', { class: 'btn', onclick: async () => { await set('excused')(); m.close(); } }, 'Excuse (legit)'),
      h('button', { class: 'btn', onclick: async () => { await set('skipped')(); m.close(); } }, 'Skip'),
      h('button', { class: 'btn', onclick: async () => { await set('na')(); m.close(); } }, 'Not applicable'),
      h('button', { class: 'btn', onclick: async () => { await set('scheduled')(); m.close(); } }, 'Reset'),
      h('button', { class: 'btn', onclick: () => { m.close(); rescheduleSheet(o, reasonInput.value); } }, '↪ Reschedule'),
      o.kind === 'block' ? h('button', { class: 'btn', onclick: () => { m.close(); editBlockToday(o); } }, '✎ Edit today only') : null,
      o.kind === 'block' ? h('button', { class: 'btn', onclick: () => { m.close(); editBlockTemplate(o); } }, '✎ Edit for all future days') : null,
      o.kind === 'task' && app.store.get('taskTemplates', o.sourceId) ? h('button', { class: 'btn', onclick: () => { m.close(); editRecord('taskTemplates', taskFields(), taskToForm(app.store.get('taskTemplates', o.sourceId)), { title: 'Edit task (all future)', transform: formToTask }); } }, '✎ Edit task') : null),
    h('p', { class: 'tiny dim' }, 'Excused, rescheduled and N/A items are removed from today\'s denominator with the reason kept. Skips count as missed.'));
  const m = sheet(o.title, body);
}

function rescheduleSheet(o, reason) {
  const fields = [{ key: 'date', label: 'New date', type: 'date', required: true, default: addDays(app.today, 1) }, { key: 'time', label: 'Time (optional)', type: 'time' }, { key: 'reason', label: 'Reason', type: 'text', default: reason }];
  formSheet('Reschedule', fields, {}, async (v) => { await app.actions.reschedule(o.id, v.date, v.time, v.reason); toast(`Moved to ${v.date}. Counted as a compliant plan change.`); });
}

function editBlockToday(o) {
  const date = o.date;
  const fields = [{ key: 'title', label: 'Title', type: 'text', required: true }, { key: 'start', label: 'Start', type: 'time', required: true }, { key: 'end', label: 'End', type: 'time', required: true }];
  formSheet('Edit block (today only)', fields, { title: o.title, start: o.start, end: o.end }, async (v) => {
    const ov = app.actions.override(date) || {};
    await app.actions.setOverride(date, { blockEdits: { ...(ov.blockEdits || {}), [o.sourceId]: v } });
  }, { extra: h('p', { class: 'small muted' }, 'Changes apply to this date only; future recurrence templates are unchanged. Edit templates in Settings → Schedule.'),
    onDelete: async () => { const ov = app.actions.override(date) || {}; await app.actions.setOverride(date, { removedBlocks: [...(ov.removedBlocks || []), o.sourceId] }); await app.store.remove('occurrences', o.id); } });
}

/** Edit the underlying template block (affects every future day using that template). */
function editBlockTemplate(o) {
  const S = app.settings;
  const tplKey = Object.keys(S.templates).find((k) => S.templates[k].blocks.some((b) => b.id === o.sourceId));
  if (!tplKey) { toast(o.sourceId.startsWith('e_') ? 'Evening blocks follow Settings → Evening and the bedtimes in Settings → Schedule.' : 'This block was added for one day only — use "Edit today only".', { ms: 5000 }); return; }
  const b = S.templates[tplKey].blocks.find((x) => x.id === o.sourceId);
  const fields = [{ key: 'title', label: 'Title', type: 'text', required: true }, { key: 'start', label: 'Start', type: 'time', required: true }, { key: 'end', label: 'End', type: 'time', required: true }, { key: 'cat', label: 'Category', type: 'select', options: Object.entries(CATEGORIES).map(([k, v]) => [k, v.label]) }, { key: 'essential', label: 'Essential (kept on early-wake days)', type: 'toggle' }];
  formSheet(`Edit "${S.templates[tplKey].name}" template`, fields, b, async (v) => {
    if (toMin(v.end) < toMin(v.start)) { toast('End is before start'); return; }
    await app.store.saveSettings((s) => { const blk = s.templates[tplKey].blocks.find((x) => x.id === o.sourceId); Object.assign(blk, v); s.templates[tplKey].blocks.sort((a, c) => toMin(a.start) - toMin(c.start)); return s; });
    toast('Template updated for all future days. Completed history is unchanged.');
  }, { extra: h('p', { class: 'small muted' }, `Changes every day that uses the ${S.templates[tplKey].name} template.`),
    onDelete: async () => { await app.store.saveSettings((s) => { s.templates[tplKey].blocks = s.templates[tplKey].blocks.filter((x) => x.id !== o.sourceId); return s; }); } });
}

function addBlockSheet(date) {
  const fields = [{ key: 'title', label: 'Title', type: 'text', required: true }, { key: 'start', label: 'Start', type: 'time', required: true }, { key: 'end', label: 'End', type: 'time', required: true }, { key: 'cat', label: 'Category', type: 'select', options: Object.entries(CATEGORIES).map(([k, v]) => [k, v.label]), default: 'personal' }, { key: 'urgent', label: 'Urgent (show what moves)', type: 'toggle' }];
  formSheet('Add block to today', fields, {}, async (v) => {
    const plan = app.actions.plan(date);
    const s = toMin(v.start), e = toMin(v.end);
    const clashes = plan.blocks.filter((b) => b.durMin && b.startMin < e && s < b.endMin);
    const prot = clashes.filter((b) => b.protected || b.fixed);
    if (clashes.length) {
      const ok = await confirmDialog('This overlaps your plan', `Overlaps: ${clashes.map((b) => `${b.start} ${b.title}`).join('; ')}.${prot.length ? ' Includes PROTECTED/fixed time — only proceed by agreement.' : ''} Overlapped blocks stay visible as conflicts until you reschedule or excuse them.`, { ok: 'Add anyway' });
      if (!ok) return;
    }
    const ov = app.actions.override(date) || {};
    await app.actions.setOverride(date, { extraBlocks: [...(ov.extraBlocks || []), { id: 'x' + Date.now().toString(36), title: v.title, start: v.start, end: v.end, cat: v.cat }] });
  });
}

// ---------- Evening mission ----------
function eveningCard(date, sel) {
  const S = app.settings;
  const ov = app.actions.override(date) || {};
  const mark = (cat, v) => app.actions.setOverride(date, { missionMarks: { [cat]: ov.missionMarks?.[cat] === v ? null : v } });
  const occ = app.store.get('occurrences', `blk:${date}:e_mission`) || app.store.get('occurrences', `blk:${date}:e_date`);
  return h('div', { class: 'card' },
    h('div', { class: 'row between' }, h('div', null, h('div', { class: 'label' }, 'Evening mission'), h('h3', { style: { margin: '2px 0' } }, sel.selected.label, MISSION_TYPES[sel.category]?.protected ? ' 🛡️' : '')),
      occ ? h('span', { class: `pill ${occ.status === 'complete' ? 'ok' : ''}` }, STATUS[occ.status]) : null),
    h('div', { class: 'small muted' }, 'Why: ', sel.reasons.join(' ')),
    sel.selected.next ? h('div', { class: 'small', style: { marginTop: '4px' } }, '➜ ', sel.selected.next) : null,
    sel.candidates.find((c) => c.cat === sel.category)?.safety ? h('div', { class: 'small warnc' }, '⚠ ', sel.candidates.find((c) => c.cat === sel.category).safety) : null,
    sel.warning ? h('div', { class: 'small badc' }, '⚠ ', sel.warning) : null,
    h('div', { class: 'list', style: { marginTop: '6px' } }, sel.candidates.map((c, i) => h('div', { class: 'item', style: { minHeight: '44px', flexWrap: 'wrap' } },
      h('span', { class: 'mono muted' }, `P${i + 1}`), h('div', { class: 'grow' }, h('div', null, c.label, c.cat === sel.category ? ' ✓' : ''), h('div', { class: 'tiny muted' }, c.why)),
      ['date', 'gaming'].includes(c.cat) ? null : h('div', { class: 'row', style: { gap: '4px', width: '100%', paddingLeft: '30px' } },
        ['needed', 'blocked', 'notNeeded'].map((v) => h('button', { class: 'chip', style: { minHeight: '30px', fontSize: '12px', padding: '0 8px' }, 'aria-pressed': String(ov.missionMarks?.[c.cat] === v), onclick: () => mark(c.cat, v) }, { needed: 'Need', blocked: 'Blocked', notNeeded: 'Not needed' }[v])))))),
    h('div', { class: 'row wrap', style: { marginTop: '8px' } },
      occ && occ.status !== 'complete' && !['date', 'gaming'].includes(sel.category) ? h('button', { class: 'btn sm primary', onclick: () => missionSheet(occ) }, '▶ Define outcome & start') : null,
      h('button', { class: 'btn sm ghost', onclick: () => overrideSheet(date, sel) }, 'Override…'),
      ov.eveningOverride ? h('button', { class: 'btn sm ghost', onclick: () => app.actions.setOverride(date, { eveningOverride: null }) }, 'Clear override') : null));
}

function overrideSheet(date, sel) {
  const opts = Object.keys(MISSION_TYPES).map((k) => [k, labelFor(k, app.settings)]);
  formSheet('Override evening mission', [{ key: 'category', label: 'Mission', type: 'select', options: opts, required: true, default: sel.category }, { key: 'reason', label: 'Reason (required)', type: 'text', required: true }], {}, async (v) => {
    if (MISSION_TYPES[sel.auto]?.protected && v.category !== sel.auto) {
      const ok = await confirmDialog('Replace protected time?', `${labelFor(sel.auto, app.settings)} is protected. Only replace it by agreement. Continue?`, { ok: 'Replace by agreement' });
      if (!ok) return;
    }
    await app.actions.setOverride(date, { eveningOverride: v });
  });
}

export function missionSheet(occ) {
  const S = app.settings; const st = app.store;
  const cat = occ.mission;
  const jobs = cat === 'cars' ? st.where('vehicleJobs', (j) => j.status === 'todo' && !j.blocked) : [];
  const assessments = cat === 'study' ? st.where('assessments', (a) => a.status !== 'done') : [];
  const orders = cat === 'spe3dy' ? st.where('orders', (o) => !['shipped', 'done', 'cancelled'].includes(o.status)) : [];
  const projects = cat === 'personal' ? st.where('projects', (p) => p.status === 'active') : [];
  const refOpts = [...jobs.map((j) => [`vehicleJobs:${j.id}`, `🔧 ${j.title}`]), ...assessments.map((a) => [`assessments:${a.id}`, `📚 ${a.title}`]), ...orders.map((o) => [`orders:${o.id}`, `🖨️ ${o.title || o.customer || 'Order'}`]), ...projects.map((p) => [`projects:${p.id}`, `🛠️ ${p.name}`])];
  const running = st.where('sessions', (s) => s.occId === occ.id && !s.endTs)[0];
  if (running) {
    const fields = [{ key: 'completed', label: 'Outcome achieved?', type: 'toggle', default: true }, { key: 'jobsDone', label: 'Completed jobs / notes', type: 'textarea' }, { key: 'markRefDone', label: 'Mark linked item done', type: 'toggle' }, { key: 'nextStep', label: 'Next step', type: 'text' }];
    formSheet(`Finish: ${labelFor(cat, S)}`, fields, {}, async (v) => {
      const end = st.now(); const minutes = Math.round((end - running.startTs) / 60000);
      await st.put('sessions', { ...running, ...v, endTs: end, minutes });
      if (v.markRefDone && running.ref) { const [c, id] = running.ref.split(':'); const rec = st.get(c, id); if (rec) await st.put(c, { ...rec, status: c === 'orders' ? 'done' : c === 'projects' ? rec.status : 'done', completedDate: app.today }); }
      if (running.refType === 'vehicle' || running.ref?.startsWith('vehicleJobs')) { const j = st.get('vehicleJobs', running.ref.split(':')[1]); if (j) await st.put('sessions', { ...st.get('sessions', running.id), refType: 'vehicle', refId: j.vehicleId }); }
      await app.actions.stopTimer(occ.id);
      if (v.completed) await app.actions.setStatus(occ.id, 'complete');
      toast(v.completed ? 'Mission accomplished. Prepare for tomorrow.' : 'Logged. Identify what went wrong, adjust, move on.');
    }, { extra: h('p', { class: 'small muted' }, `Outcome: ${running.outcome || '—'} · elapsed ${fmtDuration(st.now() - running.startTs)}`) });
    return;
  }
  const fields = [{ key: 'outcome', label: 'Session outcome (define before starting)', type: 'text', required: true, placeholder: 'e.g. Fit front pads and bleed brakes' }, ...(refOpts.length ? [{ key: 'ref', label: 'Linked item', type: 'select', options: refOpts }] : []), { key: 'plannedMin', label: 'Planned minutes', type: 'number', default: occ.durMin }];
  formSheet(`Start: ${labelFor(cat, S)}`, fields, {}, async (v) => {
    const [c, id] = (v.ref || ':').split(':');
    await st.put('sessions', { date: occ.date, category: cat, occId: occ.id, outcome: v.outcome, ref: v.ref || null, refType: c === 'vehicleJobs' ? 'vehicle' : c, refId: c === 'vehicleJobs' ? st.get('vehicleJobs', id)?.vehicleId : id, startTs: st.now(), plannedMin: v.plannedMin, minutes: 0 });
    await app.actions.startTimer(occ.id);
    toast('Clock is running. Execute.');
  }, { extra: h('p', { class: 'small muted' }, 'Work without direction becomes a session outcome. No noisy/hazardous car work late; stop if too tired to work safely.') });
}

// ---------- Priorities / briefing / debrief ----------
function prioritiesCard(date, ov) {
  const pr = ov.priorities || ['', '', ''];
  const inputs = pr.map((p, i) => h('input', { type: 'text', value: p, placeholder: `Priority ${i + 1}`, 'aria-label': `Priority ${i + 1}`, onchange: async () => { await app.actions.setOverride(date, { priorities: inputs.map((x) => x.value) }); } }));
  const done = ov.prioritiesDone || [];
  return h('div', { class: 'card' }, h('div', { class: 'label', style: { marginBottom: '6px' } }, 'Top 3 priorities'),
    inputs.map((inp, i) => h('div', { class: 'row', style: { marginBottom: '6px' } },
      h('button', { class: 'check', role: 'checkbox', 'aria-checked': String(!!done[i]), 'aria-label': `Priority ${i + 1} done`, onclick: async () => { const d = [...done]; d[i] = !d[i]; await app.actions.setOverride(date, { prioritiesDone: d }); } }, done[i] ? '✓' : ''), inp)));
}

export function briefing(date) {
  const { actions, store } = app; const S = store.settings;
  const plan = actions.plan(date); const sel = actions.evening(date);
  const events = store.where('calendarEvents', (e) => e.date === date);
  const due = store.where('assessments', (a) => a.due && a.status !== 'done' && a.due <= addDays(date, 7));
  const bills = store.where('bills', (b) => b.nextDue && b.nextDue <= addDays(date, 7));
  const orders = store.where('orders', (o) => o.dueDate && o.dueDate <= date && !['shipped', 'done', 'cancelled'].includes(o.status));
  sheet('Daily briefing', h('div', null,
    h('p', null, h('b', null, plan.tplName), ` · Evening: ${sel.selected.label}`),
    h('p', { class: 'small muted' }, `Workout: ${(() => { const k = actions.workoutKeyFor(date) || S.evening[['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'][(new Date(date).getUTCDay() + 6) % 7]].strength; return k ? S.workoutTemplates[k]?.name || k : 'rest day'; })()} · Fluids target ${actions.fluidTarget(date)} mL · Protein ${S.targets.protein} g`),
    h('h2', { class: 'h' }, 'Fixed commitments'), plan.blocks.filter((b) => b.fixed || b.protected).map((b) => h('div', { class: 'small' }, `${b.start} ${b.title}`)), events.map((e) => h('div', { class: 'small' }, `📅 ${e.start || ''} ${e.title}`)),
    h('h2', { class: 'h' }, 'Deadlines (7 days)'), due.length ? due.map((a) => h('div', { class: 'small' }, `📚 ${a.title} — ${a.due}`)) : h('div', { class: 'small muted' }, 'None entered.'),
    bills.map((b) => h('div', { class: 'small' }, `💳 ${b.name} — ${b.nextDue}`)), orders.map((o) => h('div', { class: 'small' }, `🖨️ ${o.title || 'Order'} due`)),
    h('p', { class: 'commander', style: { marginTop: '12px' } }, message('morning', S.commander, date) || 'Execute the plan.')));
}

export function debrief(date) {
  const { actions, store } = app;
  const st = actions.stats(date);
  const ov = actions.override(date) || {};
  const ex = store.get('reviews', `daily:${date}`) || {};
  const fields = [{ key: 'win', label: 'One win', type: 'text' }, { key: 'adjustment', label: 'One adjustment', type: 'text' }, { key: 'tomorrow', label: "Tomorrow's top priorities", type: 'textarea' }, { key: 'sleepNote', label: 'Notes', type: 'textarea' }];
  formSheet('End-of-day debrief', fields, ex, async (v) => {
    await store.put('reviews', { ...ex, ...v, id: `daily:${date}`, type: 'daily', periodKey: date, date, snapshot: st });
    const tp = (v.tomorrow || '').split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 3);
    if (tp.length) await actions.setOverride(addDays(date, 1), { priorities: [...tp, '', '', ''].slice(0, 3) });
    await award(store, `review:daily:${date}`, 'review', { date, xp: 10, label: 'Daily debrief' });
  }, { extra: h('div', { class: 'grid g3', style: { marginBottom: '12px' } },
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Done'), h('div', { class: 'v' }, `${st.complete}/${st.eligible}`)),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Excused / moved'), h('div', { class: 'v' }, `${st.excused + st.na}/${st.deferred}`)),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Time logged'), h('div', { class: 'v' }, `${st.actualMin}m`)),
    h('div', { class: 'small muted', style: { gridColumn: '1/-1' } }, `Execution ${st.pct == null ? 'N/A' : st.pct + '%'} · planned ${st.plannedMin} min · skipped ${st.skipped} · open ${st.open}. Priorities done: ${(ov.prioritiesDone || []).filter(Boolean).length}/3.`)) });
}

// ---------- Today's 100% ----------
function coreCard(date, core) {
  const { actions } = app;
  const icon = { done: '✓', open: '', excused: '–' };
  const go = {
    water: () => app.go('health/hydration'),
    workout: () => app.go('health/training'),
    morning: async (i) => { const done = i.state !== 'done'; await actions.setMorning(date, done); toast(done ? 'Morning routine done ✓' : 'Morning routine un-ticked'); },
    evening: () => { const o = actions.s.get('occurrences', `blk:${date}:e_mission`) || actions.s.get('occurrences', `blk:${date}:e_date`); if (o) actions.toggle(o.id); },
    bedtime: () => { const o = actions.dayOccurrences(date).find((x) => x.kind === 'block' && x.xpRule === 'bedtime'); if (o) actions.toggle(o.id); },
  };
  const hint = {
    water: () => { const t = actions.fluidTarget(date), d = fluidTotals(actions.fluidsOn(date)).total; return `${d} / ${t} mL`; },
    workout: () => { const k = actions.workoutKeyFor(date); return k ? app.settings.workoutTemplates[k]?.name || '' : ''; },
    morning: () => { const m = actions.dayOccurrences(date).filter((o) => o.kind === 'block' && o.section === 'morning'); return m.some((o) => o.status === 'complete') && !m.every((o) => ['complete', 'excused', 'na', 'deferred'].includes(o.status)) ? `${m.filter((o) => o.status === 'complete').length}/${m.length} done · tap to tick the lot` : 'One tap ticks the whole routine'; },
    evening: () => { const o = actions.s.get('occurrences', `blk:${date}:e_mission`) || actions.s.get('occurrences', `blk:${date}:e_date`); return o ? o.title.replace(/^Evening mission: /, '') : ''; },
    bedtime: () => '',
  };
  const done = core.eligible > 0 && core.complete === core.eligible;
  return h('div', { class: `card ${done ? 'ok' : ''}` },
    h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, done ? "Today's 100% — done" : "Today's 100%"), h('span', { class: 'pill' }, `${core.complete}/${core.eligible}`)),
    h('div', { class: 'list', style: { marginTop: '8px' } }, core.items.map((i) => h('div', { class: 'item', style: { minHeight: '44px', cursor: 'pointer' }, onclick: () => go[i.key](i) },
      h('span', { class: 'check', role: 'img', 'aria-label': i.state, style: i.state === 'done' ? { background: 'var(--ok)', borderColor: 'var(--ok)', color: '#06120a' } : null }, icon[i.state]),
      h('div', { class: 'grow' }, i.label, (() => { const t = hint[i.key]?.(); return t ? h('div', { class: 'tiny muted' }, t) : null; })()),
      i.state === 'excused' ? h('span', { class: 'tiny muted' }, 'excused') : null))),
    h('div', { class: 'tiny dim', style: { marginTop: '6px' } }, core.bonus ? `+${core.bonus} bonus done. ` : '', 'Only these count toward 100%. Everything else is bonus. Change the list in Settings → XP.'));
}
