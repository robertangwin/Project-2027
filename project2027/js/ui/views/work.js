import { h, sheet, toast, bar, chart, formSheet, empty, seg, money, confirmDialog, readPhoto } from '../dom.js';
import { app } from '../ctx.js';
import { collectionView, editRecord, opt } from '../crud.js';
import { cashflow, accountBalances, netWorth, nextBillDate, vehicleFinancials, carPortfolio, bizSummary, printJobCost, materialCents, isNum, fmtMoney, round } from '../../core/calc.js';
import { addDays, monthKey, fmtDuration, fmtClock, daysBetween, fortnightIndex, localTime } from '../../core/time.js';
import { award, reverse } from '../../core/xp.js';
import { actionableStudy } from '../../core/engine.js';

const TABS = [['finance', 'Finance'], ['cars', 'Cars'], ['business', 'Business'], ['study', 'Study'], ['projects', 'Projects']];
export function workView(root) {
  const tab = app.route.parts[0] || 'finance';
  const lab = TABS.map(([k, l]) => [k, k === 'business' ? app.settings.labels.business : l]);
  root.append(h('div', { class: 'subnav' }, seg(lab, tab, (t) => app.go('work/' + t), { label: 'Work sections' })));
  ({ finance, cars, business, study, projects })[tab]?.(root);
}

const pct = (n, d) => (d ? Math.round((n / d) * 1000) / 10 : null);

// ================= FINANCE =================
const TX_TYPES = [['expense', 'Expense'], ['income', 'Income'], ['transfer', 'Transfer'], ['refund', 'Refund']];
const CATS = ['Groceries', 'Housing', 'Utilities', 'Transport', 'Fuel', 'Insurance', 'Health', 'Kids', 'Childcare', 'Education', 'Phone/Internet', 'Subscriptions', 'Entertainment', 'Eating out', 'Gifts', 'Cars (business)', 'Print business', 'Debt repayment', 'Savings', 'Wages', 'Other'];
export const txFields = () => [
  { key: 'date', label: 'Date', type: 'date', required: true, default: () => app.today },
  { key: 'type', label: 'Type', type: 'select', options: TX_TYPES, required: true, default: 'expense' },
  { key: 'cents', label: 'Amount (AUD)', type: 'money', required: true },
  { key: 'category', label: 'Category', type: 'select', options: CATS },
  { key: 'accountId', label: 'Account (from)', type: 'select', options: opt('accounts') },
  { key: 'toAccountId', label: 'To account (transfers)', type: 'select', options: opt('accounts') },
  { key: 'payee', label: 'Payee / source', type: 'text' },
  { key: 'notes', label: 'Notes', type: 'text' },
];
function period(kind, today) {
  if (kind === 'month') { const s = monthKey(today) + '-01'; const [y, m] = s.split('-').map(Number); const e = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10); return [s, e]; }
  const anchor = app.settings.fortnightAnchor; const i = fortnightIndex(today, anchor); const s = addDays(anchor, i * 14); return [s, addDays(s, 13)];
}

