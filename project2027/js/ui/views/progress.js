import { h, sheet, toast, bar, chart, formSheet, empty, seg, ring, money } from '../dom.js';
import { app } from '../ctx.js';
import { collectionView, editRecord } from '../crud.js';
import { lifetimeXp, levelFor, rankFor, nextRank, attributeXp, xpOnDate, streak, activeEvents, award, countRule, trainingXp } from '../../core/xp.js';
import { ATTRIBUTES, RANKS, CATEGORIES } from '../../core/defaults.js';
import { addDays, weekStart, fmtDateShort, campaignDay, daysBetween, monthKey } from '../../core/time.js';
import { dayStats } from '../../core/schedule.js';
import { fluidTotals, foodDayTotals, cashflow, carPortfolio, bizSummary, personalRecords, round, isNum } from '../../core/calc.js';
import { message } from '../../core/coach.js';

const TABS = [['overview', 'Overview'], ['achievements', 'Trophies'], ['stats', 'Stats'], ['reviews', 'Reviews'], ['logs', 'Logs'], ['rewards', 'Rewards']];
export function progressView(root) {
  const tab = app.route.parts[0] || 'overview';
  root.append(h('div', { class: 'subnav' }, seg(TABS, tab, (t) => app.go('progress/' + t), { label: 'Progress sections' })));
  ({ overview, achievements, stats, reviews, logs, rewards })[tab]?.(root);
}

function hitMorning(d) { const e = app.store.get('xpEvents', `morning:${d}`); return !!e && !e.reversed; }
function excused(d) { const o = app.actions.override(d); return !!(o?.flags?.illness || o?.flags?.recovery); }

