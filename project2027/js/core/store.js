// Single source of truth: an in-memory mirror of every collection, written through to
// the storage adapter. UI subscribes to change events and re-renders.
import { COLLECTIONS, defaultSettings, seedCollections, SCHEMA_VERSION, OLD_DEFAULT_WORKOUTS, DEFAULT_ROTATION } from './defaults.js';
import { localDate } from './time.js';

export const uid = () => (globalThis.crypto?.randomUUID ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));

export function deepMerge(base, over) {
  if (Array.isArray(base) || Array.isArray(over)) return over === undefined ? structuredClone(base) : over;
  if (base && typeof base === 'object' && over && typeof over === 'object') {
    const out = { ...base };
    for (const k of Object.keys(over)) out[k] = k in base ? deepMerge(base[k], over[k]) : over[k];
    return out;
  }
  return over === undefined ? base : over;
}

export class Store {
  constructor(adapter, opts = {}) {
    this.adapter = adapter;
    this.c = {};
    this.listeners = new Set();
    this._now = opts.now || (() => Date.now());
    this.settings = null;
  }
  now() { return this._now(); }
  today() { return localDate(this.now(), this.settings?.tz); }

  async init({ seed = true } = {}) {
    await this.adapter.open();
    for (const c of COLLECTIONS) {
      const rows = await this.adapter.getAll(c);
      this.c[c] = new Map(rows.map((r) => [r.id, r]));
    }
    const saved = await this.adapter.getKV('settings');
    this.firstRun = !saved;
    this.settings = deepMerge(defaultSettings(), saved || {});
    this.settings.schemaVersion = SCHEMA_VERSION;
    if (this.firstRun) {
      this.settings.firstUseDate = this.today();
      this.settings.firstUseTs = this.now();
      if (seed) await this.seed();
      await this.adapter.setKV('settings', this.settings);
    } else {
      // v1.0.1: rename old default one-on-one blocks, only if the owner hasn't edited them.
      const renames = { home: { h9: ['Individual attention (~15 min per child)', 'Play together / turn-taking'] }, kindyFull: { k14: ['Family play, outdoor activity, individual attention', 'Family play and outdoor activity'] }, kindyShort: { s11: ['Individual attention and family play', 'Play together / family play'] } };
      let changed = false;
      for (const [tk, m] of Object.entries(renames)) for (const blk of this.settings.templates?.[tk]?.blocks || []) if (m[blk.id] && blk.title === m[blk.id][0]) { blk.title = m[blk.id][1]; changed = true; }
      // v1.1.0: campaign Day 1 moves to 1 Jan 2027; earlier days become training days.
      const mig = this.settings.migrations || (this.settings.migrations = []);
      if (!mig.includes('campaign2027')) {
        if (this.settings.campaignStart === '2026-12-11') this.settings.campaignStart = '2027-01-01';
        if ((this.settings.reviewDates || []).some((r) => r.date === '2026-12-20')) this.settings.reviewDates = defaultSettings().reviewDates;
        mig.push('campaign2027'); changed = true;
      }
      // v1.2.0: short 4-day dumbbell rotation replaces the old Upper/Lower A/B routines; 100% = core goals only.
      if (!mig.includes('rotation2027')) {
        for (const k of OLD_DEFAULT_WORKOUTS) delete this.settings.workoutTemplates[k];
        const d = defaultSettings();
        this.settings.training = { ...d.training, ...(this.settings.training || {}), rotation: [...DEFAULT_ROTATION] };
        if (!Array.isArray(this.settings.coreGoals) || !this.settings.coreGoals.length) this.settings.coreGoals = d.coreGoals;
        const fm = this.c.achievementDefs?.get('first_blood');
        if (fm && fm.desc === 'First day with 100% execution') { const upd = { ...fm, desc: 'First day with all core goals done' }; this.c.achievementDefs.set(fm.id, upd); await this.adapter.put('achievementDefs', upd); }
        mig.push('rotation2027'); changed = true;
      }
      if (changed) await this.adapter.setKV('settings', this.settings);
    }
    if (!this.firstRun && !this.settings.firstUseDate) {
      this.settings.firstUseDate = this.today();
      await this.adapter.setKV('settings', this.settings);
    }
    return this;
  }