function finance(root) {
  const sub = app.ui.finTab || 'overview';
  root.append(seg([['overview', 'Overview'], ['tx', 'Transactions'], ['bills', 'Bills'], ['budgets', 'Budgets'], ['debts', 'Debts'], ['savings', 'Savings'], ['accounts', 'Accounts'], ['consider', '24h list']], sub, (v) => { app.ui.finTab = v; app.render(); }), h('div', { style: { height: '10px' } }));
  const st = app.store;
  const txs = st.all('transactions');
  if (sub === 'overview') {
    const pk = app.ui.finPeriod || 'fortnight';
    const [s, e] = period(pk, app.today);
    const cf = cashflow(txs, [s, e]);
    const nw = netWorth(st.all('accounts'), txs, st.all('debts'));
    const budgets = st.where('budgets', (b) => b.period === pk);
    const hasData = cf.count > 0;
    root.append(h('div', { class: 'card hero' }, h('div', { class: 'row between' }, h('div', { class: 'label' }, `${pk === 'month' ? 'This month' : 'This fortnight'} · ${s} → ${e}`), seg([['fortnight', 'Fortnight'], ['month', 'Month']], pk, (v) => { app.ui.finPeriod = v; app.render(); })),
      h('div', { class: 'grid g3 r2', style: { marginTop: '10px' } },
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Income'), h('div', { class: 'v ok' }, hasData ? money(cf.income) : 'No data')),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Spending (net refunds)'), h('div', { class: 'v' }, hasData ? money(cf.netSpend) : 'No data')),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Surplus / shortfall'), h('div', { class: `v ${cf.net < 0 ? 'badc' : ''}` }, hasData && cf.income ? money(cf.net, { sign: true }) : 'Insufficient data'))),
      h('div', { class: 'small muted', style: { marginTop: '8px' } }, `Net worth: ${nw.net == null ? 'Unknown (enter opening balances)' : money(nw.net)}${nw.unknownAccounts ? ` · ${nw.unknownAccounts} account(s) with unknown balance` : ''} · Debts ${money(nw.liabilities)}`),
      h('div', { class: 'row wrap', style: { marginTop: '10px' } }, h('button', { class: 'btn sm primary', onclick: () => editRecord('transactions', txFields(), null, { title: 'Add transaction', defaults: { date: app.today, type: 'expense' } }) }, '+ Transaction'), h('button', { class: 'btn sm', onclick: () => { app.ui.finTab = 'consider'; app.render(); } }, '🛑 Want to buy something?'))));
    // Budget vs actual
    root.append(h('div', { class: 'card' }, h('h3', null, 'Budget vs actual'), budgets.length ? budgets.map((b) => { const sp = cf.byCat[b.category] || 0; return h('div', { style: { marginBottom: '8px' } }, h('div', { class: 'row between small' }, h('span', null, b.category), h('span', { class: 'mono' }, `${money(sp)} / ${money(b.cents)}`)), bar(isNum(b.cents) && b.cents ? (sp / b.cents) * 100 : 0, sp <= b.cents ? 'ok' : '')); }) : empty('📊', 'No budgets for this period.', h('button', { class: 'btn sm', onclick: () => { app.ui.finTab = 'budgets'; app.render(); } }, 'Set budgets'))));
    const cats = Object.entries(cf.byCat).sort((a, b) => b[1] - a[1]);
    root.append(h('div', { class: 'card' }, h('h3', null, 'Spending by category'), chart([{ name: 'Spend $', points: cats.map(([c, v]) => ({ x: c, y: v / 100 })) }], { type: 'bar', title: 'Spending by category', yFmt: (v) => '$' + v })));
    // Upcoming bills
    const bills = st.all('bills').map((b) => ({ b, due: nextBillDate(b, app.today) })).filter((x) => x.due && x.due <= addDays(app.today, 30)).sort((a, b) => a.due < b.due ? -1 : 1);
    root.append(h('div', { class: 'card' }, h('h3', null, 'Upcoming 30 days'), bills.length ? h('div', { class: 'list' }, bills.map(({ b, due }) => h('div', { class: 'item' }, h('div', { class: 'grow' }, b.name, h('div', { class: 'tiny muted' }, `${due} · ${b.freq}`)), h('span', { class: 'mono' }, money(b.cents)), h('button', { class: 'btn sm', onclick: () => payBill(b, due) }, 'Paid')))) : empty('🗓️', 'No bills entered.')));
    // Monthly trend
    const months = [...Array(6)].map((_, i) => { const d = new Date(Date.parse(app.today + 'T00:00:00Z')); d.setUTCMonth(d.getUTCMonth() - (5 - i)); return d.toISOString().slice(0, 7); });
    root.append(h('div', { class: 'card' }, h('h3', null, '6-month cashflow'), chart([{ name: 'Income', color: 'var(--ok)', points: months.map((m) => ({ x: m, y: cashflow(txs, [m + '-01', m + '-31']).income / 100 })) }, { name: 'Spend', color: 'var(--bad)', points: months.map((m) => ({ x: m, y: cashflow(txs, [m + '-01', m + '-31']).netSpend / 100 })) }], { type: 'bar', title: 'Cashflow 6 months', yFmt: (v) => '$' + v })));
    root.append(h('p', { class: 'tiny dim' }, 'Estimates only — not financial, tax or investment advice. No bank connection; nothing is transmitted.'));
  }
  if (sub === 'tx') root.append(collectionView({ coll: 'transactions', title: 'Transactions', fields: txFields(), csvName: 'transactions', defaults: () => ({ date: app.today, type: 'expense' }), sort: (a, b) => (a.date < b.date ? 1 : -1),
    row: (t) => ({ title: `${t.payee || t.category || t.type}`, sub: `${t.date} · ${t.type}${t.category ? ' · ' + t.category : ''}${t.type === 'transfer' ? ` · → ${st.get('accounts', t.toAccountId)?.name || '?'}` : ''}`, right: h('span', { class: t.type === 'income' || t.type === 'refund' ? 'ok' : t.type === 'transfer' ? 'muted' : '' }, (t.type === 'expense' ? '−' : t.type === 'transfer' ? '⇄' : '+') + fmtMoney(t.cents)) }) }));
  if (sub === 'bills') root.append(collectionView({ coll: 'bills', title: 'Recurring bills', csvName: 'bills', fields: [{ key: 'name', label: 'Bill', type: 'text', required: true }, { key: 'cents', label: 'Amount', type: 'money' }, { key: 'freq', label: 'Frequency', type: 'select', options: ['weekly', 'fortnightly', 'monthly', 'quarterly', 'yearly', 'once'], default: 'monthly' }, { key: 'nextDue', label: 'Next due', type: 'date' }, { key: 'category', label: 'Category', type: 'select', options: CATS }, { key: 'accountId', label: 'Paid from', type: 'select', options: opt('accounts') }, { key: 'reminder', label: 'Show reminder', type: 'toggle', default: true }, { key: 'notes', label: 'Notes', type: 'text' }],
    row: (b) => ({ title: b.name, sub: `${b.freq} · next ${nextBillDate(b, app.today) || 'unset'}`, right: money(b.cents) }) }));
  if (sub === 'budgets') root.append(collectionView({ coll: 'budgets', title: 'Budgets', fields: [{ key: 'category', label: 'Category', type: 'select', options: CATS, required: true }, { key: 'period', label: 'Period', type: 'select', options: ['fortnight', 'month'], default: 'fortnight' }, { key: 'cents', label: 'Amount', type: 'money', required: true }], row: (b) => ({ title: b.category, sub: b.period, right: money(b.cents) }), search: false, emptyText: 'No budgets set. Targets stay unset until you choose them.' }));
  if (sub === 'debts') root.append(collectionView({ coll: 'debts', title: 'Debts', csvName: 'debts', fields: [{ key: 'name', label: 'Debt', type: 'text', required: true }, { key: 'balanceCents', label: 'Current balance', type: 'money' }, { key: 'minCents', label: 'Minimum payment', type: 'money' }, { key: 'ratePct', label: 'Interest rate %', type: 'number' }, { key: 'dueDay', label: 'Due day of month', type: 'number' }, { key: 'paidOff', label: 'Paid off', type: 'toggle' }],
    onSaved: async () => app.actions.checkAchievements(),
    row: (d) => h('div', { class: 'item' }, h('div', { class: 'grow' }, d.name, d.paidOff ? ' ✅' : '', h('div', { class: 'tiny muted' }, `${money(d.balanceCents)} · min ${money(d.minCents)}${isNum(d.ratePct) ? ` · ${d.ratePct}%` : ''}`)), !d.paidOff ? h('button', { class: 'btn sm', onclick: () => debtPayment(d) }, 'Payment') : null) }));
  if (sub === 'savings') {
    const S = app.settings;
    root.append(h('div', { class: 'card flat small' }, h('div', { class: 'row between' }, h('span', null, `Emergency reserve target: ${money(S.finance.emergencyTargetCents, { unknown: 'unset' })}`), h('button', { class: 'btn sm', onclick: () => formSheet('Emergency reserve', [{ key: 'emergencyTargetCents', label: 'Target (or 3–6 months of essentials)', type: 'money' }], S.finance, (v) => app.store.saveSettings({ finance: v })) }, 'Set')), h('div', { class: 'tiny dim' }, 'Planning option only. Leave unset if unsure.')));
    root.append(collectionView({ coll: 'savingsGoals', title: 'Savings goals', fields: [{ key: 'name', label: 'Goal', type: 'text', required: true }, { key: 'targetCents', label: 'Target', type: 'money' }, { key: 'currentCents', label: 'Current', type: 'money' }, { key: 'deadline', label: 'Deadline', type: 'date' }, { key: 'accountId', label: 'Account', type: 'select', options: opt('accounts') }],
      row: (g) => h('div', { class: 'item' }, h('div', { class: 'grow' }, g.name, bar(isNum(g.targetCents) && g.targetCents ? (g.currentCents || 0) / g.targetCents * 100 : 0, 'ok'), h('div', { class: 'tiny muted' }, `${money(g.currentCents)} / ${money(g.targetCents, { unknown: 'unset' })}${g.deadline ? ' by ' + g.deadline : ''}`))) }));
  }
  if (sub === 'accounts') {
    const bal = accountBalances(st.all('accounts'), txs);
    root.append(collectionView({ coll: 'accounts', title: 'Accounts', fields: [{ key: 'name', label: 'Name', type: 'text', required: true }, { key: 'bucket', label: 'Bucket', type: 'select', options: [['household', 'Household essentials'], ['reserve', 'Emergency reserve'], ['cars', 'Car flipping'], ['spe3dy', 'Business'], ['personal', 'Personal'], ['other', 'Other']] }, { key: 'openingCents', label: 'Opening balance (blank = unknown, 0 = zero)', type: 'money' }, { key: 'openingDate', label: 'Opening date', type: 'date' }],
      row: (a) => ({ title: a.name, sub: a.bucket, right: bal[a.id] == null ? 'Unknown' : money(bal[a.id]) }), search: false }));
  }
  if (sub === 'consider') considerList(root);
}

