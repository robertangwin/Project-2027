# Optional cross-device sync (not enabled)

PROJECT 2027 is local-only by default. GitHub Pages only serves static files and **can't** store or sync data.

If you want sync later, implement an adapter with the same interface as `IDBAdapter` in `js/core/db.js`:

```js
open(); getAll(coll); put(coll, rec); putMany(coll, recs); del(coll, id); clear(coll); batch(ops); getKV(key); setKV(key, value)
```

The recommended pattern is local-first. Keep `IDBAdapter` as the primary store and add a background replication queue that pushes changed records (every record has a stable `id` and an `updatedAt`) to a private backend.

## Requirements before enabling it

- Use a private, authenticated backend that you control, with per-user isolation. Examples are Supabase with row-level security, Cloudflare D1 behind Access, or a small Node API behind auth.
- Resolve conflicts by `updatedAt` (last writer wins) for each record. Make XP events append-only, keyed by their unique `id`, so they never double award.
- Never put user data, service keys or secrets in this repository or in frontend code. Use the user's own session token only.
- Don't use public database buckets.
- Keep the same JSON backup format, so you can always export, import and walk away.
