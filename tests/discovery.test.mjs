import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/discovery.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { discoverSystemData, findEntity, getTemperatureColor } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);

const state = (value, attributes = {}) => ({ state: value, attributes });
const config = { type: 'custom:idm-heatpump-card' };

test('prefix limits discovery and explicit missing mappings do not select another entity', () => {
  const hass = { states: {
    'sensor.other_warmepumpe_vorlauf': state('99'),
    'sensor.home_warmepumpe_vorlauf': state('35'),
    'sensor.home_jahresarbeitszahl_cop_momentan': state('4.2'),
    'climate.home_zonenmodul_bad': state('heat', { friendly_name: 'Bad', current_temperature: 22 }),
    'climate.other_zonenmodul_bad': state('heat', { friendly_name: 'Bad', current_temperature: 18 }),
  } };
  const data = discoverSystemData(hass, { ...config, entity_prefix: 'home_' });
  assert.equal(data.flowTemp, 35);
  assert.equal(data.copCurrent, 4.2);
  assert.deepEqual(data.rooms.map((room) => room.entity_id), ['climate.home_zonenmodul_bad']);
  assert.equal(findEntity(hass, 'sensor.missing', [/vorlauf/]), undefined);
});

test('respects room order and custom names and does not infer heating when a room is off', () => {
  const hass = { states: {
    'sensor.idm_heizanforderung': state('on'),
    'climate.first': state('off', { friendly_name: 'Same', current_temperature: 18, temperature: 22 }),
    'climate.second': state('heat', { friendly_name: 'Same', current_temperature: 19, temperature: 22, hvac_action: 'idle' }),
  } };
  const data = discoverSystemData(hass, { ...config, room_entities: ['climate.second', 'climate.first'], room_names: { 'climate.second': 'Zonenmodul Gäste' } });
  assert.deepEqual(data.rooms.map((room) => room.name), ['Zonenmodul Gäste', 'Same']);
  assert.deepEqual(data.rooms.map((room) => room.action), ['idle', 'off']);
  assert.deepEqual(discoverSystemData(hass, { ...config, room_entities: [] }).rooms, []);
});

test('room display names do not affect humidity sensor discovery', () => {
  const hass = { states: {
    'climate.zonenmodul_bad': state('heat', { friendly_name: 'Zonenmodul Bad' }),
    'sensor.office_humidity': state('30'),
    'sensor.bad_humidity': state('55'),
  } };
  const original = discoverSystemData(hass, config).rooms[0];
  const renamed = discoverSystemData(hass, {
    ...config,
    room_names: { 'climate.zonenmodul_bad': 'Office' },
  }).rooms[0];
  assert.equal(original.humidity, 55);
  assert.equal(renamed.name, 'Office');
  assert.equal(renamed.humidity, 55);
});

test('ignores unrelated fans unless explicitly selected or scoped by a prefix', () => {
  const hass = { states: {
    'fan.office_fan': state('on'),
    'binary_sensor.idm_verdichter_1': state('off'),
    'sensor.home_ventilator': state('50'),
  } };
  const automatic = discoverSystemData(hass, config);
  assert.equal(automatic.entityIds.fan, undefined);
  assert.equal(automatic.fanActive, false);
  assert.equal(automatic.fanInferred, true);

  const manual = discoverSystemData(hass, { ...config, entities: { fan: 'fan.office_fan' } });
  assert.equal(manual.entityIds.fan, 'fan.office_fan');
  assert.equal(manual.fanActive, true);
  assert.equal(manual.fanInferred, false);

  const scoped = discoverSystemData(hass, { ...config, entity_prefix: 'home_' });
  assert.equal(scoped.entityIds.fan, 'sensor.home_ventilator');
  assert.equal(scoped.fanActive, true);
});

test('marks electrical power as calculated only when the fallback supplies a value', () => {
  const states = {
    'sensor.idm_elektrische_momentanleistung': state('unavailable'),
    'sensor.idm_thermische_momentanleistung': state('8'),
    'sensor.idm_cop_momentan': state('4'),
  };
  const fallback = discoverSystemData({ states }, config);
  assert.equal(fallback.electricalPower, 2);
  assert.equal(fallback.electricalPowerCalculated, true);
  const direct = discoverSystemData({ states: { ...states, 'sensor.idm_elektrische_momentanleistung': state('0') } }, config);
  assert.equal(direct.electricalPower, 0);
  assert.equal(direct.electricalPowerCalculated, false);
  const missing = discoverSystemData({ states: { ...states, 'sensor.idm_cop_momentan': state('0') } }, config);
  assert.equal(missing.electricalPower, undefined);
  assert.equal(missing.electricalPowerCalculated, false);
});

test('converts watts, uses water heater target attribute, and honors explicit compressor and fan states', () => {
  const hass = { states: {
    'sensor.idm_thermische_momentanleistung': state('7800', { unit_of_measurement: 'W' }),
    'sensor.idm_elektrische_momentanleistung': state('1500', { unit_of_measurement: 'W' }),
    'sensor.idm_pv_uberschuss': state('4200', { unit_of_measurement: 'W' }),
    'sensor.zusatzwarmeerzeuger_e_heizstab_leistung': state('2.5', { unit_of_measurement: 'kW' }),
    'binary_sensor.idm_verdichter_1': state('off'),
    'sensor.idm_ventilator': state('50'),
    'water_heater.warmwasser': state('heat', { temperature: 53 }),
  } };
  const data = discoverSystemData(hass, config);
  assert.equal(data.thermalPower, 7.8);
  assert.equal(data.electricalPower, 1.5);
  assert.equal(data.pvSurplus, 4.2);
  assert.equal(data.electricHeaterPower, 2500);
  assert.equal(data.dhwTargetTemp, 53);
  assert.equal(data.compressorActive, false);
  assert.equal(data.fanActive, true);
  assert.equal(data.fanInferred, false);
});