async function payBill(b, due) {
  formSheet(`Pay ${b.name}`, [{ key: 'cents', label: 'Amount paid', type: 'money', required: true }, { key: 'date', label: 'Date', type: 'date', required: true }], { cents: b.cents, date: app.today }, async (v) => {
    const tx = { date: v.date, type: 'expense', cents: v.cents, category: b.category || 'Utilities', accountId: b.accountId, payee: b.name, notes: `Bill due ${due}`, linkType: 'bill', linkId: b.id };
    const steps = { weekly: 7, fortnightly: 14 };
    let next = null;
    if (b.freq !== 'once') next = nextBillDate({ ...b, nextDue: due }, addDays(due, 1));
    await app.store.batch([{ coll: 'transactions', put: tx }, { coll: 'bills', put: { ...b, nextDue: next, lastPaid: v.date } }]);
  });
}
function debtPayment(d) {
  formSheet(`Payment: ${d.name}`, [{ key: 'cents', label: 'Amount', type: 'money', required: true }, { key: 'date', label: 'Date', type: 'date', required: true }, { key: 'accountId', label: 'From account', type: 'select', options: opt('accounts') }], { cents: d.minCents, date: app.today }, async (v) => {
    const bal = isNum(d.balanceCents) ? Math.max(0, d.balanceCents - v.cents) : null;
    await app.store.batch([{ coll: 'transactions', put: { date: v.date, type: 'expense', cents: v.cents, category: 'Debt repayment', accountId: v.accountId, payee: d.name, linkType: 'debt', linkId: d.id } }, { coll: 'debts', put: { ...d, balanceCents: bal, paidOff: bal === 0 ? true : d.paidOff } }]);
    if (bal === 0) toast('Debt destroyed. 🎖️');
    await app.actions.checkAchievements();
  });
}
function considerList(root) {
  const st = app.store, S = app.settings;
  const items = st.where('inbox', (i) => i.kind === 'purchase' && i.status === 'open');
  root.append(h('div', { class: 'commander', style: { marginBottom: '10px' } }, h('div', { class: 'badge' }, 'CO'), h('div', { class: 'msg' }, 'Is this worth the hours you worked to pay for it?')));
  root.append(h('button', { class: 'btn primary block', onclick: () => formSheet('Consider a purchase', [{ key: 'title', label: 'Item', type: 'text', required: true }, { key: 'costCents', label: 'Cost', type: 'money' }, { key: 'note', label: 'Why do I want it?', type: 'text' }], {}, (v) => st.put('inbox', { ...v, kind: 'purchase', status: 'open', considerUntil: st.now() + S.finance.impulseHours * 3600000 })) }, `+ Add (${S.finance.impulseHours}-hour rule)`));
  root.append(h('div', { class: 'card', style: { marginTop: '10px' } }, items.length ? h('div', { class: 'list' }, items.map((i) => { const left = i.considerUntil - st.now(); return h('div', { class: 'item' }, h('div', { class: 'grow' }, i.title, h('div', { class: 'tiny muted' }, `${money(i.costCents)} · ${left > 0 ? `decide in ${fmtDuration(left)}` : 'cooling-off done'}`)),
    h('button', { class: 'btn sm', disabled: left > 0, onclick: async () => { await st.batch([{ coll: 'inbox', put: { ...i, status: 'done' } }, { coll: 'transactions', put: { date: app.today, type: 'expense', cents: i.costCents, category: 'Other', payee: i.title, notes: 'Considered purchase' } }]); } }, 'Buy'),
    h('button', { class: 'btn sm ghost', onclick: () => st.put('inbox', { ...i, status: 'dropped' }) }, 'Drop')); })) : empty('🛑', 'Nothing waiting. Impulses go here first.')));
}

