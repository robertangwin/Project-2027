# Presets

Put **private** presets outside this repository, or name them `*.private.preset.json` so `.gitignore` excludes them.

A preset is a JSON file:

```json
{
  "app": "project2027",
  "kind": "preset",
  "name": "My preset",
  "settings": { "ownerName": "…", "profile": { "ageAtStart": 0, "children": [] }, "week": { "wed": "kindyFull" }, "labels": { "business": "…" } },
  "collections": { "pets": [ { "id": "pet1", "name": "…", "species": "…" } ] }
}
```

To import one, go to **Settings → Data → Import preset file**. It deep-merges `settings` and adds any `collections` records that don't already exist. History is never removed.