test('uses the documented cold temperature threshold', () => {
  assert.equal(getTemperatureColor(15), 'rgb(0, 200, 255)');
});

test('does not present total energy or operating hours as today and percentages', () => {
  const hass = { states: {
    'sensor.idm_warmemenge_gesamt': state('5000'),
    'sensor.idm_betriebsstunden_heizen': state('10000'),
    'binary_sensor.idm_verdichter_1': state('on'),
  } };
  const data = discoverSystemData(hass, config);
  assert.equal(data.heatProducedToday, undefined);
  assert.equal(data.heatingPercentage, undefined);
  assert.equal(data.fanActive, true);
  assert.equal(data.fanInferred, true);
});

test('discovers selected integration rooms and heater without mixing another installation', () => {
  const states = {
    'sensor.idm_warmepumpe_vorlauf_other': state('99'),
    'sensor.idm_heatpump_warmepumpe_vorlauf': state('35'),
    'sensor.idm_heatpump_warmwasser_warmwasser_oben': state('50'),
    'sensor.idm_heatpump_heizkreis_a_vorlauftemperatur_hk_a': state('32'),
    'climate.idm_heatpump_zonenmodul_2_raum_1_zone_2_raum_1': state('heat', { friendly_name: 'Zone 2 Raum 1', current_temperature: 21, temperature: 22 }),
    'climate.idm_heatpump_zonenmodul_2_raum_2_zone_2_raum_2': state('heat', { friendly_name: 'Zone 2 Raum 2', current_temperature: 20, temperature: 21 }),
    'sensor.zonenmodul_2_zonenmodul_2_raum_1_zone_2_raum_1_raumfeuchte': state('45'),
    'sensor.zonenmodul_2_zonenmodul_2_raum_2_zone_2_raum_2_raumfeuchte': state('55'),
    'sensor.idm_heatpump_zusatzwarmeerzeuger_e_heizstab_leistung': state('2.5', { unit_of_measurement: 'kW' }),
    'select.idm_heatpump_zonenmodul_2_raum_1_zone_2_raum_1_raumbetriebsart': state('auto'),
    'climate.other_zonenmodul_raum': state('heat'),
  };
  const registry = Object.keys(states).map((entity_id) => ({
    entity_id,
    config_entry_id: entity_id.includes('other') ? 'other' : 'home',
    device_id: entity_id.includes('raum_1') ? 'room1' : entity_id.includes('raum_2') ? 'room2' : 'main',
    disabled_by: null,
  })).filter((entry) => entry.config_entry_id === 'home');
  const data = discoverSystemData({ states }, { ...config, integration_entry: 'home' }, registry);
  assert.equal(data.flowTemp, 35);
  assert.equal(data.dhwTempTop, 50);
  assert.equal(data.hkA.flowTemp, 32);
  assert.equal(data.electricHeaterPower, 2500);
  assert.equal(data.entityIds.operatingMode, undefined);
  assert.deepEqual(data.rooms.map((room) => [room.name, room.humidity]), [['Zone 2 Raum 1', 45], ['Zone 2 Raum 2', 55]]);
  assert.equal(discoverSystemData({ states }, { ...config, integration_entry: 'home' }).flowTemp, undefined);
  assert.equal(discoverSystemData({ states }, { ...config, integration_entry: 'home', entities: { flow_temp: 'sensor.idm_warmepumpe_vorlauf_other' } }, registry).flowTemp, 99);
});

test('uses registry metadata for renamed entities and associates humidity by device', () => {
  const states = {
    'climate.living': state('heat', { friendly_name: 'Living', current_temperature: 20 }),
    'sensor.moisture': state('51'),
    'sensor.other_humidity': state('80'),
    'sensor.renamed': state('1.2', { unit_of_measurement: 'kW' }),
  };
  const registry = [
    { entity_id: 'climate.living', config_entry_id: 'home', device_id: 'room', disabled_by: null, unique_id: 'entry_climate_zm2_room1' },
    { entity_id: 'sensor.moisture', config_entry_id: 'home', device_id: 'room', disabled_by: null, original_name: 'Raumfeuchte' },
    { entity_id: 'sensor.renamed', config_entry_id: 'home', device_id: 'heater', disabled_by: null, original_name: 'E-Heizstab Leistung' },
  ];
  const data = discoverSystemData({ states }, { ...config, integration_entry: 'home' }, registry);
  assert.equal(data.rooms[0].humidity, 51);
  assert.equal(data.electricHeaterPower, 1200);
});

test('same-device humidity lookup respects the configured prefix', () => {
  const states = {
    'climate.plant_a_zonenmodul_bad': state('heat', { friendly_name: 'Bad' }),
    'sensor.other_humidity': state('80'),
  };
  const registry = Object.keys(states).map((entity_id) => ({
    entity_id, config_entry_id: 'home', device_id: 'room', disabled_by: null,
  }));
  const data = discoverSystemData({ states }, { ...config, integration_entry: 'home', entity_prefix: 'plant_a_' }, registry);
  assert.equal(data.rooms[0].humidity, undefined);
  states['sensor.plant_a_bad_feuchte'] = state('45');
  registry.push({ entity_id: 'sensor.plant_a_bad_feuchte', config_entry_id: 'home', device_id: 'room', disabled_by: null });
  assert.equal(discoverSystemData({ states }, { ...config, integration_entry: 'home', entity_prefix: 'plant_a_' }, registry).rooms[0].humidity, 45);
});
