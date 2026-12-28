import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../.github/scripts/publish-release.sh', import.meta.url));

function runRelease(overrides = {}, version = '1.0.0') {
  const dir = mkdtempSync(join(tmpdir(), 'idm-release-test-'));
  try {
    const bin = join(dir, 'bin');
    const calls = join(dir, 'calls');
    mkdirSync(bin);
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ version }));
    writeFileSync(calls, '');
    writeFileSync(join(bin, 'git'), `#!/usr/bin/env bash
if [[ "$1" == "merge-base" ]]; then exit "\${MOCK_ANCESTOR:-0}"; fi
if [[ "$*" == "rev-parse HEAD" ]]; then echo commit123; exit 0; fi
if [[ "$1" == "rev-parse" && -n "\${MOCK_TAG_COMMIT:-}" ]]; then echo "$MOCK_TAG_COMMIT"; exit 0; fi
exit 1
`, { mode: 0o755 });
    writeFileSync(join(bin, 'gh'), `#!/usr/bin/env bash
printf '%s\\n' "$*" >> "$CALLS"
if [[ "$1" == "api" ]]; then
  case "$MOCK_RELEASE" in
    missing) echo 'gh: Not Found (HTTP 404)' >&2; exit 1 ;;
    existing) echo false ;;
    draft) echo true ;;
    denied) echo 'gh: Forbidden (HTTP 403)' >&2; exit 1 ;;
  esac
fi
`, { mode: 0o755 });
    const result = spawnSync('bash', [script], {
      cwd: dir,
      encoding: 'utf8',
      env: {
        ...process.env,
        PATH: `${bin}:${process.env.PATH}`,
        CALLS: calls,
        GITHUB_REPOSITORY: 'Eidolf/er-ha-dashboard-idm-card',
        GITHUB_REF_TYPE: 'branch',
        GITHUB_REF_NAME: 'main',
        MOCK_RELEASE: 'missing',
        ...overrides,
      },
    });
    return { status: result.status, stdout: result.stdout, stderr: result.stderr, calls: readFileSync(calls, 'utf8') };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('creates the first stable release with the matching tag, commit and assets', () => {
  const result = runRelease();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.calls, /release create v1\.0\.0 .*dist\/idm-heatpump-card\.js .*dist\/idm-heatpump-card\.js\.map/);
  assert.match(result.calls, /--target commit123/);
});

test('does not republish existing releases or publish prerelease versions', () => {
  const existing = runRelease({ MOCK_RELEASE: 'existing' });
  assert.equal(existing.status, 0);
  assert.doesNotMatch(existing.calls, /release create/);
  const prerelease = runRelease({}, '1.0.0-pre7');
  assert.equal(prerelease.status, 0);
  assert.equal(prerelease.calls, '');
});

test('fails safely on API errors, draft releases and conflicting tags', () => {
  for (const overrides of [{ MOCK_RELEASE: 'denied' }, { MOCK_RELEASE: 'draft' }, { MOCK_TAG_COMMIT: 'different' }]) {
    const result = runRelease(overrides);
    assert.notEqual(result.status, 0);
    assert.doesNotMatch(result.calls, /release create/);
  }
});

test('only accepts matching stable tags whose commits are on main', () => {
  const tag = { GITHUB_REF_TYPE: 'tag', GITHUB_REF_NAME: 'v1.0.0', MOCK_TAG_COMMIT: 'commit123' };
  assert.equal(runRelease(tag).status, 0);
  assert.notEqual(runRelease({ ...tag, GITHUB_REF_NAME: 'v1.0.1' }).status, 0);
  assert.notEqual(runRelease({ ...tag, MOCK_ANCESTOR: '1' }).status, 0);
  assert.notEqual(runRelease({ GITHUB_REF_NAME: 'feature' }).status, 0);
});