function overview(root) {
  const st = app.store, S = app.settings, ev = st.all('xpEvents'), today = app.today;
  const xp = lifetimeXp(ev), lv = levelFor(xp, S.levelXp), rank = rankFor(lv), nr = nextRank(lv);
  const into = xp % S.levelXp;
  root.append(h('div', { class: 'card hero' }, h('div', { class: 'row' },
    ring(into / S.levelXp * 100, `L${lv}`, `${into}/${S.levelXp}`),
    h('div', { class: 'grow' }, h('div', { class: 'label' }, 'Rank'), h('div', { class: 'big' }, rank.toUpperCase()), h('div', { class: 'small muted' }, `${xp.toLocaleString()} lifetime XP${nr ? ` · ${nr[1]} at L${nr[0]}` : ''}`),
      h('div', { class: 'tiny dim', style: { marginTop: '4px' } }, 'Lifetime rank ≠ current performance. Check your daily 100% below.'),
      trainingXp(ev) && !S.countTrainingXp ? h('div', { class: 'tiny acc', style: { marginTop: '4px' } }, `+${trainingXp(ev)} training XP banked before Day 1 (not counted toward rank — change in Settings → XP).`) : null))));
  const days = [...Array(14)].map((_, i) => addDays(today, i - 13)).filter((d) => d >= S.firstUseDate);
  const ex = days.map((d) => ({ x: d, y: app.actions.core(d).pct }));
  const morningStreak = streak(today, S.firstUseDate, hitMorning, excused);
  const strengthWeek = new Set(app.actions.workoutHistory().filter((w) => w.date >= weekStart(today) && w.date <= today).map((w) => w.date)).size;
  root.append(h('div', { class: 'grid g2' },
    h('div', { class: 'stat' }, h('div', { class: 'label' }, "Today's 100%"), h('div', { class: 'v' }, (() => { const s = app.actions.core(today); return s.pct == null ? 'N/A' : `${Math.round(s.pct)}%`; })()), h('div', { class: 'tiny muted' }, 'Core goals only')),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Morning streak'), h('div', { class: 'v' }, `${morningStreak} 🔥`), h('div', { class: 'tiny muted' }, 'Illness/recovery days pause, not break')),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Workouts this week'), h('div', { class: 'v' }, `${strengthWeek} / ${S.targets.strengthPerWeek}`)),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Campaign'), h('div', { class: 'v' }, campaignDay(S.campaignStart, today) >= 1 ? `Day ${campaignDay(S.campaignStart, today)}` : `Training · T−${1 - campaignDay(S.campaignStart, today)}`), h('div', { class: 'tiny muted' }, `Day 1 = ${S.campaignStart} · tracking since ${S.firstUseDate}`))));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Daily 100% (14 days)'), chart([{ name: 'Core goals %', points: ex }], { type: 'bar', title: 'Daily core goals', target: 100 }), h('div', { class: 'tiny dim' }, 'Core goals done ÷ core goals that applied that day (water, workout, morning, evening task, bedtime — change in Settings → XP). Excused goals are left out. Days before first use are not shown.')));
  const ax = attributeXp(ev);
  root.append(h('div', { class: 'card' }, h('h3', null, 'Attributes'), ATTRIBUTES.map((a) => { const l = levelFor(ax[a], S.levelXp); return h('div', { style: { marginBottom: '8px' } }, h('div', { class: 'row between small' }, h('span', { style: { textTransform: 'capitalize' } }, a), h('span', { class: 'mono' }, `L${l} · ${ax[a]} XP`)), bar((ax[a] % S.levelXp) / S.levelXp * 100)); }),
    h('div', { class: 'tiny dim' }, 'Attributes reflect planned actions completed — never a judgement of worth, parenting, relationship or appearance.')));
  root.append(h('div', { class: 'card' }, h('h3', null, 'XP per day'), chart([{ name: 'XP', points: days.map((d) => ({ x: d, y: xpOnDate(ev, d) })) }], { type: 'bar', title: 'XP per day' })));
  const recent = activeEvents(ev).sort((a, b) => b.ts - a.ts).slice(0, 15);
  root.append(h('div', { class: 'card' }, h('h3', null, 'XP ledger'), recent.length ? h('div', { class: 'list' }, recent.map((e) => h('div', { class: 'item', style: { minHeight: '40px' } }, h('div', { class: 'grow small' }, e.label, h('div', { class: 'tiny muted' }, `${e.date} · ${e.attr}`)), h('span', { class: 'mono acc' }, `+${e.xp}`)))) : empty('⭐', 'No XP yet. Complete a planned action.'),
    h('div', { class: 'tiny dim' }, 'Each award has a unique key; undo reverses it with a ledger entry. No XP for extra water, excess exercise, undereating, long fasts, overwork or sacrificing sleep/family.')));
  root.append(h('div', { class: 'card flat' }, h('div', { class: 'label' }, 'Rank ladder'), h('div', { class: 'row wrap small' }, RANKS.map(([l, n]) => h('span', { class: `pill ${lv >= l ? 'acc' : ''}` }, `${n} L${l}`))), h('div', { class: 'tiny dim', style: { marginTop: '6px' } }, 'Nothing is locked by rank. Progress never resets yearly.')));
}