  async seed() {
    const s = seedCollections();
    const ts = this.now();
    for (const [coll, recs] of Object.entries(s)) {
      const full = recs.map((r) => ({ createdAt: ts, updatedAt: ts, ...r, id: r.id || uid() }));
      full.forEach((r) => this.c[coll].set(r.id, r));
      await this.adapter.putMany(coll, full);
    }
  }

  on(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  emit(info) { for (const fn of this.listeners) { try { fn(info); } catch (e) { console.error(e); } } }

  all(coll) { return [...(this.c[coll]?.values() || [])]; }
  get(coll, id) { return this.c[coll]?.get(id) || null; }
  where(coll, pred) { return this.all(coll).filter(pred); }

  _stamp(rec) {
    const ts = this.now();
    return { ...rec, id: rec.id || uid(), createdAt: rec.createdAt || ts, updatedAt: ts };
  }
  async put(coll, rec, { silent } = {}) {
    if (!this.c[coll]) throw new Error('Unknown collection ' + coll);
    const r = this._stamp(rec);
    this.c[coll].set(r.id, r);
    await this.adapter.put(coll, r);
    if (!silent) this.emit({ coll, id: r.id, op: 'put' });
    return r;
  }
  /** Insert only if no record with this id exists (idempotent generation). */
  async ensure(coll, rec) {
    const ex = this.get(coll, rec.id);
    if (ex) return ex;
    return this.put(coll, rec, { silent: true });
  }
  async patch(coll, id, changes) {
    const ex = this.get(coll, id);
    if (!ex) throw new Error(`Missing ${coll}/${id}`);
    return this.put(coll, { ...ex, ...changes });
  }
  async remove(coll, id) {
    this.c[coll].delete(id);
    await this.adapter.del(coll, id);
    this.emit({ coll, id, op: 'del' });
  }
  /** Linked writes in one transaction. ops: [{coll, put}|{coll, del}] */
  async batch(ops) {
    const prepared = ops.map((o) => (o.put ? { coll: o.coll, put: this._stamp(o.put) } : o));
    await this.adapter.batch(prepared);
    for (const o of prepared) { if (o.put) this.c[o.coll].set(o.put.id, o.put); else this.c[o.coll].delete(o.del); }
    this.emit({ op: 'batch' });
    return prepared.map((o) => o.put).filter(Boolean);
  }
  async saveSettings(patchOrFn) {
    const next = typeof patchOrFn === 'function' ? patchOrFn(structuredClone(this.settings)) || this.settings : deepMerge(this.settings, patchOrFn);
    this.settings = next;
    await this.adapter.setKV('settings', next);
    this.emit({ coll: 'settings', op: 'put' });
    return next;
  }
  async replaceAll(snapshot) {
    for (const c of COLLECTIONS) {
      await this.adapter.clear(c);
      const recs = snapshot.collections[c] || [];
      if (recs.length) await this.adapter.putMany(c, recs);
      this.c[c] = new Map(recs.map((r) => [r.id, r]));
    }
    this.settings = deepMerge(defaultSettings(), snapshot.settings || {});
    await this.adapter.setKV('settings', this.settings);
    this.emit({ op: 'replace' });
  }
  async mergeAll(snapshot) {
    for (const c of COLLECTIONS) {
      const recs = snapshot.collections[c] || [];
      if (!recs.length) continue;
      await this.adapter.putMany(c, recs);
      recs.forEach((r) => this.c[c].set(r.id, r));
    }
    this.emit({ op: 'merge' });
  }
}
