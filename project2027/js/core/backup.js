// Backup / restore / CSV export. Imports are validated and previewed before any write.
import { APP_ID, COLLECTIONS, SCHEMA_VERSION } from './defaults.js';

export function makeSnapshot(store, { includePhotos = true } = {}) {
  const collections = {};
  for (const c of COLLECTIONS) {
    let rows = store.all(c);
    if (c === 'attachments' && !includePhotos) rows = [];
    collections[c] = rows;
  }
  return { app: APP_ID, kind: 'backup', schemaVersion: SCHEMA_VERSION, exportedAt: new Date(store.now()).toISOString(), includesPhotos: includePhotos, settings: store.settings, collections };
}

export function validateSnapshot(obj) {
  const errors = [];
  if (!obj || typeof obj !== 'object') return { ok: false, errors: ['File is not a JSON object.'] };
  if (obj.app !== APP_ID) errors.push('Not a PROJECT 2027 file (missing app id).');
  if (obj.kind === 'preset') return { ok: errors.length === 0, errors, preset: true };
  if (typeof obj.schemaVersion !== 'number') errors.push('Missing schemaVersion.');
  else if (obj.schemaVersion > SCHEMA_VERSION) errors.push(`Backup is from a newer app version (schema ${obj.schemaVersion}); update the app first.`);
  if (!obj.collections || typeof obj.collections !== 'object') errors.push('Missing collections.');
  else {
    for (const [c, rows] of Object.entries(obj.collections)) {
      if (!COLLECTIONS.includes(c)) { errors.push(`Unknown collection "${c}" (will be ignored).`); continue; }
      if (!Array.isArray(rows)) { errors.push(`Collection ${c} is not an array.`); continue; }
      const bad = rows.filter((r) => !r || typeof r !== 'object' || typeof r.id !== 'string');
      if (bad.length) errors.push(`${c}: ${bad.length} record(s) without a valid id.`);
      const ids = new Set(); let dup = 0; rows.forEach((r) => { if (ids.has(r?.id)) dup++; ids.add(r?.id); });
      if (dup) errors.push(`${c}: ${dup} duplicate id(s).`);
    }
  }
  const fatal = errors.filter((e) => !e.includes('will be ignored'));
  return { ok: fatal.length === 0, errors };
}

export function previewImport(store, snap) {
  const rows = [];
  for (const c of COLLECTIONS) {
    const inc = snap.collections?.[c] || [];
    const cur = store.all(c);
    const curIds = new Set(cur.map((r) => r.id));
    const newCount = inc.filter((r) => !curIds.has(r.id)).length;
    rows.push({ coll: c, current: cur.length, incoming: inc.length, new: newCount, overlapping: inc.length - newCount });
  }
  return rows.filter((r) => r.current || r.incoming);
}

/** Migrate older snapshots forward (non-destructive). */
export function migrateSnapshot(snap) {
  const s = structuredClone(snap);
  // v1 is current. Future: if (s.schemaVersion < 2) { ...transform...; s.schemaVersion = 2; }
  for (const c of COLLECTIONS) s.collections[c] ||= [];
  return s;
}

const esc = (v) => {
  if (v == null) return '';
  if (typeof v === 'object') v = JSON.stringify(v);
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export function toCSV(rows, columns) {
  if (!rows.length) return (columns || []).join(',') + '\n';
  const cols = columns || [...new Set(rows.flatMap((r) => Object.keys(r)))];
  return [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n') + '\n';
}

export function download(filename, text, mime = 'application/json') {
  const blob = new Blob([text], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