// ================= CARS =================
const V_STATUS = ['sourcing', 'acquired', 'diagnosis', 'awaiting parts', 'repair', 'ready', 'inspection/registration', 'listed', 'sold', 'archived'];
const vFields = [
  { key: 'label', label: 'Identifier / nickname', type: 'text', required: true }, { key: 'make', label: 'Make', type: 'text' }, { key: 'model', label: 'Model', type: 'text' }, { key: 'year', label: 'Year', type: 'number' },
  { key: 'status', label: 'Status', type: 'select', options: V_STATUS, default: 'acquired', required: true },
  { key: 'purchaseDate', label: 'Purchase date', type: 'date' }, { key: 'purchaseCents', label: 'Purchase price', type: 'money' },
  { key: 'plannedSaleCents', label: 'Planned sale price (estimate)', type: 'money' }, { key: 'expectedSaleDate', label: 'Expected sale date', type: 'date' },
  { key: 'manualHours', label: 'Labour hours not captured by timer', type: 'number' },
  { key: 'vin', label: 'VIN (private)', type: 'text' }, { key: 'rego', label: 'Rego (private)', type: 'text' },
  { key: 'safetyNotes', label: 'Safety / roadworthiness / compliance notes', type: 'textarea', hint: 'Disclose known faults honestly to buyers.' },
];
function cars(root) {
  const st = app.store;
  const id = app.route.parts[1] === 'v' ? app.route.parts[2] : null;
  if (id) return vehicleDetail(root, st.get('vehicles', id));
  const P = carPortfolio(st.all('vehicles'), st.all('vehicleExpenses'), st.all('sessions'));
  root.append(h('div', { class: 'card hero' }, h('div', { class: 'grid g2' },
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Capital tied up'), h('div', { class: 'v' }, money(P.capitalTied))),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Realised profit (pre-tax)'), h('div', { class: 'v ok' }, P.realisedProfit == null ? 'None yet' : money(P.realisedProfit))),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Expected (estimate, not cash)'), h('div', { class: 'v muted' }, money(P.expectedProfit))),
    h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Sold · profitable'), h('div', { class: 'v' }, `${P.soldCount} · ${P.profitableCount}`))),
    h('button', { class: 'btn primary block', style: { marginTop: '10px' }, onclick: () => editRecord('vehicles', vFields, null, { title: 'Add vehicle', defaults: { status: 'acquired', purchaseDate: app.today }, onSaved: (v) => app.go('work/cars/v/' + v.id) }) }, '+ Vehicle project')));
  const active = P.rows.filter((r) => !['sold', 'archived'].includes(r.v.status));
  const done = P.rows.filter((r) => ['sold', 'archived'].includes(r.v.status));
  const card = ({ v, f }) => {
    const jobs = st.where('vehicleJobs', (j) => j.vehicleId === v.id);
    const nextJob = jobs.filter((j) => j.status === 'todo').sort((a, b) => (a.order ?? 99) - (b.order ?? 99))[0];
    return h('div', { class: 'card', style: { cursor: 'pointer' }, tabIndex: 0, role: 'button', onclick: () => app.go('work/cars/v/' + v.id), onkeydown: (e) => e.key === 'Enter' && app.go('work/cars/v/' + v.id) },
      h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, v.label || `${v.year || ''} ${v.make || ''} ${v.model || ''}`), h('span', { class: `pill ${v.status === 'sold' ? 'ok' : v.status === 'awaiting parts' ? 'warn' : 'acc'}` }, v.status)),
      h('div', { class: 'small muted' }, `Cost ${money(f.cost)} · ${round(f.hours, 1)} h`, f.sold ? ` · profit ${money(f.profit)} · ROI ${f.roi == null ? '—' : round(f.roi * 100, 2) + '%'} · ${f.perHour == null ? '—' : money(Math.round(f.perHour)) + '/h'}` : f.expectedProfit != null ? ` · expected ${money(f.expectedProfit)} (estimate)` : ''),
      nextJob ? h('div', { class: 'small', style: { marginTop: '4px' } }, nextJob.blocked || nextJob.partsReady === false ? '⛔ ' : '➜ ', nextJob.title, nextJob.blocked ? ` (blocked: ${nextJob.blockedReason || 'unspecified'})` : '') : null);
  };
  root.append(h('h2', { class: 'h' }, 'Active'), active.length ? active.map(card) : empty('🚗', 'No active vehicle projects.'));
  if (done.length) root.append(h('details', { class: 'sect' }, h('summary', null, `Sold / archived (${done.length})`), h('div', { class: 'body' }, done.map(card))));
  const months = Object.keys(P.byMonth).sort();
  if (months.length) root.append(h('div', { class: 'card' }, h('h3', null, 'Monthly realised profit'), chart([{ name: 'Profit $', points: months.map((m) => ({ x: m, y: P.byMonth[m].profit / 100 })) }], { type: 'bar', yFmt: (v) => '$' + v, title: 'Monthly car profit' })));
  root.append(h('p', { class: 'tiny dim' }, 'Formula: cost = purchase + attributable expenses; profit = net sale proceeds − cost; ROI = profit / cost; profit/hour = profit / actual hours. Before tax. Verify local licensing, dealer thresholds, tax and consumer obligations yourself — not hardcoded here. Never conceal faults.'));
}

