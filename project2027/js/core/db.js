// Storage adapters. The Store talks to an adapter with this interface, so a private
// authenticated sync backend can be added later without touching the UI:
//   open() -> Promise<void>
//   getAll(coll) -> Promise<Array>
//   put(coll, rec) / putMany(coll, recs) / del(coll, id) / clear(coll)
//   getKV(key) / setKV(key, value)
import { COLLECTIONS, SCHEMA_VERSION } from './defaults.js';

const DB_NAME = 'project2027';

export class IDBAdapter {
  constructor(name = DB_NAME) { this.name = name; this.db = null; this.kind = 'indexeddb'; }
  open() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.name, SCHEMA_VERSION);
      req.onupgradeneeded = (e) => {
        const db = req.result;
        // Non-destructive migrations: only ever create missing stores. Never delete data.
        for (const c of [...COLLECTIONS, 'kv']) {
          if (!db.objectStoreNames.contains(c)) db.createObjectStore(c, c === 'kv' ? undefined : { keyPath: 'id' });
        }
        // Future versioned migrations: if (e.oldVersion < 2) { ... transform records ... }
      };
      req.onsuccess = () => { this.db = req.result; this.db.onversionchange = () => this.db.close(); resolve(); };
      req.onerror = () => reject(req.error);
      req.onblocked = () => reject(new Error('Database upgrade blocked: close other open tabs of the app.'));
    });
  }
  _tx(stores, mode, fn) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(stores, mode);
      let result;
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('Transaction aborted'));
      result = fn(tx);
    });
  }
  getAll(coll) {
    return new Promise((resolve, reject) => {
      const r = this.db.transaction(coll).objectStore(coll).getAll();
      r.onsuccess = () => resolve(r.result || []); r.onerror = () => reject(r.error);
    });
  }
  put(coll, rec) { return this._tx([coll], 'readwrite', (tx) => { tx.objectStore(coll).put(rec); }); }
  putMany(coll, recs) { return this._tx([coll], 'readwrite', (tx) => { const s = tx.objectStore(coll); recs.forEach((r) => s.put(r)); }); }
  del(coll, id) { return this._tx([coll], 'readwrite', (tx) => { tx.objectStore(coll).delete(id); }); }
  clear(coll) { return this._tx([coll], 'readwrite', (tx) => { tx.objectStore(coll).clear(); }); }
  /** Atomic multi-collection write: ops = [{coll, put?:rec, del?:id}] */
  batch(ops) {
    const stores = [...new Set(ops.map((o) => o.coll))];
    return this._tx(stores, 'readwrite', (tx) => { for (const o of ops) { const s = tx.objectStore(o.coll); if (o.del != null) s.delete(o.del); else s.put(o.put); } });
  }
  getKV(key) {
    return new Promise((resolve, reject) => {
      const r = this.db.transaction('kv').objectStore('kv').get(key);
      r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error);
    });
  }
  setKV(key, value) { return this._tx(['kv'], 'readwrite', (tx) => { tx.objectStore('kv').put(value, key); }); }
}

export class MemoryAdapter {
  constructor() { this.data = {}; this.kv = {}; this.kind = 'memory'; }
  async open() { for (const c of COLLECTIONS) this.data[c] ||= new Map(); }
  async getAll(c) { return [...this.data[c].values()].map((r) => structuredClone(r)); }
  async put(c, r) { this.data[c].set(r.id, structuredClone(r)); }
  async putMany(c, rs) { rs.forEach((r) => this.data[c].set(r.id, structuredClone(r))); }
  async del(c, id) { this.data[c].delete(id); }
  async clear(c) { this.data[c].clear(); }
  async batch(ops) { for (const o of ops) { if (o.del != null) this.data[o.coll].delete(o.del); else this.data[o.coll].set(o.put.id, structuredClone(o.put)); } }
  async getKV(k) { return structuredClone(this.kv[k]); }
  async setKV(k, v) { this.kv[k] = structuredClone(v); }
}
