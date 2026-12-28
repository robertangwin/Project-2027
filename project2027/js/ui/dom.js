// Tiny DOM toolkit: hyperscript, sheets, toasts, forms, charts. No dependencies.
import { toCents, fmtMoney, isNum } from '../core/calc.js';

export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k in el && !k.startsWith('aria') && !k.startsWith('data') && k !== 'list' && k !== 'role') { try { el[k] = v; } catch { el.setAttribute(k, v); } }
    else el.setAttribute(k, v === true ? '' : v);
  }
  append(el, kids);
  return el;
}
function append(el, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k == null || k === false) continue;
    el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
}
export const frag = (...kids) => { const f = document.createDocumentFragment(); append(f, kids); return f; };
export const svgNS = 'http://www.w3.org/2000/svg';
export function s(tag, attrs = {}, ...kids) { const el = document.createElementNS(svgNS, tag); for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, v); append(el, kids); return el; }

// ---------- feedback ----------
let audioCtx;
export function beep(kind = 'ok', enabled = true) {
  if (!enabled) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    const f = { ok: [660, 990], xp: [880, 1320], warn: [330, 220], timer: [990, 660, 990] }[kind] || [600];
    o.type = 'square'; g.gain.value = 0.04; o.connect(g); g.connect(audioCtx.destination);
    const t = audioCtx.currentTime;
    f.forEach((hz, i) => o.frequency.setValueAtTime(hz, t + i * 0.09));
    g.gain.exponentialRampToValueAtTime(0.0001, t + f.length * 0.09 + 0.1);
    o.start(t); o.stop(t + f.length * 0.09 + 0.12);
  } catch { /* audio unavailable */ }
}
export function toast(msg, { action, onAction, ms = 3500 } = {}) {
  const box = document.getElementById('toasts');
  const t = h('div', { class: 'toast', role: 'status' }, h('div', { class: 'grow' }, msg), action && h('button', { class: 'btn sm', onclick: () => { onAction?.(); t.remove(); } }, action));
  box.append(t);
  setTimeout(() => t.remove(), ms);
}
export function xpFloat(amount, x, y) {
  if (!amount) return;
  const el = h('div', { class: 'xpfloat', style: { left: (x || innerWidth / 2) + 'px', top: (y || innerHeight / 2) + 'px' } }, `+${amount} XP`);
  document.body.append(el); setTimeout(() => el.remove(), 1000);
}

// ---------- sheets ----------
export function sheet(title, body, { actions = [], onClose, wide } = {}) {
  const prev = document.activeElement;
  const close = () => { scrim.remove(); document.removeEventListener('keydown', onKey); onClose?.(); prev?.focus?.(); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  const panel = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': title, style: wide ? { maxWidth: '860px' } : null },
    h('div', { class: 'grab' }),
    h('header', null, h('h3', null, title), h('button', { class: 'iconbtn', 'aria-label': 'Close', onclick: close }, '✕')),
    body,
    actions.length ? h('div', { class: 'actions' }, actions.map((a) => h('button', { class: `btn ${a.kind || ''}`, onclick: async () => { const r = await a.onClick?.(); if (r !== false) close(); } }, a.label))) : null);
  const scrim = h('div', { class: 'scrim', onclick: (e) => { if (e.target === scrim) close(); } }, panel);
  document.body.append(scrim);
  document.addEventListener('keydown', onKey);
  setTimeout(() => panel.querySelector('input,select,textarea,button:not(.iconbtn)')?.focus?.({ preventScroll: true }), 50);
  return { close, panel };
}
export function confirmDialog(title, text, { ok = 'Confirm', danger = false } = {}) {
  return new Promise((resolve) => {
    let done = false;
    sheet(title, h('p', { class: 'muted' }, text), {
      actions: [{ label: 'Cancel', onClick: () => { done = true; resolve(false); } }, { label: ok, kind: danger ? 'danger' : 'primary', onClick: () => { done = true; resolve(true); } }],
      onClose: () => { if (!done) resolve(false); },
    });
  });
}

