// Pure calculations: money (integer cents), car flipping, print business, finance,
// nutrition, hydration, fasting, body metrics and training progression.

// ---------- Money ----------
export const isNum = (v) => typeof v === 'number' && !Number.isNaN(v);
export function toCents(input) {
  if (input === '' || input == null) return null;
  const n = Number(String(input).replace(/[$,\s]/g, ''));
  return Number.isFinite(n) ? Math.round(n * 100) : null;
}
export function fmtMoney(cents, { unknown = 'Unknown', sign = false } = {}) {
  if (!isNum(cents)) return unknown;
  const neg = cents < 0;
  const s = (Math.abs(cents) / 100).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${neg ? '−' : sign && cents > 0 ? '+' : ''}$${s}`;
}
const sum = (arr, f = (x) => x) => arr.reduce((s, x) => s + (f(x) || 0), 0);

// ---------- Car flipping ----------
/** cost = purchase + attributable expenses; profit = net proceeds − cost; only realised once sold. */
export function vehicleFinancials(v, expenses = [], sessions = []) {
  const exp = sum(expenses.filter((e) => e.vehicleId === v.id), (e) => e.cents);
  const loggedMin = sum(sessions.filter((s) => s.refType === 'vehicle' && s.refId === v.id), (s) => s.minutes);
  const hours = (v.manualHours ?? 0) + loggedMin / 60;
  const purchase = isNum(v.purchaseCents) ? v.purchaseCents : null;
  const cost = purchase == null ? null : purchase + exp;
  const sold = v.status === 'sold' && isNum(v.saleCents);
  const profit = sold && cost != null ? v.saleCents - cost : null;
  const roi = profit != null && cost > 0 ? profit / cost : null;
  const perHour = profit != null && hours > 0 ? profit / hours : null;
  const expectedProfit = !sold && isNum(v.plannedSaleCents) && cost != null ? v.plannedSaleCents - cost : null;
  return { expenses: exp, cost, hours, profit, roi, perHour, sold, expectedProfit, capitalTied: !sold && cost != null ? cost : 0 };
}
export function carPortfolio(vehicles, expenses, sessions) {
  const rows = vehicles.map((v) => ({ v, f: vehicleFinancials(v, expenses, sessions) }));
  const sold = rows.filter((r) => r.f.sold && r.f.profit != null);
  const byMonth = {};
  for (const r of sold) { const k = (r.v.saleDate || '').slice(0, 7) || 'unknown'; byMonth[k] ||= { count: 0, profit: 0 }; byMonth[k].count++; byMonth[k].profit += r.f.profit; }
  return {
    rows,
    capitalTied: sum(rows, (r) => r.f.capitalTied),
    realisedProfit: sold.length ? sum(sold, (r) => r.f.profit) : null,
    expectedProfit: sum(rows.filter((r) => !r.f.sold), (r) => r.f.expectedProfit),
    profitableCount: sold.filter((r) => r.f.profit > 0).length,
    soldCount: sold.length,
    byMonth,
  };
}

// ---------- Print business ----------
export const materialCents = (grams, costPerKgCents) => (isNum(grams) && isNum(costPerKgCents) ? Math.round((grams / 1000) * costPerKgCents) : null);
export const electricityCents = (kwh, tariffCentsPerKwh) => (isNum(kwh) && isNum(tariffCentsPerKwh) ? Math.round(kwh * tariffCentsPerKwh) : null);

export function printJobCost(job, tariff) {
  const mat = materialCents(job.grams, job.costPerKgCents);
  const kwh = isNum(job.kwh) ? job.kwh : (isNum(job.watts) && isNum(job.printMin) ? (job.watts / 1000) * (job.printMin / 60) : null);
  const elec = electricityCents(kwh, tariff);
  return { material: mat, electricity: elec, kwh, total: (mat ?? 0) + (elec ?? 0), complete: mat != null && elec != null };
}

export function bizSummary({ orders = [], printJobs = [], bizExpenses = [], sessions = [] }, tariff, range = null) {
  const inR = (d) => !range || (d && d >= range[0] && d <= range[1]);
  const done = orders.filter((o) => ['shipped', 'done'].includes(o.status) && inR(o.completedDate || o.dueDate));
  const revenue = sum(done, (o) => (o.priceCents || 0) * (o.qty || 1));
  const refunds = sum(orders.filter((o) => inR(o.refundDate || o.completedDate || o.dueDate)), (o) => o.refundCents);
  const fees = sum(done, (o) => (o.feesCents || 0) + (o.shippingCents || 0) + (o.packagingCents || 0));
  const jobs = printJobs.filter((j) => j.status !== 'queued' && inR(j.date));
  const jobCosts = jobs.map((j) => printJobCost(j, tariff));
  const material = sum(jobCosts, (c) => c.material);
  const electricity = sum(jobCosts, (c) => c.electricity);
  const directExp = sum(bizExpenses.filter((e) => e.kind !== 'overhead' && inR(e.date)), (e) => e.cents);
  const overhead = sum(bizExpenses.filter((e) => e.kind === 'overhead' && inR(e.date)), (e) => e.cents);
  const directCosts = material + electricity + fees + directExp;
  const gross = revenue - refunds - directCosts;
  const net = gross - overhead;
  const printerHours = sum(jobs, (j) => j.printMin) / 60;
  const labourHours = sum(sessions.filter((s) => s.category === 'spe3dy' && inR(s.date)), (s) => s.minutes) / 60;
  return {
    revenue, refunds, fees, material, electricity, directExp, overhead, directCosts, gross, net,
    printerHours, labourHours,
    perPrinterHour: printerHours > 0 ? net / printerHours : null,
    perLabourHour: labourHours > 0 ? net / labourHours : null,
    electricityKnown: isNum(tariff), failed: printJobs.filter((j) => j.status === 'failed' && inR(j.date)).length,
    orderCount: done.length,
  };
}

// ---------- Household finance ----------
/** Balances per account. Transfers move money between accounts without being income/expense. */
export function accountBalances(accounts, txs) {
  const bal = {};
  for (const a of accounts) bal[a.id] = isNum(a.openingCents) ? a.openingCents : null;
  const add = (id, d) => { if (!(id in bal)) return; bal[id] = (bal[id] ?? 0) + d; };
  for (const t of txs) {
    const c = t.cents || 0;
    if (t.type === 'income' || t.type === 'refund') add(t.accountId, c);
    else if (t.type === 'expense') add(t.accountId, -c);
    else if (t.type === 'transfer') { add(t.accountId, -c); add(t.toAccountId, c); }
  }
  return bal;
}
/** Income/expense totals that exclude transfers (no double counting); refunds net off expenses. */
export function cashflow(txs, range = null, filter = () => true) {
  const inR = (d) => !range || (d >= range[0] && d <= range[1]);
  const rows = txs.filter((t) => inR(t.date) && filter(t));
  const income = sum(rows.filter((t) => t.type === 'income'), (t) => t.cents);
  const expenses = sum(rows.filter((t) => t.type === 'expense'), (t) => t.cents);
  const refunds = sum(rows.filter((t) => t.type === 'refund'), (t) => t.cents);
  const byCat = {};
  for (const t of rows) {
    if (t.type === 'expense') byCat[t.category || 'Uncategorised'] = (byCat[t.category || 'Uncategorised'] || 0) + t.cents;
    if (t.type === 'refund') byCat[t.category || 'Uncategorised'] = (byCat[t.category || 'Uncategorised'] || 0) - t.cents;
  }
  return { income, expenses, refunds, netSpend: expenses - refunds, net: income - expenses + refunds, byCat, count: rows.length };
}
export function netWorth(accounts, txs, debts) {
  const bal = accountBalances(accounts, txs);
  const known = Object.values(bal).filter(isNum);
  const assets = known.length ? known.reduce((a, b) => a + b, 0) : null;
  const liab = sum(debts.filter((d) => !d.paidOff), (d) => d.balanceCents);
  const unknownAccounts = Object.values(bal).filter((v) => !isNum(v)).length;
  return { assets, liabilities: liab, net: assets == null ? null : assets - liab, unknownAccounts };
}
export function nextBillDate(bill, from) {
  if (!bill.nextDue) return null;
  let d = bill.nextDue;
  const step = { weekly: 7, fortnightly: 14 }[bill.freq];
  const addMonths = (s, n) => { const [y, m, dd] = s.split('-').map(Number); const t = new Date(Date.UTC(y, m - 1 + n, 1)); const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate(); return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}-${String(Math.min(dd, last)).padStart(2, '0')}`; };
  let guard = 0;
  while (d < from && guard++ < 1000) {
    if (step) { const t = new Date(Date.parse(d + 'T00:00:00Z') + step * 86400000); d = t.toISOString().slice(0, 10); }
    else if (bill.freq === 'monthly') d = addMonths(d, 1);
    else if (bill.freq === 'quarterly') d = addMonths(d, 3);
    else if (bill.freq === 'yearly') d = addMonths(d, 12);
    else break;
  }
  return d;
}

