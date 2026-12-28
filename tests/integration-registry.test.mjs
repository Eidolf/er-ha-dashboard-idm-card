import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/integration-registry.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { IntegrationRegistry } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

test('filters disabled and other entries, refreshes on registry changes, and unsubscribes', async () => {
  let event;
  let ready;
  let removed = 0;
  let unsubscribed = 0;
  let entries = [
    { entity_id: 'sensor.home', config_entry_id: 'home', disabled_by: null },
    { entity_id: 'sensor.disabled', config_entry_id: 'home', disabled_by: 'user' },
    { entity_id: 'sensor.other', config_entry_id: 'other', disabled_by: null },
  ];
  const hass = {
    connection: { addEventListener: (type, callback) => {
      assert.equal(type, 'ready');
      ready = callback;
    }, removeEventListener: (type, callback) => {
      assert.equal(type, 'ready');
      assert.equal(callback, ready);
      removed++;
    }, subscribeEvents: async (callback, type) => {
      assert.equal(type, 'entity_registry_updated');
      event = callback;
      return () => unsubscribed++;
    } },
    callWS: async (message) => {
      assert.equal(message.type, 'config/entity_registry/list');
      return entries;
    },
  };
  const registry = new IntegrationRegistry(() => {});
  registry.update(hass, 'home');
  await tick();
  assert.deepEqual(registry.entities.map((entry) => entry.entity_id), ['sensor.home']);
  entries = [{ entity_id: 'sensor.renamed', config_entry_id: 'home', disabled_by: null }];
  event();
  await tick();
  assert.deepEqual(registry.entities.map((entry) => entry.entity_id), ['sensor.renamed']);
  entries = [{ entity_id: 'sensor.after_reconnect', config_entry_id: 'home', disabled_by: null }];
  ready();
  await tick();
  assert.deepEqual(registry.entities.map((entry) => entry.entity_id), ['sensor.after_reconnect']);
  registry.disconnect();
  assert.equal(unsubscribed, 1);
  assert.equal(removed, 1);
});

test('ignores stale requests after switching integration and surfaces lookup failures', async () => {
  let resolveFirst;
  const hass = {
    connection: { addEventListener: () => {}, removeEventListener: () => {}, subscribeEvents: async () => () => {} },
    callWS: () => new Promise((resolve) => { resolveFirst = resolve; }),
  };
  const registry = new IntegrationRegistry(() => {});
  registry.update(hass, 'first');
  await tick();
  const first = resolveFirst;
  registry.update(hass, 'second');
  await tick();
  first([{ entity_id: 'sensor.first', config_entry_id: 'first', disabled_by: null }]);
  await tick();
  assert.equal(registry.entities, undefined);
  resolveFirst([{ entity_id: 'sensor.second', config_entry_id: 'second', disabled_by: null }]);
  await tick();
  assert.equal(registry.entities[0].entity_id, 'sensor.second');
  registry.disconnect();

  const originalError = console.error;
  console.error = () => {};
  try {
    registry.update({ connection: hass.connection, callWS: async () => { throw new Error('denied'); } }, 'first');
    await tick();
    assert.match(registry.error, /nicht geladen/);
    assert.equal(registry.entities, undefined);
  } finally {
    registry.disconnect();
    console.error = originalError;
  }
});

test('a reconnect does not clear a subscription error until retry succeeds', async () => {
  let ready;
  let failSubscription = true;
  let loads = 0;
  const hass = {
    connection: {
      addEventListener: (_type, callback) => { ready = callback; },
      removeEventListener: () => {},
      subscribeEvents: async () => {
        if (failSubscription) throw new Error('subscription denied');
        return () => {};
      },
    },
    callWS: async () => {
      loads++;
      return [{ entity_id: 'sensor.home', config_entry_id: 'home', disabled_by: null }];
    },
  };
  const registry = new IntegrationRegistry(() => {});
  const originalError = console.error;
  console.error = () => {};
  try {
    registry.update(hass, 'home');
    await tick();
    assert.match(registry.error, /nicht abonniert/);
    ready();
    await tick();
    assert.match(registry.error, /nicht abonniert/);
    assert.equal(loads, 0);
    failSubscription = false;
    registry.retry();
    await tick();
    assert.equal(registry.error, '');
    assert.equal(registry.entities[0].entity_id, 'sensor.home');
  } finally {
    registry.disconnect();
    console.error = originalError;
  }
});