function vehicleDetail(root, v) {
  const st = app.store;
  if (!v) { root.append(empty('❓', 'Vehicle not found.', h('button', { class: 'btn', onclick: () => app.go('work/cars') }, 'Back'))); return; }
  const f = vehicleFinancials(v, st.all('vehicleExpenses'), st.all('sessions'));
  root.append(h('button', { class: 'btn sm ghost', onclick: () => app.go('work/cars') }, '← All vehicles'),
    h('div', { class: 'card hero' }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, v.label), h('button', { class: 'btn sm', onclick: () => editRecord('vehicles', vFields, v, { title: 'Edit vehicle', onSaved: async (nv) => { if (nv.status === 'sold' && v.status !== 'sold') await app.actions.markVehicleSold(nv.id, nv.saleCents, nv.saleDate || app.today); } }) }, 'Edit')),
      h('div', { class: 'small muted' }, [v.year, v.make, v.model].filter(Boolean).join(' '), ' · ', h('span', { class: 'pill acc' }, v.status)),
      h('div', { class: 'grid g2', style: { marginTop: '10px' } },
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Total cost'), h('div', { class: 'v' }, money(f.cost)), h('div', { class: 'tiny muted' }, `purchase ${money(v.purchaseCents)} + expenses ${money(f.expenses)}`)),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, f.sold ? 'Realised profit' : 'Expected profit'), h('div', { class: `v ${f.sold ? 'ok' : 'muted'}` }, money(f.sold ? f.profit : f.expectedProfit)), h('div', { class: 'tiny muted' }, f.sold ? `ROI ${f.roi == null ? '—' : round(f.roi * 100, 2) + '%'}` : 'Estimate — not realised')),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Labour'), h('div', { class: 'v' }, `${round(f.hours, 1)} h`)),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Profit / hour'), h('div', { class: 'v' }, f.perHour == null ? '—' : money(Math.round(f.perHour))))),
      v.status !== 'sold' ? h('button', { class: 'btn primary block', style: { marginTop: '10px' }, onclick: () => formSheet('Mark sold', [{ key: 'saleCents', label: 'Net sale proceeds', type: 'money', required: true }, { key: 'saleDate', label: 'Sale date', type: 'date', required: true }], { saleCents: v.plannedSaleCents, saleDate: app.today }, async (x) => { const { f } = await app.actions.markVehicleSold(v.id, x.saleCents, x.saleDate); await st.put('transactions', { date: x.saleDate, type: 'income', cents: x.saleCents, category: 'Cars (business)', accountId: 'ac_cars', payee: `Sale: ${v.label}`, linkType: 'vehicle', linkId: v.id }); toast(f.profit > 0 ? `Profit ${money(f.profit)} realised. +XP` : `Sold. Result ${money(f.profit)}.`); }) }, '💰 Mark sold') : null));
  // Jobs
  const jobs = st.where('vehicleJobs', (j) => j.vehicleId === v.id).sort((a, b) => (a.status === 'done') - (b.status === 'done') || (a.order ?? 99) - (b.order ?? 99));
  const jobFields = [{ key: 'title', label: 'Job', type: 'text', required: true }, { key: 'status', label: 'Status', type: 'select', options: [['todo', 'To do'], ['done', 'Done']], default: 'todo' }, { key: 'order', label: 'Order', type: 'number' }, { key: 'estMin', label: 'Estimate (min)', type: 'number' }, { key: 'partsReady', label: 'Parts ready', type: 'toggle', default: true }, { key: 'toolsReady', label: 'Tools ready', type: 'toggle', default: true }, { key: 'blocked', label: 'Blocked', type: 'toggle' }, { key: 'blockedReason', label: 'Blocked by', type: 'text' }, { key: 'noisy', label: 'Noisy / hazardous (daytime only)', type: 'toggle' }];
  root.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', null, 'Repair checklist / jobs'), h('button', { class: 'btn sm primary', onclick: () => editRecord('vehicleJobs', jobFields, null, { defaults: { vehicleId: v.id, status: 'todo', partsReady: true, toolsReady: true } }) }, '+ Job')),
    jobs.length ? h('div', { class: 'list' }, jobs.map((j) => h('div', { class: `item ${j.status === 'done' ? 'done' : ''}` },
      h('button', { class: 'check', role: 'checkbox', 'aria-checked': String(j.status === 'done'), 'aria-label': `Done ${j.title}`, onclick: () => st.put('vehicleJobs', { ...j, status: j.status === 'done' ? 'todo' : 'done' }) }, j.status === 'done' ? '✓' : ''),
      h('div', { class: 'grow', style: { cursor: 'pointer' }, onclick: () => editRecord('vehicleJobs', jobFields, j) }, h('div', { class: 't' }, j.title), h('div', { class: 'tiny muted' }, [j.estMin && `${j.estMin} min`, j.blocked && `⛔ ${j.blockedReason || 'blocked'}`, j.partsReady === false && 'awaiting parts', j.toolsReady === false && 'tools needed', j.noisy && 'noisy — daytime'].filter(Boolean).join(' · '))),
      h('button', { class: 'chip', 'aria-pressed': String(!!j.blocked), onclick: () => st.put('vehicleJobs', { ...j, blocked: !j.blocked }) }, j.blocked ? 'Unblock' : 'Block')))) : empty('🔧', 'No jobs yet. The next ready job feeds the evening engine.')));
  // Expenses
  const exps = st.where('vehicleExpenses', (e) => e.vehicleId === v.id).sort((a, b) => a.date < b.date ? 1 : -1);
  const expFields = [{ key: 'date', label: 'Date', type: 'date', required: true }, { key: 'category', label: 'Category', type: 'select', options: ['parts', 'fees', 'transport', 'registration', 'inspection', 'tools (allocated)', 'consumables', 'advertising', 'other'], default: 'parts' }, { key: 'cents', label: 'Amount', type: 'money', required: true }, { key: 'note', label: 'Note', type: 'text' }, { key: 'recordTx', label: 'Also record in Finance (car account)', type: 'toggle', default: true }];
  root.append(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', null, `Expenses · ${money(f.expenses)}`), h('button', { class: 'btn sm primary', onclick: () => editRecord('vehicleExpenses', expFields, null, { defaults: { vehicleId: v.id, date: app.today, recordTx: true }, onSaved: async (e, prev) => { if (e.recordTx && !prev) await st.put('transactions', { id: 'vtx_' + e.id, date: e.date, type: 'expense', cents: e.cents, category: 'Cars (business)', accountId: 'ac_cars', payee: `${v.label}: ${e.category}`, notes: e.note, linkType: 'vehicleExpense', linkId: e.id }); } }) }, '+ Expense')),
    exps.length ? h('div', { class: 'list' }, exps.map((e) => h('div', { class: 'item', style: { cursor: 'pointer' }, onclick: () => editRecord('vehicleExpenses', expFields, e, { onSaved: async (ne) => { const tx = st.get('transactions', 'vtx_' + ne.id); if (tx) await st.put('transactions', { ...tx, cents: ne.cents, date: ne.date }); } }) }, h('div', { class: 'grow' }, e.category, h('div', { class: 'tiny muted' }, `${e.date}${e.note ? ' · ' + e.note : ''}`)), h('span', { class: 'mono' }, money(e.cents))))) : empty('🧾', 'No expenses yet.'),
    h('p', { class: 'tiny dim' }, 'Linked finance entries share one source record — no double counting.')));
  // Compliance checklist
  const checklist = v.checklist || [];
  const newItem = h('input', { type: 'text', placeholder: 'e.g. Verify roadworthy requirements for SA', 'aria-label': 'New checklist item' });
  root.append(h('div', { class: 'card' }, h('h3', null, 'Compliance & obligations checklist'), h('p', { class: 'tiny dim' }, 'Record local licensing / tax / consumer obligations for you to verify. Thresholds are not hardcoded.'),
    checklist.map((c, i) => h('div', { class: 'row', style: { marginBottom: '6px' } }, h('button', { class: 'check', role: 'checkbox', 'aria-checked': String(!!c.done), onclick: () => { const cl = [...checklist]; cl[i] = { ...c, done: !c.done }; st.put('vehicles', { ...v, checklist: cl }); } }, c.done ? '✓' : ''), h('span', { class: 'grow' }, c.text), h('button', { class: 'btn sm ghost', onclick: () => st.put('vehicles', { ...v, checklist: checklist.filter((_, k) => k !== i) }) }, '✕'))),
    h('div', { class: 'row' }, newItem, h('button', { class: 'btn sm', onclick: () => newItem.value.trim() && st.put('vehicles', { ...v, checklist: [...checklist, { text: newItem.value.trim(), done: false }] }) }, 'Add'))));
  // Sessions + photos
  const ses = st.where('sessions', (s) => s.refType === 'vehicle' && s.refId === v.id);
  root.append(h('div', { class: 'card' }, h('h3', null, `Work sessions · ${round(ses.reduce((s, x) => s + (x.minutes || 0), 0) / 60, 1)} h`), ses.length ? ses.map((s) => h('div', { class: 'small' }, `${s.date} · ${s.minutes} min · ${s.outcome || ''}${s.nextStep ? ' → ' + s.nextStep : ''}`)) : h('div', { class: 'small muted' }, 'Sessions are logged from evening missions (define outcome → timer).'),
    h('button', { class: 'btn sm', style: { marginTop: '8px' }, onclick: () => formSheet('Log hours manually', [{ key: 'date', label: 'Date', type: 'date', required: true }, { key: 'minutes', label: 'Minutes', type: 'number', required: true }, { key: 'outcome', label: 'What was done', type: 'text' }], { date: app.today }, (x) => st.put('sessions', { ...x, category: 'cars', refType: 'vehicle', refId: v.id })) }, '+ Log time')));
  if (app.settings.modules.photos) root.append(photoBlock('vehicle', v.id));
}

export function photoBlock(type, id) {
  const st = app.store;
  const photos = st.where('attachments', (a) => a.linkedType === type && a.linkedId === id);
  return h('div', { class: 'card' }, h('h3', null, 'Photos (private, on-device)'), h('div', { class: 'row wrap' }, photos.map((p) => h('img', { class: 'photo', src: p.dataUrl, alt: 'Photo', onclick: async () => { if (await confirmDialog('Delete photo?', 'Removes it from this device.', { ok: 'Delete', danger: true })) await st.remove('attachments', p.id); } }))),
    h('input', { type: 'file', accept: 'image/*', 'aria-label': 'Add photo', onchange: async (e) => { const f = e.target.files[0]; if (!f) return; await st.put('attachments', { dataUrl: await readPhoto(f), linkedType: type, linkedId: id, kind: type, date: app.today }); } }));
}