// ---------- forms ----------
/** fields: [{key,label,type,options,required,hint,step,default,placeholder,show}] */
export function formEl(fields, rec = {}, ctx = {}) {
  const form = h('form', { class: 'form', onsubmit: (e) => e.preventDefault() });
  for (const f of fields) {
    if (f.type === 'heading') { form.append(h('h2', { class: 'h' }, f.label)); continue; }
    const v = rec[f.key] !== undefined ? rec[f.key] : typeof f.default === 'function' ? f.default() : f.default;
    let input;
    const id = 'f_' + f.key + '_' + Math.random().toString(36).slice(2, 6);
    switch (f.type) {
      case 'textarea': input = h('textarea', { id, name: f.key, placeholder: f.placeholder || '' }, v ?? ''); break;
      case 'select': case 'ref': {
        const opts = typeof f.options === 'function' ? f.options(ctx) : f.options;
        input = h('select', { id, name: f.key }, f.required ? null : h('option', { value: '' }, f.emptyLabel || '—'),
          opts.map((o) => { const [val, lab] = Array.isArray(o) ? o : [o, o]; return h('option', { value: val, selected: String(v) === String(val) }, lab); }));
        break;
      }
      case 'toggle': input = h('input', { id, name: f.key, type: 'checkbox', class: 'tog', checked: !!v }); break;
      case 'money': input = h('input', { id, name: f.key, type: 'text', inputmode: 'decimal', placeholder: f.placeholder || 'Unknown', value: isNum(v) ? (v / 100).toFixed(2) : '' }); break;
      case 'number': input = h('input', { id, name: f.key, type: 'number', inputmode: 'decimal', step: f.step || 'any', placeholder: f.placeholder || (f.nullable === false ? '' : 'Unset'), value: v ?? '' }); break;
      case 'multi': {
        const opts = typeof f.options === 'function' ? f.options(ctx) : f.options;
        const cur = new Set((v || []).map(String));
        input = h('div', { class: 'chips', 'data-multi': f.key }, opts.map((o) => { const [val, lab] = Array.isArray(o) ? o : [o, o]; const b = h('button', { type: 'button', class: 'chip', 'data-val': val, 'aria-pressed': cur.has(String(val)) ? 'true' : 'false', onclick: () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true') }, lab); return b; }));
        break;
      }
      default: input = h('input', { id, name: f.key, type: f.type || 'text', value: v ?? '', placeholder: f.placeholder || '', step: f.step });
    }
    input.dataset.type = f.type || 'text';
    input.dataset.key = f.key;
    if (f.type === 'toggle') form.append(h('label', { class: 'togrow', for: id }, h('div', null, f.label, f.hint && h('div', { class: 'hint tiny dim' }, f.hint)), input));
    else form.append(h('label', { class: 'field', for: id }, h('span', null, f.label, f.required ? ' *' : ''), input, f.hint && h('span', { class: 'hint' }, f.hint)));
  }
  return form;
}
export function readForm(form, fields) {
  const out = {}; const errors = [];
  for (const f of fields) {
    if (f.type === 'heading') continue;
    if (f.type === 'multi') { out[f.key] = [...form.querySelectorAll(`[data-multi="${f.key}"] .chip[aria-pressed="true"]`)].map((b) => (f.numeric ? Number(b.dataset.val) : b.dataset.val)); continue; }
    const el = form.querySelector(`[data-key="${f.key}"]`);
    if (!el) continue;
    let v;
    if (f.type === 'toggle') v = el.checked;
    else if (f.type === 'number') v = el.value === '' ? null : Number(el.value);
    else if (f.type === 'money') { v = toCents(el.value); if (el.value.trim() && v == null) errors.push(`${f.label}: invalid amount`); }
    else v = el.value === '' ? (f.type === 'text' || f.type === 'textarea' || !f.type ? '' : null) : el.value;
    if (f.numericSelect && v != null) v = Number(v);
    if (f.required && (v == null || v === '')) errors.push(`${f.label} is required`);
    if (f.type === 'number' && v != null && Number.isNaN(v)) errors.push(`${f.label}: not a number`);
    if (f.type === 'number' && v != null && f.min != null && v < f.min) errors.push(`${f.label}: minimum ${f.min}`);
    out[f.key] = v;
  }
  return { values: out, errors };
}
export function formSheet(title, fields, rec, onSave, { onDelete, extra, ctx } = {}) {
  const form = formEl(fields, rec || {}, ctx);
  const err = h('div', { class: 'badc small', role: 'alert' });
  const actions = [];
  if (onDelete) actions.push({ label: 'Delete', kind: 'danger', onClick: async () => { if (await confirmDialog('Delete record?', 'This removes it permanently from this device. Export a backup first if unsure.', { ok: 'Delete', danger: true })) { await onDelete(); return true; } return false; } });
  actions.push({ label: 'Save', kind: 'primary', onClick: async () => { const { values, errors } = readForm(form, fields); if (errors.length) { err.textContent = errors.join(' · '); return false; } await onSave(values); toast('Saved'); } });
  return sheet(title, h('div', null, extra, form, err), { actions });
}

// ---------- visuals ----------
export function ring(pct, label, sub, color = 'var(--accent)', size = 112) {
  const r = size / 2 - 8, c = 2 * Math.PI * r, p = pct == null ? 0 : Math.max(0, Math.min(1, pct / 100));
  return h('div', { class: 'ring', style: { width: size + 'px', height: size + 'px' } },
    s('svg', { width: size, height: size, viewBox: `0 0 ${size} ${size}`, 'aria-hidden': 'true' },
      s('circle', { cx: size / 2, cy: size / 2, r, fill: 'none', stroke: 'var(--line)', 'stroke-width': 9 }),
      s('circle', { cx: size / 2, cy: size / 2, r, fill: 'none', stroke: color, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-dasharray': `${c * p} ${c}` })),
    h('div', { class: 'c' }, h('div', null, h('div', { class: 'big', style: { fontSize: size > 100 ? '28px' : '20px' } }, label), sub && h('div', { class: 'tiny muted' }, sub))));
}
export function bar(pct, cls = '') { return h('div', { class: 'bar ' + cls, role: 'progressbar', 'aria-valuenow': Math.round(pct || 0), 'aria-valuemin': 0, 'aria-valuemax': 100 }, h('i', { style: { width: Math.max(0, Math.min(100, pct || 0)) + '%' } })); }

/** Line/bar chart with accessible table fallback. series: [{name, color, points:[{x:label, y}]}] */
export function chart(series, { type = 'line', height = 160, yFmt = (v) => v, title = 'Chart', target } = {}) {
  const pts = series.flatMap((sr) => sr.points);
  if (!pts.length) return h('div', { class: 'empty small' }, h('span', { class: 'ic' }, '📉'), 'Insufficient data yet.');
  const W = 320, H = height, P = { l: 34, r: 8, t: 10, b: 22 };
  const labels = [...new Set(pts.map((p) => p.x))];
  const ys = pts.map((p) => p.y).filter(isNum).concat(target != null ? [target] : []);
  let min = Math.min(0, ...ys), max = Math.max(...ys, 1);
  if (type === 'line' && ys.length) { min = Math.min(...ys); max = Math.max(...ys); const pad = (max - min) * 0.15 || 1; min -= pad; max += pad; }
  const X = (i) => P.l + (labels.length === 1 ? (W - P.l - P.r) / 2 : (i * (W - P.l - P.r)) / (labels.length - 1));
  const Y = (v) => P.t + (1 - (v - min) / (max - min || 1)) * (H - P.t - P.b);
  const g = s('svg', { class: 'chart', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': title });
  const grid = s('g', { class: 'grid' });
  for (let i = 0; i <= 3; i++) { const v = min + ((max - min) * i) / 3; grid.append(s('line', { x1: P.l, x2: W - P.r, y1: Y(v), y2: Y(v) }), s('text', { x: 2, y: Y(v) + 3 }, String(yFmt(Math.round(v * 10) / 10)))); }
  g.append(grid);
  if (target != null) g.append(s('line', { x1: P.l, x2: W - P.r, y1: Y(target), y2: Y(target), stroke: 'var(--ok)', 'stroke-dasharray': '4 3' }));
  const step = Math.ceil(labels.length / 6);
  labels.forEach((l, i) => { if (i % step === 0 || i === labels.length - 1) g.append(s('text', { x: X(i), y: H - 6, 'text-anchor': 'middle' }, String(l).slice(5) || l)); });
  series.forEach((sr, si) => {
    const color = sr.color || 'var(--accent)';
    if (type === 'bar') {
      const bw = Math.max(3, ((W - P.l - P.r) / labels.length) * 0.7 / series.length);
      sr.points.forEach((p) => { const i = labels.indexOf(p.x); if (!isNum(p.y)) return; const x = X(i) - (bw * series.length) / 2 + si * bw; g.append(s('rect', { x, y: Math.min(Y(p.y), Y(0)), width: bw, height: Math.abs(Y(0) - Y(p.y)), fill: color, rx: 2 })); });
    } else {
      const d = sr.points.filter((p) => isNum(p.y)).map((p, i) => `${i ? 'L' : 'M'}${X(labels.indexOf(p.x))},${Y(p.y)}`).join('');
      g.append(s('path', { d, fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linejoin': 'round' }));
      sr.points.forEach((p) => isNum(p.y) && g.append(s('circle', { cx: X(labels.indexOf(p.x)), cy: Y(p.y), r: 2.5, fill: color })));
    }
  });
  const table = h('details', { class: 'tiny muted' }, h('summary', null, 'Data table'), h('div', { class: 'tablewrap' }, h('table', { class: 't' },
    h('tr', null, h('th', null, 'Label'), series.map((sr) => h('th', { class: 'n' }, sr.name || 'Value'))),
    labels.map((l) => h('tr', null, h('td', null, l), series.map((sr) => { const p = sr.points.find((q) => q.x === l); return h('td', { class: 'n' }, p && isNum(p.y) ? yFmt(p.y) : '—'); }))))));
  const legend = series.length > 1 ? h('div', { class: 'row wrap tiny muted' }, series.map((sr) => h('span', { class: 'row' }, h('i', { style: { width: '10px', height: '10px', borderRadius: '3px', background: sr.color || 'var(--accent)', display: 'inline-block' } }), sr.name))) : null;
  return h('div', null, legend, g, table);
}

export function empty(icon, text, btn) { return h('div', { class: 'empty' }, h('span', { class: 'ic' }, icon), h('div', null, text), btn); }
export function money(c, opts) { return fmtMoney(c, opts); }
export function seg(options, value, onChange, { label } = {}) {
  return h('div', { class: 'seg', role: 'group', 'aria-label': label || 'Options' }, options.map(([v, l]) => h('button', { type: 'button', 'aria-pressed': String(v === value), onclick: () => onChange(v) }, l)));
}

export async function readPhoto(file, max = 1280) {
  const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
  const k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.82);
}