function achievements(root) {
  const st = app.store;
  const defs = st.all('achievementDefs'); const got = new Map(st.all('achievementAwards').map((a) => [a.defId, a]));
  root.append(h('div', { class: 'grid g3 r2' }, defs.map((d) => { const a = got.get(d.id); const v = app.actions.metric(d.metric); return h('div', { class: `card trophy ${a ? 'got' : ''}` }, h('div', { class: 'ic' }, d.icon || '🏅'), h('div', { style: { fontWeight: 700 } }, d.name), h('div', { class: 'tiny muted' }, d.desc), a ? h('div', { class: 'tiny ok' }, `Earned ${a.date}`) : h('div', null, bar(Math.min(100, v / d.threshold * 100)), h('div', { class: 'tiny muted' }, `${v} / ${d.threshold}`))); })));
  const metrics = [['xp:morning', 'Mornings completed'], ['xp:strength', 'Strength sessions'], ['xp:hydration', 'Hydration target days'], ['xp:dateNight', 'Date nights'], ['xp:studyMission', 'Study sessions'], ['xp:incomeMission', 'Income missions'], ['xp:learningBoys', 'Learning sessions with boys'], ['xp:bedtime', 'Bedtime routines'], ['debtsPaid', 'Debts paid off'], ['profitableCars', 'Profitable cars'], ['bizGoal', 'Business goal met'], ['adventures', 'Family adventures'], ['degree', 'Degree complete'], ['annualReview', 'Annual review done'], ['perfectDays', '100% days'], ['workoutsLogged', 'Workouts logged'], ['sessionsLogged', 'Sessions logged']];
  root.append(collectionView({ coll: 'achievementDefs', title: 'Edit achievement definitions', search: false, fields: [{ key: 'name', label: 'Name', type: 'text', required: true }, { key: 'desc', label: 'Criteria description', type: 'text' }, { key: 'metric', label: 'Metric', type: 'select', options: metrics, required: true }, { key: 'threshold', label: 'Threshold', type: 'number', required: true }, { key: 'icon', label: 'Icon (emoji)', type: 'text' }], onSaved: () => app.actions.checkAchievements(), row: (d) => ({ title: `${d.icon || ''} ${d.name}`, sub: `${d.metric} ≥ ${d.threshold}` }) }));
}