// ================= BUSINESS (SPE3DY) =================
function business(root) {
  const st = app.store, S = app.settings;
  const sub = app.ui.bizTab || 'overview';
  root.append(seg([['overview', 'Overview'], ['orders', 'Orders'], ['jobs', 'Print jobs'], ['products', 'Products'], ['printers', 'Printers'], ['expenses', 'Expenses'], ['ideas', 'Ideas']], sub, (v) => { app.ui.bizTab = v; app.render(); }), h('div', { style: { height: '10px' } }));
  const data = { orders: st.all('orders'), printJobs: st.all('printJobs'), bizExpenses: st.all('bizExpenses'), sessions: st.all('sessions') };
  const tariff = S.finance.tariffCentsPerKwh;
  const prodOpts = opt('products'); const printerOpts = opt('printers'); const orderOpts = opt('orders', (o) => o.title || o.customer || o.id);
  if (sub === 'overview') {
    const [s, e] = [monthKey(app.today) + '-01', monthKey(app.today) + '-31'];
    const m = bizSummary(data, tariff, [s, e]);
    const all = bizSummary(data, tariff);
    const open = st.where('orders', (o) => !['shipped', 'done', 'cancelled'].includes(o.status));
    const due = open.filter((o) => o.dueDate && o.dueDate <= app.today);
    root.append(h('div', { class: 'card hero' }, h('div', { class: 'label' }, `${S.labels.business} · this month`),
      h('div', { class: 'grid g2', style: { marginTop: '8px' } },
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Revenue'), h('div', { class: 'v' }, money(m.revenue))),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Direct costs'), h('div', { class: 'v' }, money(m.directCosts)), h('div', { class: 'tiny muted' }, `material ${money(m.material)} · power ${tariff == null ? 'tariff unset' : money(m.electricity)} · fees/ship ${money(m.fees)}`)),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Gross contribution'), h('div', { class: 'v' }, money(m.gross))),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Net (after overhead)'), h('div', { class: `v ${m.net < 0 ? 'badc' : 'ok'}` }, money(m.net))),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Per printer-hour'), h('div', { class: 'v' }, m.perPrinterHour == null ? '—' : money(Math.round(m.perPrinterHour)))),
        h('div', { class: 'stat' }, h('div', { class: 'label' }, 'Per labour-hour'), h('div', { class: 'v' }, m.perLabourHour == null ? '—' : money(Math.round(m.perLabourHour))))),
      h('div', { class: 'small muted', style: { marginTop: '6px' } }, `All-time net ${money(all.net)} · ${all.orderCount} orders · ${m.failed} failed prints this month · refunds ${money(m.refunds)}`),
      S.finance.spe3dyProfitGoalCents != null ? h('div', { style: { marginTop: '8px' } }, h('div', { class: 'small' }, `Profit goal ${money(S.finance.spe3dyProfitGoalCents)}`), bar(all.net / S.finance.spe3dyProfitGoalCents * 100, 'ok')) : null,
      h('div', { class: 'row wrap', style: { marginTop: '10px' } },
        h('button', { class: 'btn sm', onclick: () => formSheet('Business settings', [{ key: 'tariffCentsPerKwh', label: 'Electricity tariff (cents per kWh)', type: 'number' }, { key: 'spe3dyProfitGoalCents', label: 'Profit goal (Industrialist)', type: 'money' }], S.finance, (v) => st.saveSettings({ finance: v })) }, 'Tariff & goal'))));
    root.append(h('div', { class: 'card' }, h('h3', null, `Due today / overdue (${due.length})`), due.length ? due.map((o) => h('div', { class: 'small' }, `🖨️ ${o.title || 'Order'} · ${o.status} · due ${o.dueDate}`)) : h('div', { class: 'small muted' }, 'Nothing due.'),
      h('div', { class: 'small muted', style: { marginTop: '6px' } }, `${open.length} open orders · ${st.where('printJobs', (j) => j.status === 'queued').length} queued · ${st.where('printJobs', (j) => j.status === 'failed').length} failed`)));
    root.append(h('p', { class: 'tiny dim' }, 'Projections are never guaranteed. No live Shopify/Square/printer integration; no remote printer control. Material = grams/1000 × $/kg; electricity = kWh × tariff when known.'));
  }
  const ORDER_ST = ['new', 'printing', 'packing', 'shipped', 'done', 'cancelled'];
  if (sub === 'orders') root.append(collectionView({ coll: 'orders', title: 'Orders', csvName: 'orders', defaults: () => ({ status: 'new', qty: 1, dueDate: app.today }), sort: (a, b) => ((a.dueDate || '9') < (b.dueDate || '9') ? -1 : 1),
    fields: [{ key: 'title', label: 'Order', type: 'text', required: true }, { key: 'customer', label: 'Customer (optional, minimal)', type: 'text' }, { key: 'channel', label: 'Channel', type: 'select', options: ['Direct', 'Etsy', 'Shopify', 'Marketplace', 'Square', 'Other'] }, { key: 'productId', label: 'Product', type: 'select', options: prodOpts }, { key: 'qty', label: 'Qty', type: 'number' }, { key: 'priceCents', label: 'Price each', type: 'money' }, { key: 'dueDate', label: 'Due', type: 'date' }, { key: 'status', label: 'Status', type: 'select', options: ORDER_ST }, { key: 'feesCents', label: 'Platform/payment fees', type: 'money' }, { key: 'shippingCents', label: 'Shipping cost', type: 'money' }, { key: 'packagingCents', label: 'Packaging', type: 'money' }, { key: 'refundCents', label: 'Refund', type: 'money' }, { key: 'completedDate', label: 'Completed date', type: 'date' }, { key: 'notes', label: 'Notes', type: 'text' }],
    transform: (o) => ({ ...o, completedDate: ['shipped', 'done'].includes(o.status) && !o.completedDate ? app.today : o.completedDate }),
    row: (o) => ({ title: o.title, sub: `${o.status}${o.dueDate ? ' · due ' + o.dueDate : ''}${o.channel ? ' · ' + o.channel : ''}`, right: money((o.priceCents ?? null) == null ? null : o.priceCents * (o.qty || 1)) }) }));
  if (sub === 'jobs') root.append(collectionView({ coll: 'printJobs', title: 'Print jobs / production queue', csvName: 'print-jobs', defaults: () => ({ status: 'queued', date: app.today }), sort: (a, b) => (['printing', 'queued', 'failed', 'done'].indexOf(a.status) - ['printing', 'queued', 'failed', 'done'].indexOf(b.status)),
    fields: [{ key: 'title', label: 'Job', type: 'text', required: true }, { key: 'date', label: 'Date', type: 'date' }, { key: 'status', label: 'Status', type: 'select', options: ['queued', 'printing', 'done', 'failed'] }, { key: 'orderId', label: 'Order', type: 'select', options: orderOpts }, { key: 'productId', label: 'Product', type: 'select', options: prodOpts }, { key: 'printerId', label: 'Printer', type: 'select', options: printerOpts }, { key: 'grams', label: 'Material grams', type: 'number' }, { key: 'costPerKgCents', label: 'Filament cost per kg', type: 'money' }, { key: 'printMin', label: 'Print time (min)', type: 'number' }, { key: 'kwh', label: 'Energy kWh (if known)', type: 'number' }, { key: 'watts', label: 'Avg watts (estimate if kWh unknown)', type: 'number' }, { key: 'notes', label: 'Notes / failure reason', type: 'text' }],
    row: (j) => { const c = printJobCost(j, tariff); return { title: j.title, sub: `${j.status} · ${j.grams ?? '?'} g · ${j.printMin ?? '?'} min${st.get('printers', j.printerId) ? ' · ' + st.get('printers', j.printerId).name : ''}`, right: `${money(c.material, { unknown: '?' })}${c.electricity != null ? ' + ' + money(c.electricity) : ''}` }; } }));
  if (sub === 'products') root.append(collectionView({ coll: 'products', title: 'Products', csvName: 'products', fields: [{ key: 'name', label: 'Product', type: 'text', required: true }, { key: 'priceCents', label: 'Sale price', type: 'money' }, { key: 'grams', label: 'Material grams', type: 'number' }, { key: 'printMin', label: 'Print minutes', type: 'number' }, { key: 'stock', label: 'Stock on hand', type: 'number' }, { key: 'notes', label: 'Notes', type: 'text' }], row: (p) => ({ title: p.name, sub: `${p.grams ?? '?'} g · ${p.printMin ?? '?'} min · stock ${p.stock ?? '?'}`, right: money(p.priceCents) }) }));
  if (sub === 'printers') {
    const names = S.labels.printers || [];
    const missing = names.filter((n) => !st.all('printers').some((p) => p.name === n));
    if (missing.length) root.append(h('div', { class: 'banner' }, '🖨️', h('div', { class: 'grow' }, `Add preset printers: ${missing.join(', ')}? Status will be "unconfirmed" until you set it.`), h('button', { class: 'btn sm', onclick: async () => { for (const n of missing) await st.put('printers', { name: n, status: 'unconfirmed' }); } }, 'Confirm')));
    root.append(collectionView({ coll: 'printers', title: 'Printers', fields: [{ key: 'name', label: 'Name', type: 'text', required: true }, { key: 'status', label: 'Status', type: 'select', options: ['unconfirmed', 'active', 'maintenance', 'offline'] }, { key: 'watts', label: 'Typical watts', type: 'number' }, { key: 'lastMaintenance', label: 'Last maintenance', type: 'date' }, { key: 'notes', label: 'Maintenance notes (per manufacturer)', type: 'textarea' }], row: (p) => ({ title: p.name, sub: `${p.status}${p.lastMaintenance ? ' · serviced ' + p.lastMaintenance : ''}`, right: `${round(st.where('printJobs', (j) => j.printerId === p.id).reduce((s, j) => s + (j.printMin || 0), 0) / 60, 1)} h` }), search: false }));
  }
  if (sub === 'expenses') root.append(collectionView({ coll: 'bizExpenses', title: 'Business expenses', csvName: 'business-expenses', defaults: () => ({ date: app.today, kind: 'direct' }), sort: (a, b) => (a.date < b.date ? 1 : -1),
    fields: [{ key: 'date', label: 'Date', type: 'date', required: true }, { key: 'cents', label: 'Amount', type: 'money', required: true }, { key: 'category', label: 'Category', type: 'select', options: ['filament', 'consumables', 'packaging', 'shipping supplies', 'fees', 'equipment', 'software', 'marketing', 'other'] }, { key: 'kind', label: 'Type', type: 'select', options: [['direct', 'Direct cost'], ['overhead', 'Overhead']] }, { key: 'note', label: 'Note', type: 'text' }, { key: 'recordTx', label: 'Also record in Finance (business account)', type: 'toggle', default: true }],
    onSaved: async (e, prev) => { if (e.recordTx && !prev) await st.put('transactions', { id: 'btx_' + e.id, date: e.date, type: 'expense', cents: e.cents, category: 'Print business', accountId: 'ac_biz', payee: e.category, notes: e.note, linkType: 'bizExpense', linkId: e.id }); },
    row: (e) => ({ title: e.category || 'Expense', sub: `${e.date} · ${e.kind}`, right: money(e.cents) }) }));
  if (sub === 'ideas') root.append(collectionView({ coll: 'projects', title: 'Ideas & reinvestment', filter: (p) => p.area === 'business', defaults: { area: 'business', status: 'idea', steps: [] }, fields: projectFields, row: (p) => ({ title: p.name, sub: p.status, right: money(p.costCents, { unknown: '' }) }) }));
}

