import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function load(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText.replace(/^import .*;\s*$/gm, '');
  const helpers = `
    const html = (strings, ...values) => ({ strings, values });
    const svg = html;
    const localize = (key) => key;
    const compactKeys = ['flow', 'return', 'cop', 'thermal', 'dhw', 'outdoor'];
    const expertKeys = ['circuit', 'pumps', 'dhw', 'system'];
    const orderedKeys = (keys, order) => [...new Set([...(order || []).filter(key => keys.includes(key)), ...keys])];
    const formatNumber = value => Number.isFinite(value)
      ? value.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 2 })
      : String(value);
  `;
  // energy-bar defines the same ordering helpers itself.
  const prefix = path.includes('energy-bar')
    ? `const html = (strings, ...values) => ({ strings, values }); const localize = key => key; ${(
      await load('../src/format-number.ts')
    ).formatNumber.toString()};`
    : path.includes('format-number')
    ? ''
    : helpers;
  return import(`data:text/javascript;base64,${Buffer.from(prefix + compiled).toString('base64')}`);
}

function text(value) {
  if (Array.isArray(value)) return value.map(text).join('');
  if (value?.strings) return value.strings.map((part, index) => part + text(value.values[index])).join('');
  return typeof value === 'string' || typeof value === 'number' ? String(value) : '';
}

function assertBalancedDivs(value) {
  if (Array.isArray(value)) return value.forEach(assertBalancedDivs);
  if (!value?.strings) return;
  let depth = 0;
  for (const tag of value.strings.join('').matchAll(/<\/?div\b[^>]*>/g)) {
    depth += tag[0].startsWith('</') ? -1 : 1;
    assert.ok(depth >= 0, 'a template must not close a div from another template');
  }
  assert.equal(depth, 0, 'each template must close its own divs');
  value.values.forEach(assertBalancedDivs);
}

const { discoverSystemData } = await load('../src/discovery.ts');
const { renderEnergyBar } = await load('../src/components/energy-bar.ts');
const { renderCompactView } = await load('../src/components/compact-view.ts');
const { renderExpertView } = await load('../src/components/expert-view.ts');
const { renderScadaHydraulics } = await load('../src/components/scada-hydraulics.ts');
const { renderRoomsGrid } = await load('../src/components/rooms-grid.ts');
const { formatNumber } = await load('../src/format-number.ts');

const state = (value, attributes = {}) => ({ state: value, attributes });
const baseConfig = { type: 'custom:idm-heatpump-card' };
const click = () => {};

test('energy tiles support custom entities, visibility, ordering, names and unavailable states', () => {
  const hass = { states: {
    'sensor.idm_cop_momentan': state('4'),
    'sensor.idm_heizen_prozent': state('60'),
    'sensor.cycles': state('123', { friendly_name: 'Cycles', unit_of_measurement: 'cycles' }),
    'sensor.hours': state('unavailable', { friendly_name: 'Hours', unit_of_measurement: 'h' }),
    'sensor.energy': state('12.3456789012', { friendly_name: 'Energy', unit_of_measurement: 'kWh' }),
    'sensor.large_energy': state('9007199254740993', { friendly_name: 'Large Energy', unit_of_measurement: 'Wh' }),
  } };
  const config = {
    ...baseConfig,
    hidden_metrics: ['cop', 'heating'],
    energy_entities: [{ entity: 'sensor.cycles', name: 'Takte' }, { entity: 'sensor.hours' }, { entity: 'sensor.energy' }, { entity: 'sensor.large_energy' }, { entity: 'sensor.missing' }],
    metric_order: ['entity:sensor.hours', 'entity:sensor.cycles', 'entity:sensor.energy', 'entity:sensor.large_energy'],
  };
  const result = text(renderEnergyBar(discoverSystemData(hass, config), config, hass, click));
  assert.doesNotMatch(result, /common\.cop|metrics\.heating_hours/);
  assert.match(result, /Takte/);
  assert.match(result, /123 cycles/);
  assert.match(result, /12\.35 kWh/);
  assert.match(result, /9007199254740993 Wh/);
  assert.match(result, /Hours/);
  assert.match(result, /sensor\.missing/);
  assert.match(result, /--/);
  assert.ok(result.indexOf('Hours') < result.indexOf('Takte'));
});

test('numeric display values are rounded to no more than two decimal places', () => {
  assert.equal(formatNumber(12.3456789012), '12.35');
  assert.equal(formatNumber('12.3456789012'), '12.35');
  assert.equal(formatNumber('9007199254740993'), '9007199254740993');
  assert.equal(formatNumber('9.999e2'), '999.9');
  assert.equal(formatNumber(12), '12');
  assert.equal(formatNumber(Number.NaN), 'NaN');
});

test('room tiles distinguish heating, ready and off across both status styles', () => {
  const rooms = [
    { entity_id: 'climate.heat', name: 'Heat', action: 'heating' },
    { entity_id: 'climate.ready', name: 'Ready', action: 'idle' },
    { entity_id: 'climate.off', name: 'Off', action: 'off' },
  ];
  const original = text(renderRoomsGrid(rooms, { states: {} }));
  assert.match(original, /room-tile heating/);
  assert.match(original, /room-tile idle/);
  assert.match(original, /room-tile off/);
  assert.doesNotMatch(original, /status-advanced/);

  const advanced = text(renderRoomsGrid(rooms, { states: {} }, undefined, true));
  assert.match(advanced, /room-tile status-advanced heating/);
  assert.match(advanced, /room-tile status-advanced idle/);
  assert.match(advanced, /room-tile status-advanced off/);
});

