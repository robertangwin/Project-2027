// Schema-driven list + editor used by every data table in the app.
import { h, formSheet, empty, toast } from './dom.js';
import { app } from './ctx.js';
import { toCSV, download } from '../core/backup.js';

export function editRecord(coll, fields, rec, { title, defaults = {}, onSaved, transform, canDelete = true } = {}) {
  const isNew = !rec?.id;
  formSheet(title || (isNew ? 'Add' : 'Edit'), fields, rec || defaults, async (vals) => {
    let next = { ...(rec || defaults), ...vals };
    if (transform) next = await transform(next, rec) || next;
    const saved = await app.store.put(coll, next);
    await onSaved?.(saved, rec);
  }, { onDelete: !isNew && canDelete ? async () => { await app.store.remove(coll, rec.id); toast('Deleted'); } : null });
}

export function collectionView({ coll, title, fields, row, filter = () => true, sort, addLabel = 'Add', defaults = {}, onSaved, transform, csvName, emptyText = 'Nothing here yet.', emptyIcon = '🗂️', search = true, header, limit = 200, editTitle }) {
  const wrap = h('div', { class: 'card' });
  const listEl = h('div', { class: 'list' });
  let q = '';
  const draw = () => {
    let rows = app.store.all(coll).filter(filter);
    if (q) rows = rows.filter((r) => JSON.stringify(r).toLowerCase().includes(q));
    if (sort) rows.sort(sort);
    listEl.replaceChildren();
    if (!rows.length) { listEl.append(empty(emptyIcon, q ? 'No matches.' : emptyText)); return; }
    for (const r of rows.slice(0, limit)) {
      const v = row(r);
      const el = v instanceof Node ? v : h('div', { class: 'item' },
        v.left || null,
        h('div', { class: 'grow' }, h('div', { class: 't' }, v.title), v.sub && h('div', { class: 'small muted' }, v.sub)),
        v.right != null ? h('div', { class: 'mono small', style: { textAlign: 'right' } }, v.right) : null);
      el.tabIndex = 0; el.style.cursor = 'pointer'; el.setAttribute('role', 'button');
      const open = (e) => { if (e.target.closest('button,input,a,select')) return; editRecord(coll, fields, r, { onSaved, transform, title: editTitle || 'Edit' }); };
      el.addEventListener('click', open); el.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(e); });
      listEl.append(el);
    }
    if (rows.length > limit) listEl.append(h('div', { class: 'small muted', style: { padding: '8px' } }, `Showing ${limit} of ${rows.length}. Use search to narrow.`));
  };
  wrap.append(...[
    h('div', { class: 'row between', style: { marginBottom: '8px' } }, h('h3', { style: { margin: 0 } }, title),
      h('div', { class: 'row' },
        csvName && h('button', { class: 'btn sm ghost', title: 'Export CSV', onclick: () => { download(`${csvName}-${app.store.today()}.csv`, toCSV(app.store.all(coll).filter(filter)), 'text/csv'); toast('CSV exported'); } }, 'CSV'),
        h('button', { class: 'btn sm primary', onclick: () => editRecord(coll, fields, null, { defaults: typeof defaults === 'function' ? defaults() : defaults, onSaved, transform, title: addLabel }) }, '+ ' + addLabel))),
    header || null,
    search ? h('input', { type: 'search', placeholder: 'Search…', 'aria-label': `Search ${title}`, style: { marginBottom: '6px', minHeight: '40px' }, oninput: (e) => { q = e.target.value.toLowerCase(); draw(); } }) : null,
    listEl].filter(Boolean));
  draw();
  return wrap;
}

export const opt = (coll, labelKey = 'name', pred = () => true) => () => app.store.all(coll).filter(pred).map((r) => [r.id, typeof labelKey === 'function' ? labelKey(r) : r[labelKey] || r.title || r.id]);
