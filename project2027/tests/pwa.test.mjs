import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;

test('service worker caches every shell file and all JS modules', () => {
  const sw = readFileSync(join(root, 'sw.js'), 'utf8');
  const list = [...sw.split('];')[0].matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]).filter(Boolean);
  for (const f of list) assert.ok(existsSync(join(root, f)), `missing ${f}`);
  const walk = (d) => readdirSync(join(root, d), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
  for (const js of walk('js')) assert.ok(list.includes(js), `sw.js does not cache ${js}`);
});

test('manifest uses relative paths (works under a GitHub Pages sub-path)', () => {
  const m = JSON.parse(readFileSync(join(root, 'manifest.webmanifest'), 'utf8'));
  assert.equal(m.display, 'standalone');
  assert.ok(m.start_url.startsWith('./') && m.scope === './');
  for (const i of m.icons) { assert.ok(!i.src.startsWith('/'), 'icon path must be relative'); assert.ok(existsSync(join(root, i.src))); }
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  assert.ok(!/(href|src)="\//.test(html), 'index.html must not use root-absolute URLs');
});

test('no secrets or personal preset committed in the public app folder', () => {
  const walk = (d) => readdirSync(join(root, d), { withFileTypes: true }).filter((e) => !['node_modules', '.git'].includes(e.name)).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
  const files = walk('.').filter((f) => /\.(js|json|html|webmanifest)$/.test(f) && !f.includes('package'));
  for (const f of files) {
    const t = readFileSync(join(root, f), 'utf8');
    assert.ok(!/Stella|Robert|Bambu/.test(t), `${f} contains personal preset data`);
    assert.ok(!/(api[_-]?key|secret)\s*[:=]\s*['"][A-Za-z0-9]{12,}/i.test(t), `${f} looks like it contains a secret`);
  }
});