// ================= STUDY =================
function study(root) {
  const st = app.store, S = app.settings;
  const avail = S.availability.study;
  const items = actionableStudy({ assessments: st.all('assessments') });
  const remainingMin = items.reduce((s, a) => s + Math.max(0, (a.estMin || 0) - studyMin(a.id)), 0);
  const running = st.where('sessions', (s) => s.category === 'study' && !s.endTs && !s.occId)[0];
  const timerEl = h('div', { class: 'timerbig' });
  if (running) { timerEl.dataset.tickfn = '1'; timerEl._tick = () => { timerEl.textContent = fmtClock(st.now() - running.startTs); }; timerEl._tick(); }
  root.append(h('div', { class: 'card hero' },
    h('div', { class: 'row between' }, h('div', { class: 'label' }, 'Study availability'), seg([['available', 'Available'], ['unavailable', 'Unavailable'], ['unknown', 'Unknown']], avail, (v) => st.saveSettings({ availability: { study: v } }))),
    h('div', { class: 'small muted', style: { marginTop: '6px' } }, `${items.length} actionable assessment(s) · est. ${round(remainingMin / 60, 1)} h remaining (from your estimates)`),
    running ? h('div', { style: { marginTop: '10px' } }, timerEl, h('div', { class: 'small' }, running.outcome), h('button', { class: 'btn primary', style: { marginTop: '8px' }, onclick: () => formSheet('Finish study session', [{ key: 'completed', label: 'Outcome achieved', type: 'toggle', default: true }, { key: 'nextStep', label: 'Next step', type: 'text' }, { key: 'pct', label: 'Assessment % complete now', type: 'number' }], {}, async (v) => { const end = st.now(); const minutes = Math.round((end - running.startTs) / 60000); await st.put('sessions', { ...running, ...v, endTs: end, minutes }); if (running.refId && v.pct != null) { const a = st.get('assessments', running.refId); if (a) await st.put('assessments', { ...a, pct: v.pct, status: v.pct >= 100 ? 'done' : 'in progress' }); } if (minutes >= 25) await award(st, `study:${running.id}`, 'studyMission', { date: running.date, label: 'Study session' }); toast(`${minutes} min logged.`); }) }, '■ Finish session'))
      : h('button', { class: 'btn primary', style: { marginTop: '10px' }, onclick: () => formSheet('Start study session', [{ key: 'outcome', label: 'Session outcome', type: 'text', required: true }, { key: 'refId', label: 'Assessment', type: 'select', options: opt('assessments', 'title', (a) => a.status !== 'done') }], {}, (v) => st.put('sessions', { ...v, category: 'study', refType: 'assessments', date: app.today, startTs: st.now(), minutes: 0 })) }, '▶ Start study timer'),
    h('div', { class: 'tiny dim', style: { marginTop: '6px' } }, 'Sessions ≥25 min award study XP once each. Evening study missions are logged from Today.')));
  root.append(collectionView({ coll: 'subjects', title: 'Subjects', search: false, fields: [{ key: 'name', label: 'Subject', type: 'text', required: true }, { key: 'code', label: 'Code', type: 'text' }, { key: 'term', label: 'Term / study period', type: 'text' }, { key: 'notes', label: 'Notes', type: 'textarea' }], row: (s) => ({ title: s.name, sub: [s.code, s.term].filter(Boolean).join(' · '), right: `${st.where('assessments', (a) => a.subjectId === s.id && a.status !== 'done').length} open` }), emptyText: 'No subjects yet. Workload stays unknown until entered — nothing is guessed.' }));
  root.append(collectionView({ coll: 'assessments', title: 'Assessments & deadlines', csvName: 'assessments', defaults: { status: 'todo', pct: 0 }, sort: (a, b) => (a.status === 'done') - (b.status === 'done') || ((a.due || '9') < (b.due || '9') ? -1 : 1),
    fields: [{ key: 'title', label: 'Assessment / task', type: 'text', required: true }, { key: 'subjectId', label: 'Subject', type: 'select', options: opt('subjects') }, { key: 'due', label: 'Due date', type: 'date' }, { key: 'weight', label: 'Weighting %', type: 'number' }, { key: 'priority', label: 'Priority (1 high – 5 low)', type: 'number' }, { key: 'estMin', label: 'Estimated total minutes', type: 'number' }, { key: 'pct', label: '% complete', type: 'number' }, { key: 'status', label: 'Status', type: 'select', options: ['todo', 'in progress', 'blocked', 'done'] }, { key: 'dependsOn', label: 'Depends on', type: 'select', options: opt('assessments', 'title') }, { key: 'notes', label: 'Notes', type: 'textarea' }],
    row: (a) => { const days = a.due ? daysBetween(app.today, a.due) : null; return { title: a.title, sub: `${st.get('subjects', a.subjectId)?.name || ''} · ${a.status}${a.pct ? ` · ${a.pct}%` : ''} · logged ${round(studyMin(a.id) / 60, 1)} h${a.estMin ? ` / ${round(a.estMin / 60, 1)} h` : ''}`, right: a.due ? h('span', { class: days < 0 ? 'badc' : days <= 7 ? 'warnc' : '' }, days < 0 ? `${-days}d late` : `${days}d`) : '' }; } }));
}
function studyMin(id) { return app.store.where('sessions', (s) => s.refId === id || s.ref === `assessments:${id}`).reduce((s, x) => s + (x.minutes || 0), 0); }