// ---------- Nutrition ----------
const MAC = ['kcal', 'protein', 'carbs', 'fat', 'fibre'];
export function recipeTotals(recipe, foods) {
  const t = Object.fromEntries(MAC.map((k) => [k, 0]));
  let unknown = !recipe.ingredients?.length;
  for (const ing of recipe.ingredients || []) {
    const f = foods.find((x) => x.id === ing.foodId);
    if (!f || !isNum(ing.grams)) { unknown = true; continue; }
    for (const k of MAC) { if (!isNum(f.per100?.[k])) { if (k !== 'fibre') unknown = true; continue; } t[k] += (f.per100[k] * ing.grams) / 100; }
  }
  const servings = isNum(recipe.yieldServings) && recipe.yieldServings > 0 ? recipe.yieldServings : null;
  const perServe = servings ? Object.fromEntries(MAC.map((k) => [k, t[k] / servings])) : null;
  const totalGrams = sum(recipe.ingredients || [], (i) => i.grams);
  return { total: t, perServe, servings, unknown, totalGrams };
}
export function foodDayTotals(entries) {
  const t = Object.fromEntries([...MAC, 'fruit', 'veg', 'alcoholKcal'].map((k) => [k, 0]));
  for (const e of entries) for (const k of Object.keys(t)) t[k] += e[k] || 0;
  return t;
}
export function macroKcal(p, c, f) { return p * 4 + c * 4 + f * 9; }