test('compact and diagnostics cards can be hidden and missing COP is omitted throughout', () => {
  const hass = { states: { 'sensor.idm_warmepumpe_vorlauf': state('35') } };
  const config = { ...baseConfig, hidden_compact: ['flow'], hidden_expert: ['pumps'] };
  const data = discoverSystemData(hass, config);
  assert.doesNotMatch(text(renderCompactView(data, config, click)), /Vorlauftemperatur|Momentan-COP/);
  const expert = text(renderExpertView(data, config, click));
  assert.doesNotMatch(expert, /Pumpen & Hydraulik|E-Heizstab Leistung|Momentan-COP/);
  assert.match(text(renderExpertView(data, baseConfig, click)), /E-Heizstab Leistung/);
  assert.doesNotMatch(text(renderScadaHydraulics(data, config, click)), />COP</);
});

test('compact pills and expert cards are complete nested templates', () => {
  const hass = { states: { 'sensor.idm_cop_momentan': state('4'), 'sensor.idm_ladepumpe_m73': state('on') } };
  const data = discoverSystemData(hass, baseConfig);
  assertBalancedDivs(renderCompactView(data, baseConfig, click));
  assertBalancedDivs(renderExpertView(data, baseConfig, click));
  for (const key of ['circuit', 'pumps', 'dhw', 'system']) {
    assertBalancedDivs(renderExpertView(data, { ...baseConfig, hidden_expert: [key] }, click));
  }
});

test('schematic modules and connections follow available entities and explicit overrides', () => {
  const hass = { states: {
    'sensor.idm_warmepumpe_vorlauf': state('35'),
    'sensor.warmwasser_warmwasser_oben': state('50'),
    'sensor.idm_ladepumpe_m73': state('on'),
  } };
  const data = discoverSystemData(hass, baseConfig);
  const full = text(renderScadaHydraulics(data, baseConfig, click));
  assert.match(full, /id="dhw-tank"/);
  assert.match(full, /id="heating-circuit-a"/);
  assert.match(full, /id="pump-m73"[\s\S]*translate\(390, 100\)/);
  const noPump = text(renderScadaHydraulics(data, { ...baseConfig, show_pump_m73: false }, click));
  assert.doesNotMatch(noPump, /id="pump-m73"/);
  assert.match(noPump, /M 390 110 L 390 90/);
  const hidden = text(renderScadaHydraulics(data, { ...baseConfig, show_dhw: false, show_heating_circuit: false }, click));
  assert.doesNotMatch(hidden, /id="dhw-tank"|id="heating-circuit-a"|M 390 110 L 390 90|M 520 160 L 680 160/);
  const empty = discoverSystemData({ states: {} }, baseConfig);
  assert.doesNotMatch(text(renderScadaHydraulics(empty, baseConfig, click)), /id="dhw-tank"|id="heating-circuit-a"/);
  assert.match(text(renderScadaHydraulics(empty, { ...baseConfig, show_dhw: true }, click)), /id="dhw-tank"/);
});

test('hydraulic styles retain live values, actions, module settings and animation behavior', () => {
  const hass = { states: {
    'sensor.idm_warmepumpe_vorlauf': state('35'),
    'sensor.warmwasser_warmwasser_oben': state('50'),
    'sensor.idm_ladepumpe_m73': state('on'),
    'binary_sensor.idm_verdichter_1': state('on'),
  } };
  const data = discoverSystemData(hass, baseConfig);
  const calls = [];
  const render = (config) => renderScadaHydraulics(data, config, (id) => calls.push(id), (id) => calls.push(id));
  const collectActions = (value) => {
    if (typeof value === 'function') value();
    else if (Array.isArray(value)) value.forEach(collectActions);
    else if (value?.values) value.values.forEach(collectActions);
  };
  const original = render(baseConfig);
  assert.match(text(original), /data-hydraulic-style="classic"/);
  assert.equal(text(original), text(render({ ...baseConfig, hydraulic_style: 'classic' })));
  collectActions(original);
  const originalCalls = calls.splice(0);

  for (const style of ['realistic', 'technical', 'glass']) {
    const result = render({ ...baseConfig, hydraulic_style: style });
    const output = text(result);
    assert.match(output, new RegExp(`data-hydraulic-style="${style}"`));
    assert.match(output, /35\.0°C/);
    assert.match(output, /50\.0°C/);
    assert.match(output, /id="pump-m73"/);
    collectActions(result);
    assert.deepEqual(calls.splice(0), originalCalls);

    const hidden = text(render({
      ...baseConfig, hydraulic_style: style, show_dhw: false,
      show_heating_circuit: false, show_animation: false,
    }));
    assert.doesNotMatch(hidden, /id="dhw-tank"|id="heating-circuit-a"|flow-particles|rotating-compressor/);
  }
});