// ---------- Stats & charts ----------
function stats(root) {
  const st = app.store, S = app.settings, today = app.today;
  const range = app.ui.statRange || 28;
  root.append(seg([[7, '7d'], [28, '28d'], [90, '90d'], [365, '1y']], range, (v) => { app.ui.statRange = v; app.render(); }), h('div', { style: { height: '10px' } }));
  const days = [...Array(range)].map((_, i) => addDays(today, i - range + 1)).filter((d) => d >= S.firstUseDate);
  if (!days.length) { root.append(empty('📈', 'Insufficient data yet.')); return; }
  // Category completion
  const occ = st.where('occurrences', (o) => o.date >= days[0] && o.date <= today).filter(app.actions.constructor.countable);
  const cats = {};
  for (const o of occ) { const c = (cats[o.cat] = cats[o.cat] || []); c.push(o); }
  root.append(h('div', { class: 'card' }, h('h3', null, 'Planned vs completed by category'), h('div', { class: 'tablewrap' }, h('table', { class: 't' }, h('tr', null, h('th', null, 'Category'), h('th', { class: 'n' }, 'Planned'), h('th', { class: 'n' }, 'Done'), h('th', { class: 'n' }, 'Excused/moved'), h('th', { class: 'n' }, '%')),
    Object.entries(cats).map(([c, list]) => { const s = dayStats(list); return h('tr', null, h('td', null, CATEGORIES[c]?.label || c), h('td', { class: 'n' }, s.total), h('td', { class: 'n' }, s.complete), h('td', { class: 'n' }, s.excused + s.deferred + s.na), h('td', { class: 'n' }, s.pct == null ? 'N/A' : s.pct)); })))));
  // Time by activity
  const ses = st.where('sessions', (s) => s.date >= days[0]);
  const byCat = {}; ses.forEach((s) => { byCat[s.category] = (byCat[s.category] || 0) + (s.minutes || 0); });
  const blockTime = {}; occ.forEach((o) => { if (o.elapsedMs) blockTime[o.cat] = (blockTime[o.cat] || 0) + o.elapsedMs / 60000; });
  root.append(h('div', { class: 'card' }, h('h3', null, 'Time logged (hours)'), chart([{ name: 'Sessions', points: Object.entries(byCat).map(([k, v]) => ({ x: k, y: round(v / 60, 1) })) }, { name: 'Block timers', color: 'var(--info)', points: Object.entries(blockTime).map(([k, v]) => ({ x: k, y: round(v / 60, 1) })) }], { type: 'bar', title: 'Time logged by activity' })));
  const ent = (coll, k) => st.all(coll).filter((e) => e.date >= days[0] && isNum(e[k])).sort((a, b) => a.date < b.date ? -1 : 1).map((e) => ({ x: e.date, y: e[k] }));
  root.append(h('div', { class: 'grid md2' },
    h('div', { class: 'card' }, h('h3', null, 'Weight'), chart([{ name: 'kg', points: ent('body', 'weightKg') }], { title: 'Weight' })),
    h('div', { class: 'card' }, h('h3', null, 'Waist'), chart([{ name: 'cm', points: ent('body', 'waistCm'), color: 'var(--info)' }], { title: 'Waist' })),
    h('div', { class: 'card' }, h('h3', null, 'Sleep'), chart([{ name: 'h', points: ent('sleep', 'hours').map((p) => ({ ...p, y: round(p.y, 2) })) }], { type: 'bar', target: S.sleep.idealH, title: 'Sleep' })),
    h('div', { class: 'card' }, h('h3', null, 'Hydration'), chart([{ name: 'mL', points: days.map((d) => ({ x: d, y: app.actions.fluidsOn(d).length ? fluidTotals(app.actions.fluidsOn(d)).total : null })) }], { type: 'bar', target: S.targets.fluidMl, title: 'Hydration' })),
    h('div', { class: 'card' }, h('h3', null, 'Protein'), chart([{ name: 'g', points: days.map((d) => { const e = app.actions.foodOn(d); return { x: d, y: e.length ? round(foodDayTotals(e).protein) : null }; }) }], { type: 'bar', target: S.targets.protein, title: 'Protein' })),
    h('div', { class: 'card' }, h('h3', null, 'Steps'), chart([{ name: 'steps', points: days.map((d) => { const a = st.where('activity', (x) => x.date === d && x.steps); return { x: d, y: a.length ? a.reduce((s, x) => s + x.steps, 0) : null }; }) }], { type: 'bar', target: S.targets.steps, title: 'Steps' }))));
  const months = [...new Set(days.map(monthKey))];
  const tx = st.all('transactions');
  root.append(h('div', { class: 'card' }, h('h3', null, 'Monthly revenue / cost / profit (business)'), chart([
    { name: 'Revenue', color: 'var(--ok)', points: months.map((m) => ({ x: m, y: bizSummary({ orders: st.all('orders'), printJobs: st.all('printJobs'), bizExpenses: st.all('bizExpenses'), sessions: st.all('sessions') }, S.finance.tariffCentsPerKwh, [m + '-01', m + '-31']).revenue / 100 })) },
    { name: 'Net', points: months.map((m) => ({ x: m, y: bizSummary({ orders: st.all('orders'), printJobs: st.all('printJobs'), bizExpenses: st.all('bizExpenses'), sessions: st.all('sessions') }, S.finance.tariffCentsPerKwh, [m + '-01', m + '-31']).net / 100 })) },
    { name: 'Car profit', color: 'var(--info)', points: months.map((m) => ({ x: m, y: (carPortfolio(st.all('vehicles'), st.all('vehicleExpenses'), st.all('sessions')).byMonth[m]?.profit || 0) / 100 })) }], { type: 'bar', yFmt: (v) => '$' + v, title: 'Business results' })));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Debt & savings'), chart([{ name: 'Debt $', color: 'var(--bad)', points: st.all('debts').map((d) => ({ x: d.name, y: (d.balanceCents || 0) / 100 })) }, { name: 'Saved $', color: 'var(--ok)', points: st.all('savingsGoals').map((g) => ({ x: g.name, y: (g.currentCents || 0) / 100 })) }], { type: 'bar', yFmt: (v) => '$' + v, title: 'Debt and savings' })));
  root.append(h('p', { class: 'tiny dim' }, 'Small samples are shown as-is — never extrapolated into guaranteed results.'));
}