// ---------- Hydration ----------
export function fluidTotals(entries) {
  const total = sum(entries, (e) => e.ml);
  const water = sum(entries.filter((e) => e.type === 'water'), (e) => e.ml);
  return { total, water, other: total - water, count: entries.length };
}
export function hydrationCue(milestones, nowMin, total, toMin) {
  const next = milestones.find(([t]) => toMin(t) >= nowMin);
  const passed = milestones.filter(([t]) => toMin(t) < nowMin);
  const expected = passed.length ? passed[passed.length - 1][1] : 0;
  return { next, expected, behind: Math.max(0, expected - total) };
}

// ---------- Fasting ----------
export function fastState(fast, now) {
  if (!fast) return null;
  const end = fast.endTs || null;
  const elapsed = (end || now) - fast.startTs;
  const plannedMs = (fast.plannedHours || 16) * 3600000;
  return { elapsed, plannedMs, plannedEndTs: fast.startTs + plannedMs, remaining: fast.startTs + plannedMs - now, active: !end, pct: Math.min(1, elapsed / plannedMs) };
}

// ---------- Body ----------
export function bmi(kg, cm) { return isNum(kg) && isNum(cm) && cm > 0 ? kg / (cm / 100) ** 2 : null; }
/** Mifflin–St Jeor (informational only). sex: 'male' | 'female' | null */
export function mifflin(kg, cm, age, sex = 'male') {
  if (![kg, cm, age].every(isNum)) return null;
  return 10 * kg + 6.25 * cm - 5 * age + (sex === 'female' ? -161 : 5);
}
export function rollingAvg(points, days = 7) {
  // points: [{date, value}] sorted asc
  return points.map((p, i) => {
    const win = points.filter((q) => q.date <= p.date && q.date > shift(p.date, -days));
    return { date: p.date, value: p.value, avg: win.reduce((s, q) => s + q.value, 0) / win.length };
  });
}
function shift(d, n) { const t = new Date(Date.parse(d + 'T00:00:00Z') + n * 86400000); return t.toISOString().slice(0, 10); }

// ---------- Training ----------
/** Double progression. Suggest increase only when ALL planned working sets hit top of range with sound form. */
export function progressionSuggestion(ex, lastSets, smallestIncrement) {
  const working = (lastSets || []).filter((s) => s.done && !s.warmup);
  if (working.length < ex.sets) return { action: 'hold', why: 'Not enough completed working sets last session to judge.' };
  const formIssue = working.some((s) => s.formIssue || (isNum(s.rir) && s.rir < 0));
  if (formIssue) return { action: 'reduce', why: 'Form or recovery flagged — consider fewer reps or less weight.' };
  const allTop = working.slice(0, ex.sets).every((s) => isNum(s.reps) && s.reps >= ex.repMax);
  const load = Math.max(...working.map((s) => s.load || 0));
  if (allTop) {
    if (ex.unit === 'sec') return { action: 'increase', why: `All sets reached ${ex.repMax}s. Progress the variation or add load when ready.` };
    return { action: 'increase', why: `All ${ex.sets} sets hit ${ex.repMax} reps. Suggest smallest available increase${isNum(smallestIncrement) ? ` (+${smallestIncrement} kg → ${load + smallestIncrement} kg)` : ' (set equipment increments)'}.`, load: isNum(smallestIncrement) ? load + smallestIncrement : null };
  }
  return { action: 'hold', why: `Keep ${load || '—'} kg and build reps toward ${ex.repMax}.`, load };
}

export function personalRecords(workouts) {
  const pr = {};
  for (const w of workouts) for (const s of w.sets || []) {
    if (!s.done || !isNum(s.reps)) continue;
    const k = s.exName;
    const vol = (s.load || 0) * s.reps;
    pr[k] ||= { maxLoad: 0, maxLoadDate: null, maxReps: 0, maxVol: 0, e1rm: 0 };
    const r = pr[k];
    if ((s.load || 0) > r.maxLoad) { r.maxLoad = s.load; r.maxLoadDate = w.date; }
    if (s.reps > r.maxReps) r.maxReps = s.reps;
    if (vol > r.maxVol) r.maxVol = vol;
    const e = s.load ? s.load * (1 + s.reps / 30) : 0; // Epley estimate, informational
    if (e > r.e1rm) r.e1rm = Math.round(e * 10) / 10;
  }
  return pr;
}

export function pct(n, d) { return d ? Math.round((n / d) * 1000) / 10 : null; }
export function round(n, dp = 0) { if (!isNum(n)) return n; const f = 10 ** dp; return Math.round(n * f) / f; }
