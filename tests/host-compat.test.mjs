/**
 * [INPUT]: package metadata, lockfile and CI workflow
 * [OUTPUT]: checks the pinned DSH smoke-test version
 * [POS]: keeps platform release checks aligned with the plugin manifest
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
test('release smoke uses the declared host version', () => {
  const manifest = JSON.parse(read('../package.json'));
  const lock = JSON.parse(read('../package-lock.json')).packages[''];
  const workflow = read('../.github/workflows/ci.yml');
  assert.equal(lock.version, manifest.version);
  assert.equal(lock.engines.dsh, manifest.engines.dsh);
  assert.ok(workflow.includes('DSH_VERSION: ' + manifest.engines.dsh));
  assert.equal(manifest.engines.dsh, '0.3.0-rc.5');
});