// ---------- Reviews ----------
export function weeklyReport(ws) {
  const st = app.store, S = app.settings;
  const we = addDays(ws, 6);
  const days = [...Array(7)].map((_, i) => addDays(ws, i)).filter((d) => d >= S.firstUseDate && d <= app.today);
  const occ = st.where('occurrences', (o) => o.date >= ws && o.date <= we).filter(app.actions.constructor.countable);
  const s = dayStats(occ);
  const wk = [...new Set(app.actions.workoutHistory().filter((w) => w.date >= ws && w.date <= we).map((w) => w.date))];
  const hyd = days.filter((d) => fluidTotals(app.actions.fluidsOn(d)).total >= app.actions.fluidTarget(d)).length;
  const sl = st.where('sleep', (x) => x.date >= ws && x.date <= we);
  const cf = cashflow(st.all('transactions'), [ws, we]);
  const cars = st.where('vehicles', (v) => v.status === 'sold' && v.saleDate >= ws && v.saleDate <= we);
  const biz = bizSummary({ orders: st.all('orders'), printJobs: st.all('printJobs'), bizExpenses: st.all('bizExpenses'), sessions: st.all('sessions') }, S.finance.tariffCentsPerKwh, [ws, we]);
  const ses = st.where('sessions', (x) => x.date >= ws && x.date <= we);
  const hours = {}; ses.forEach((x) => { hours[x.category] = (hours[x.category] || 0) + (x.minutes || 0) / 60; });
  const deadlines = st.where('assessments', (a) => a.due && a.status !== 'done' && a.due <= addDays(we, 14));
  const overdueHh = app.actions.todaysTasks(app.today).filter((t) => (t.overdue || t.carriedFrom) && t.occ?.status !== 'complete');
  const fam = st.where('familyActivities', (a) => a.type !== 'checklist' && a.date >= ws && a.date <= we).length;
  const dates = st.where('occurrences', (o) => o.id.endsWith(':e_date') && o.date >= ws && o.date <= we && o.status === 'complete').length;
  const adj = [];
  if (!days.length) adj.push('Insufficient data this week.');
  if (wk.length < S.targets.strengthPerWeek && days.length >= 5) adj.push(`Workouts ${wk.length}/${S.targets.strengthPerWeek}: the rotation waits for you, so just do the next one — 15 minutes is enough.`);
  if (sl.length && sl.reduce((a, b) => a + b.hours, 0) / sl.length < S.sleep.targetMinH) adj.push('Average sleep under target: protect lights-out; later wake after disrupted nights is fine.');
  if (s.skipped > 3) adj.push(`${s.skipped} skipped actions: reschedule instead of skipping, or trim the plan.`);
  if (overdueHh.length > 3) adj.push(`${overdueHh.length} household items overdue: deactivate what doesn't apply or move to backlog.`);
  if (!adj.length && days.length) adj.push('Plan held. Keep the same structure next week.');
  return { ws, we, days: days.length, s, wk: wk.length, hyd, sleepAvg: sl.length ? sl.reduce((a, b) => a + b.hours, 0) / sl.length : null, cf, carsSold: cars.length, biz, hours, deadlines, overdueHh: overdueHh.length, fam, dates, adj, food: days.filter((d) => app.actions.foodOn(d).length).length };
}
function reportView(r) {
  const S = app.settings;
  const L = (k, v) => h('tr', null, h('td', null, k), h('td', { class: 'n' }, v));
  return h('div', null, h('table', { class: 't' },
    L('Days with data', `${r.days}/7`),
    L('Planned / completed / excused+moved', `${r.s.total} / ${r.s.complete} / ${r.s.excused + r.s.deferred + r.s.na}`),
    L('Execution', r.s.pct == null ? 'N/A' : r.s.pct + '%'),
    L('Workouts', `${r.wk} / ${S.targets.strengthPerWeek}`),
    L('Hydration target days', `${r.hyd} / ${r.days}`),
    L('Food logged days', r.food ? `${r.food}` : 'Not logged'),
    L('Avg sleep', r.sleepAvg == null ? 'Insufficient data' : `${round(r.sleepAvg, 1)} h`),
    L('Income / spend', r.cf.count ? `${money(r.cf.income)} / ${money(r.cf.netSpend)}` : 'No data'),
    L('Cars sold (realised)', r.carsSold),
    L('Business net (realised)', money(r.biz.net)),
    L('Hours by activity', Object.entries(r.hours).map(([k, v]) => `${k} ${round(v, 1)}`).join(', ') || '—'),
    L('Upcoming deadlines', r.deadlines.map((a) => `${a.title} (${a.due})`).join('; ') || 'None entered'),
    L('Household overdue', r.overdueHh),
    L('Family activities logged', r.fam),
    L('Date night completed', r.dates)),
    h('div', { class: 'commander', style: { marginTop: '10px' } }, h('div', { class: 'badge' }, 'CO'), h('div', null, h('div', { class: 'label' }, 'Adjustments'), r.adj.map((a) => h('div', { class: 'small' }, '• ', a)))));
}
function reviews(root) {
  const st = app.store, S = app.settings, today = app.today;
  const ws = app.ui.reviewWeek || weekStart(today);
  const r = weeklyReport(ws);
  root.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('button', { class: 'btn sm ghost', onclick: () => { app.ui.reviewWeek = addDays(ws, -7); app.render(); } }, '◀'), h('h3', { style: { margin: 0 } }, `Week of ${fmtDateShort(ws)}`), h('button', { class: 'btn sm ghost', disabled: ws >= weekStart(today), onclick: () => { app.ui.reviewWeek = addDays(ws, 7); app.render(); } }, '▶')), reportView(r),
    h('button', { class: 'btn primary block', style: { marginTop: '10px' }, onclick: () => reviewForm('weekly', ws, r) }, st.get('reviews', `weekly:${ws}`) ? 'Edit weekly review' : 'Complete weekly review')));
  root.append(h('div', { class: 'card' }, h('h3', null, 'Scheduled reviews'), S.reviewDates.map((d) => h('div', { class: 'item', style: { minHeight: '44px' } }, h('div', { class: 'grow' }, d.label, h('div', { class: 'tiny muted' }, `${d.date} · ${daysBetween(today, d.date) >= 0 ? `in ${daysBetween(today, d.date)} days` : 'past'} · elapsed day ${daysBetween(S.campaignStart, d.date)}`)), st.get('reviews', `milestone:${d.date}`) ? h('span', { class: 'pill ok' }, 'done') : h('button', { class: 'btn sm', onclick: () => reviewForm(d.label.includes('anniversary') || d.label.includes('Final') ? 'annual' : 'milestone', d.date, null, d.label) }, 'Review'))),
    h('div', { class: 'row wrap', style: { marginTop: '8px' } }, h('button', { class: 'btn sm', onclick: () => reviewForm('monthly', monthKey(today)) }, 'Monthly review'), h('button', { class: 'btn sm', onclick: () => reviewForm('quarterly', `${today.slice(0, 4)}-Q${Math.floor((+today.slice(5, 7) - 1) / 3) + 1}`) }, 'Quarterly review'), h('button', { class: 'btn sm', onclick: () => reviewForm('annual', today.slice(0, 4)) }, 'Annual review'))));
  root.append(collectionView({ coll: 'reviews', title: 'Review history', search: true, sort: (a, b) => b.createdAt - a.createdAt, fields: [{ key: 'win', label: 'Win', type: 'text' }, { key: 'adjustment', label: 'Adjustment', type: 'text' }, { key: 'notes', label: 'Notes', type: 'textarea' }], row: (x) => ({ title: `${x.type} · ${x.periodKey}`, sub: x.win || x.notes || '' }) }));
}
function reviewForm(type, key, report, label) {
  const st = app.store;
  const id = type === 'milestone' || (type === 'annual' && label) ? `milestone:${key}` : `${type}:${key}`;
  const ex = st.get('reviews', id) || {};
  const prompts = { weekly: ['Biggest win', 'One adjustment for next week', 'Family & relationship commitments next week'], monthly: ['Finances: on track?', 'Waist / fitness trend', 'Household, projects, relationship'], quarterly: ['Strategic: what to start / stop / continue', 'Business & income direction', 'Goals to revise'], annual: ['Life review: what changed', 'Proudest moments', 'Next year\'s mission'], milestone: ['What is working', 'What to change', 'Commitments to next milestone'] }[type] || ['Win', 'Adjustment', 'Notes'];
  formSheet(label || `${type[0].toUpperCase() + type.slice(1)} review · ${key}`, [{ key: 'win', label: prompts[0], type: 'textarea' }, { key: 'adjustment', label: prompts[1], type: 'textarea' }, { key: 'notes', label: prompts[2], type: 'textarea' }], ex, async (v) => {
    await st.put('reviews', { ...ex, ...v, id, type: type === 'milestone' ? 'milestone' : type, periodKey: key, date: app.today, snapshot: report ? { s: report.s, wk: report.wk, hyd: report.hyd } : null });
    await award(st, `review:${id}`, 'review', { date: app.today, label: `${type} review` });
    if (type === 'weekly') { const occ = st.get('occurrences', `blk:${app.today}:e_review`); if (occ && occ.status !== 'complete') await app.actions.setStatus(occ.id, 'complete'); }
    await app.actions.checkAchievements();
  });
}