// ================= PROJECTS =================
export const projectFields = [{ key: 'name', label: 'Project', type: 'text', required: true }, { key: 'status', label: 'Status', type: 'select', options: ['idea', 'active', 'paused', 'blocked', 'done'] }, { key: 'due', label: 'Due', type: 'date' }, { key: 'estMin', label: 'Estimate (min)', type: 'number' }, { key: 'costCents', label: 'Cost / investment', type: 'money' }, { key: 'notes', label: 'Notes', type: 'textarea' }];
function projects(root) {
  const st = app.store;
  const cols = ['active', 'idea', 'paused', 'blocked', 'done'];
  root.append(h('div', { class: 'row between' }, h('h2', { class: 'h' }, 'Personal projects'), h('button', { class: 'btn sm primary', onclick: () => editRecord('projects', projectFields, null, { defaults: { status: 'active', area: 'personal', steps: [] } }) }, '+ Project')));
  const all = st.where('projects', (p) => p.area !== 'business');
  if (!all.length) root.append(empty('🛠️', 'No projects yet. Unfinished projects → review inbox/backlog.'));
  for (const c of cols) {
    const ps = all.filter((p) => (p.status || 'idea') === c);
    if (!ps.length) continue;
    root.append(h('h2', { class: 'h' }, `${c} (${ps.length})`));
    for (const p of ps) {
      const steps = p.steps || [];
      const done = steps.filter((s) => s.done).length;
      const inp = h('input', { type: 'text', placeholder: 'Next action step…', 'aria-label': `New step for ${p.name}` });
      const mins = st.where('sessions', (s) => s.ref === `projects:${p.id}`).reduce((s, x) => s + (x.minutes || 0), 0);
      root.append(h('details', { class: 'sect', open: c === 'active' }, h('summary', null, p.name, h('span', { class: 'pill', style: { marginLeft: '8px' } }, `${done}/${steps.length}`)),
        h('div', { class: 'body' },
          h('div', { class: 'small muted' }, [p.due && `due ${p.due}`, p.estMin && `est ${p.estMin} min`, `logged ${mins} min`].filter(Boolean).join(' · ')),
          steps.length ? bar(done / steps.length * 100, 'ok') : null,
          steps.map((s, i) => h('div', { class: 'row', style: { margin: '6px 0' } }, h('button', { class: 'check', role: 'checkbox', 'aria-checked': String(!!s.done), onclick: () => { const ns = [...steps]; ns[i] = { ...s, done: !s.done }; st.put('projects', { ...p, steps: ns }); } }, s.done ? '✓' : ''), h('span', { class: 'grow' }, s.text), h('button', { class: 'btn sm ghost', 'aria-label': 'Remove step', onclick: () => st.put('projects', { ...p, steps: steps.filter((_, k) => k !== i) }) }, '✕'))),
          h('div', { class: 'row' }, inp, h('button', { class: 'btn sm', onclick: () => inp.value.trim() && st.put('projects', { ...p, steps: [...steps, { text: inp.value.trim(), done: false }] }) }, 'Add')),
          h('div', { class: 'row', style: { marginTop: '8px' } }, h('button', { class: 'btn sm', onclick: () => editRecord('projects', projectFields, p) }, 'Edit')))));
    }
  }
}