function logs(root) {
  const st = app.store;
  root.append(h('p', { class: 'small muted' }, 'Every logged session is editable here. XP comes from completed actions and is not changed by editing a log.'));
  root.append(collectionView({ coll: 'sessions', title: 'Work, study & mission sessions', csvName: 'sessions', defaults: () => ({ date: app.today, category: 'personal', minutes: 30 }), sort: (a, b) => (a.date < b.date ? 1 : -1),
    fields: [{ key: 'date', label: 'Date', type: 'date', required: true }, { key: 'category', label: 'Category', type: 'select', options: [['study', 'Study'], ['cars', 'Cars'], ['spe3dy', app.settings.labels.business], ['personal', 'Personal'], ['gaming', 'Gaming'], ['recovery', 'Recovery']] }, { key: 'minutes', label: 'Minutes', type: 'number' }, { key: 'outcome', label: 'Outcome', type: 'text' }, { key: 'completed', label: 'Outcome achieved', type: 'toggle' }, { key: 'nextStep', label: 'Next step', type: 'text' }],
    row: (s) => ({ title: s.outcome || s.category, sub: `${s.date} · ${s.category}${s.endTs || s.minutes ? '' : ' · running'}`, right: `${s.minutes || 0} min` }) }));
}

function rewards(root) {
  root.append(h('p', { class: 'small muted' }, 'Optional, affordable rewards you define. No real-money penalties or forced stakes.'));
  root.append(collectionView({ coll: 'rewards', title: 'Personal rewards', search: false, fields: [{ key: 'title', label: 'Reward', type: 'text', required: true }, { key: 'criteria', label: 'Earned when…', type: 'text' }, { key: 'costCents', label: 'Approx. cost (optional)', type: 'money' }, { key: 'claimed', label: 'Claimed', type: 'toggle' }, { key: 'claimedDate', label: 'Claimed on', type: 'date' }], row: (r) => ({ title: `${r.claimed ? '✅ ' : '🎁 '}${r.title}`, sub: r.criteria || '', right: money(r.costCents, { unknown: '' }) }) }));
}
