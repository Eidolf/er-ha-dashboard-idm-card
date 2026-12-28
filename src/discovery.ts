import { HomeAssistant } from 'custom-card-helpers';
import { DiscoveredSystemData, IdmCardConfig, RoomZoneState } from './types';
import type { IntegrationEntity } from './integration-registry';

/**
 * Interpolates color based on temperature:
 * Cold: <= 15°C -> #00C8FF
 * Cool: 25°C    -> #4DA8FF
 * Warm: 40°C    -> #FFA500
 * Hot:  >= 55°C -> #FF4D4D
 */
export function getTemperatureColor(temp?: number): string {
  if (temp === undefined || isNaN(temp)) {
    return 'rgba(150, 165, 185, 0.4)';
  }

  const stops = [
    { temp: 15, r: 0, g: 200, b: 255 },    // #00C8FF Cold Cyan
    { temp: 25, r: 77, g: 168, b: 255 },   // #4DA8FF Cool Blue
    { temp: 40, r: 255, g: 165, b: 0 },    // #FFA500 Warm Orange
    { temp: 55, r: 255, g: 77, b: 77 },    // #FF4D4D Hot Red
  ];

  if (temp <= stops[0].temp) return `rgb(${stops[0].r}, ${stops[0].g}, ${stops[0].b})`;
  if (temp >= stops[stops.length - 1].temp) {
    const last = stops[stops.length - 1];
    return `rgb(${last.r}, ${last.g}, ${last.b})`;
  }

  for (let i = 0; i < stops.length - 1; i++) {
    const s1 = stops[i];
    const s2 = stops[i + 1];
    if (temp >= s1.temp && temp <= s2.temp) {
      const factor = (temp - s1.temp) / (s2.temp - s1.temp);
      const r = Math.round(s1.r + factor * (s2.r - s1.r));
      const g = Math.round(s1.g + factor * (s2.g - s1.g));
      const b = Math.round(s1.b + factor * (s2.b - s1.b));
      return `rgb(${r}, ${g}, ${b})`;
    }
  }

  return '#4DA8FF';
}

/**
 * Safe entity state reader
 */
export function getEntityState(hass: HomeAssistant, entityId?: string): string | undefined {
  if (!entityId || !hass?.states[entityId]) return undefined;
  return hass.states[entityId].state;
}

export function getEntityNumeric(hass: HomeAssistant, entityId?: string): number | undefined {
  const val = getEntityState(hass, entityId);
  if (val === undefined || val === 'unavailable' || val === 'unknown') return undefined;
  const num = parseFloat(val);
  return isNaN(num) ? undefined : num;
}

export function isEntityOn(hass: HomeAssistant, entityId?: string): boolean {
  const val = getEntityState(hass, entityId)?.toLowerCase();
  return val === 'on' || val === 'true' || val === 'active' || val === '1' || val === 'heating' || val === 'cooling';
}

/**
 * Finds the best matching entity ID from available HA entities using priority patterns
 */
export function findEntity(
  hass: HomeAssistant,
  manualEntity: string | undefined,
  patterns: (string | RegExp)[],
  prefix?: string,
  registry?: IntegrationEntity[]
): string | undefined {
  if (manualEntity) return hass?.states[manualEntity] ? manualEntity : undefined;

  const entityIds = (registry ? registry.map((entry) => entry.entity_id) : Object.keys(hass?.states || {})).filter((id) =>
    hass.states[id] && (!prefix || id.split('.')[1]?.startsWith(prefix))
  );
  const entries = new Map(registry?.map((entry) => [entry.entity_id, entry]));
  const canonicalId = (id: string): string => {
    if (!prefix) return id;
    const dot = id.indexOf('.');
    return `${id.slice(0, dot + 1)}${id.slice(dot + 1 + prefix.length).replace(/^_+/, '')}`;
  };

  const aliases = (id: string): string[] => {
    const entry = entries.get(id);
    const domain = id.split('.')[0];
    const integrationName = registry && id.split('.')[1]?.replace(/^idm_heatpump_/, '');
    return [id, canonicalId(id), ...(integrationName ? [`${domain}.${integrationName}`] : []), ...[entry?.original_name, entry?.translation_key, entry?.unique_id]
      .filter((name): name is string => !!name)
      .map((name) => `${domain}.${name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_')}`)];
  };
  for (const pattern of patterns) {
    if (typeof pattern === 'string') {
      const direct = entityIds.find((id) => aliases(id).some((alias) => alias === pattern))
        || entityIds.find((id) => aliases(id).some((alias) => alias.includes(pattern)));
      if (direct) return direct;
    } else {
      const match = entityIds.find((id) => aliases(id).some((alias) => pattern.test(alias)));
      if (match) return match;
    }
  }

  return undefined;
}

const findMatchingEntity = findEntity;

/**
 * Discovers and parses all IDM system states and topology
 */
export function discoverSystemData(hass: HomeAssistant, config: IdmCardConfig, integrationEntities?: IntegrationEntity[]): DiscoveredSystemData {
  const manual = config.entities || {};
  const prefix = config.entity_prefix?.trim().replace(/^[^.]*\./, '');
  const registry = config.integration_entry ? (integrationEntities || []) : undefined;
  const findEntity = (ha: HomeAssistant, entity: string | undefined, patterns: (string | RegExp)[]) =>
    findMatchingEntity(ha, entity, patterns, prefix, registry);

  // Core Heat Pump Entities
  const flowTempId = findEntity(hass, manual.flow_temp, [
    /sensor\.(idm_)?warmepumpe.*vorlauf/i,
    /sensor\.idm_.*flow_temp/i,
    'sensor.idm_warmepumpe_xero_warmepumpe_vorlauf',
  ]);

  const returnTempId = findEntity(hass, manual.return_temp, [
    /sensor\.(idm_)?warmepumpe.*rucklauf/i,
    /sensor\.idm_.*return_temp/i,
    'sensor.idm_warmepumpe_xero_warmepumpe_rucklauf',
  ]);

  const thermalPowerId = findEntity(hass, manual.thermal_power, [
    /sensor\.(idm_)?.*thermische_momentanleistung/i,
    /sensor\.(idm_)?.*thermal_power/i,
    'sensor.idm_warmepumpe_xero_thermische_momentanleistung',
  ]);

  const copCurrentId = findEntity(hass, manual.cop_current, [
    'sensor.idm_warmepumpe_xero_jahresarbeitszahl_cop_momentan',
    /sensor\.(idm_)?.*cop_(momentan|current)/i,
    /sensor\.(idm_)?.*cop/i,
  ]);

  const compressorId = findEntity(hass, manual.compressor, [
    /binary_sensor\.(idm_)?.*verdichter(_1)?/i,
    /sensor\.(idm_)?.*verdichter(_1)?/i,
    /binary_sensor\.(idm_)?.*compressor/i,
    'binary_sensor.idm_warmepumpe_xero_verdichter_1',
  ]);

  const fanPatterns = [
    /^(fan|binary_sensor|sensor|switch)\.(idm_|warmepumpe_|heatpump_|heat_pump_).*(ventilator|luefter|luftungsventilator|fan)(_|$)/i,
  ];
  if (prefix || registry) {
    fanPatterns.push(/^(fan|binary_sensor|sensor|switch)\..*(ventilator|luefter|luftungsventilator|fan)(_|$)/i);
  }
  const fanId = findEntity(hass, manual.fan, fanPatterns);

  const outdoorTempId = findEntity(hass, manual.outdoor_temp, [
    /sensor\.(idm_)?.*aussentemperatur/i,
    /sensor\.(idm_)?.*outdoor_temp/i,
    'sensor.idm_warmepumpe_xero_aussentemperatur',
  ]);

  const heatRequestId = findEntity(hass, manual.heat_request, [
    /binary_sensor\.(idm_)?.*heizanforderung/i,
    /sensor\.(idm_)?.*heizanforderung/i,
    'sensor.idm_warmepumpe_xero_heizanforderung',
  ]);

  const coolRequestId = findEntity(hass, manual.cool_request, [
    /binary_sensor\.(idm_)?.*kuhlanforderung/i,
    /sensor\.(idm_)?.*kuhlanforderung/i,
    'sensor.idm_warmepumpe_xero_kuhlanforderung',
  ]);

  const operatingModeId = findEntity(hass, manual.operating_mode, [
    'select.idm_warmepumpe_xero_systembetriebsart',
    /select\.(idm_)?.*systembetriebsart/i,
    /select\.(idm_)?.*betriebsart_wp/i,
    /sensor\.(idm_)?.*systembetriebsart/i,
    /sensor\.(idm_)?.*betriebsart_wp/i,
    'sensor.idm_warmepumpe_xero_betriebsart_wp',
    ...(!registry ? [/select\.(idm_)?.*(?<!raum)betriebsart/i, /sensor\.(idm_)?.*(?<!raum)betriebsart/i] : []),
  ]);

  // DHW (Warmwasser)
  const dhwTopId = findEntity(hass, manual.dhw_temp_top, [
    /sensor\.(warmwasser_)?warmwasser_oben/i,
    /sensor\.idm_.*dhw_temp_top/i,
    'sensor.warmwasser_warmwasser_oben',
  ]);

  const dhwBottomId = findEntity(hass, manual.dhw_temp_bottom, [
    /sensor\.(warmwasser_)?warmwasser_unten/i,
    /sensor\.idm_.*dhw_temp_bottom/i,
    'sensor.warmwasser_warmwasser_unten',
  ]);

  const dhwTargetId = findEntity(hass, manual.dhw_target_temp, [
    /sensor\.(warmwasser_)?warmwasser_sollwert/i,
    /water_heater\..*/i,
    'sensor.warmwasser_warmwasser_sollwert',
  ]);

  const dhwRequestId = findEntity(hass, manual.dhw_request, [
    /binary_sensor\.(warmwasser_)?warmwasseranforderung/i,
    /sensor\.(warmwasser_)?warmwasseranforderung/i,
    'binary_sensor.warmwasser_warmwasseranforderung',
  ]);

  const dhwBoostId = findEntity(hass, manual.dhw_boost, [
    'switch.idm_warmepumpe_xero_einmalige_ww_anforderung',
    /switch\.(idm_)?.*einmalige_ww_anforderung/i,
    /switch\.(idm_)?.*(einmalige_)?warmwasser(anforderung|ladung)/i,
    /switch\.(idm_)?.*dhw_boost/i,
    /switch\.(idm_)?.*dhw_one_time/i,
    /button\.(idm_)?.*einmalige_ww_anforderung/i,
  ]);

  const dhwModeId = findEntity(hass, manual.dhw_mode, [
    /sensor\.(warmwasser_)?betriebsart(_ww)?/i,
    /water_heater\.warmwasser.*/i,
  ]);

  // Heating Circuit A
  const hkAFlowId = findEntity(hass, manual.hk_a_flow_temp, [
    /sensor\.heizkreis_a_vorlauftemperatur(_hk_a)?/i,
    /sensor\.heizkreis_1_vorlauftemperatur/i,
    /sensor\.idm_.*hk_a_flow/i,
    'sensor.heizkreis_a_vorlauftemperatur_hk_a',
  ]);

  const hkATargetFlowId = findEntity(hass, manual.hk_a_target_flow, [
    /sensor\.heizkreis_a_sollvorlauf(temperatur)?(_hk_a)?/i,
    /sensor\.heizkreis_1_sollvorlauf/i,
    'sensor.heizkreis_a_sollvorlauftemperatur_hk_a',
  ]);

  const hkARoomTempId = findEntity(hass, manual.hk_a_room_temp, [
    /sensor\.heizkreis_a_raumtemperatur(_hk_a)?/i,
    /sensor\.heizkreis_1_raumtemperatur/i,
    'sensor.heizkreis_a_raumtemperatur_hk_a',
  ]);

  const hkAModeId = findEntity(hass, manual.hk_a_mode, [
    /sensor\.heizkreis_a_betriebsart/i,
    /climate\.heizkreis_a/i,
  ]);

  // Heating Circuit B (Optional)
  const hkBFlowId = findEntity(hass, manual.hk_b_flow_temp, [
    /sensor\.heizkreis_b_vorlauftemperatur(_hk_b)?/i,
    /sensor\.heizkreis_2_vorlauftemperatur/i,
  ]);

  // Pumps
  const pumpSourceM15Id = findEntity(hass, manual.pump_source_m15, [
    /sensor\.(idm_)?.*warmequellenpumpe(_m15)?/i,
    /binary_sensor\.(idm_)?.*warmequellenpumpe(_m15)?/i,
    'sensor.idm_warmepumpe_xero_warmequellenpumpe_m15',
  ]);

  const pumpChargeM73Id = findEntity(hass, manual.pump_charge_m73, [
    /sensor\.(idm_)?.*ladepumpe(_m73)?/i,
    /binary_sensor\.(idm_)?.*ladepumpe(_m73)?/i,
    'sensor.idm_warmepumpe_xero_ladepumpe_m73',
  ]);

  const pumpCirculationM64Id = findEntity(hass, manual.pump_circulation_m64, [
    /sensor\.(idm_)?.*zirkulationspumpe(_m64)?/i,
    /binary_sensor\.(idm_)?.*zirkulationspumpe(_m64)?/i,
    'sensor.idm_warmepumpe_xero_zirkulationspumpe_m64',
  ]);

  // Heaters & PV
  const electricalPowerId = findEntity(hass, manual.electrical_power, [
    /sensor\.(idm_)?.*elektrische_leistungsaufnahme(_warmepumpe)?/i,
    /sensor\.(idm_)?.*leistungsaufnahme(_warmepumpe)?/i,
    /sensor\.(idm_)?.*elektrische_leistung/i,
    /sensor\.(idm_)?.*elektrische_momentanleistung/i,
    /sensor\.(idm_)?.*aufnahmeleistung/i,
    /sensor\.(idm_)?.*electrical_power/i,
    /sensor\.(idm_)?.*power_input/i,
    'sensor.idm_warmepumpe_xero_elektrische_leistungsaufnahme_warmepumpe',
    'sensor.idm_warmepumpe_xero_elektrische_momentanleistung',
    'sensor.idm_warmepumpe_xero_aufnahmeleistung',
  ]);

  const pvProductionId = findEntity(hass, manual.pv_production, [
    'sensor.idm_warmepumpe_xero_pv_produktion',
    /sensor\.(idm_)?.*pv_produktion/i,
    /sensor\.(idm_)?.*pv_erzeugung/i,
    /sensor\.(idm_)?.*pv_leistung/i,
    /sensor\.pv_power/i,
    /sensor\.solar_power/i,
    'sensor.idm_warmepumpe_xero_pv_leistung',
    'sensor.pv_leistung',
  ]);

  const heaterPowerId = findEntity(hass, manual.electric_heater_power, [
    /sensor\..*e_heizstab_leistung(?:$|_(?!vorgabe))/i,
    /sensor\.(idm_)?.*electric_heater/i,
    'sensor.zusatzwarmeerzeuger_e_heizstab_leistung',
  ]);

  const pvSurplusId = findEntity(hass, manual.pv_surplus, [
    /sensor\.(idm_)?.*pv_uberschuss/i,
    /sensor\.pv_surplus/i,
    'sensor.idm_warmepumpe_xero_pv_uberschuss',
  ]);

  const batterySocId = findEntity(hass, manual.battery_soc, [
    /sensor\.(idm_)?.*batterie_soc/i,
    /sensor\.battery_soc/i,
    'sensor.idm_warmepumpe_xero_batterie_soc',
  ]);

  // Operational metrics
  const heatProducedTodayId = findEntity(hass, manual.heat_produced_today, [
    /sensor\.(idm_)?.*warmemenge.*heute/i,
    /sensor\.(idm_)?.*heat_energy.*today/i,
  ]);

  const heatingPctId = findEntity(hass, manual.heating_percentage, [
    /sensor\.(idm_)?.*heizen_prozent/i,
  ]);

  const coolingPctId = findEntity(hass, manual.cooling_percentage, [
    /sensor\.(idm_)?.*kuhlen_prozent/i,
  ]);

  const dhwPctId = findEntity(hass, manual.dhw_percentage, [
    /sensor\.(idm_)?.*warmwasser_prozent/i,
  ]);

  const defrostPctId = findEntity(hass, manual.defrost_percentage, [
    /sensor\.(idm_)?.*abtauen_prozent/i,
  ]);

  // Values extraction
  const flowTemp = getEntityNumeric(hass, flowTempId);
  const returnTemp = getEntityNumeric(hass, returnTempId);
  const outdoorTemp = getEntityNumeric(hass, outdoorTempId);
  const copCurrent = getEntityNumeric(hass, copCurrentId);
  const powerInKw = (id?: string): number | undefined => {
    const value = getEntityNumeric(hass, id);
    if (value === undefined || !id) return undefined;
    const unit = hass.states[id]?.attributes?.unit_of_measurement;
    return unit === 'W' ? value / 1000 : value;
  };
  const thermalPower = powerInKw(thermalPowerId);
  const directElectricalPower = powerInKw(electricalPowerId);
  const electricalPower = directElectricalPower !== undefined
    ? directElectricalPower
    : (thermalPower !== undefined && copCurrent !== undefined && copCurrent > 0)
    ? parseFloat((thermalPower / copCurrent).toFixed(2))
    : undefined;
  const electricalPowerCalculated = directElectricalPower === undefined && electricalPower !== undefined;
  const pvProduction = powerInKw(pvProductionId);

  const compressorState = getEntityState(hass, compressorId);
  const compressorActive = compressorState !== undefined && compressorState !== 'unknown' && compressorState !== 'unavailable'
    ? isEntityOn(hass, compressorId)
    : thermalPower !== undefined && thermalPower > 0.5;
  const fanState = getEntityState(hass, fanId);
  const fanInferred = fanState === undefined || fanState === 'unknown' || fanState === 'unavailable';
  const fanActive = fanInferred
    ? compressorActive
    : isEntityOn(hass, fanId) || (getEntityNumeric(hass, fanId) ?? 0) > 0;
  const heatRequest = isEntityOn(hass, heatRequestId);
  const coolRequest = isEntityOn(hass, coolRequestId);

  const dhwTempTop = getEntityNumeric(hass, dhwTopId);
  const dhwTempBottom = getEntityNumeric(hass, dhwBottomId);
  const dhwTargetTemp = dhwTargetId?.startsWith('water_heater.')
    ? hass.states[dhwTargetId]?.attributes?.temperature
    : getEntityNumeric(hass, dhwTargetId);
  const dhwRequest = isEntityOn(hass, dhwRequestId);
  const dhwBoost = isEntityOn(hass, dhwBoostId);

  // Pump states
  const pumpSourceVal = getEntityState(hass, pumpSourceM15Id);
  const pumpSourceActive = isEntityOn(hass, pumpSourceM15Id) || (parseFloat(pumpSourceVal || '0') > 0);

  const pumpChargeVal = getEntityState(hass, pumpChargeM73Id);
  const pumpChargeActive = isEntityOn(hass, pumpChargeM73Id) || (parseFloat(pumpChargeVal || '0') > 0);

  const pumpCircVal = getEntityState(hass, pumpCirculationM64Id);
  const pumpCircActive = isEntityOn(hass, pumpCirculationM64Id) || (parseFloat(pumpCircVal || '0') > 0);

  // Heaters & PV
  const heaterPower = getEntityNumeric(hass, heaterPowerId);
  const electricHeaterPower = heaterPower !== undefined && heaterPowerId && hass.states[heaterPowerId]?.attributes?.unit_of_measurement === 'kW'
    ? heaterPower * 1000 : heaterPower;
  const electricHeaterActive = electricHeaterPower !== undefined && electricHeaterPower > 0;
  const pvSurplus = powerInKw(pvSurplusId);
  const batterySoc = getEntityNumeric(hass, batterySocId);

  // Discover Rooms / Zone modules
  const rooms: RoomZoneState[] = [];
  const roomEntityCandidates = config.room_entities !== undefined
    ? config.room_entities
    : (registry ? registry.map((entry) => entry.entity_id) : Object.keys(hass?.states || {})).filter(
        (id) => {
          const [domain, objectId] = id.split('.');
          if (prefix && !objectId?.startsWith(prefix)) return false;
          const name = prefix ? objectId.slice(prefix.length).replace(/^_+/, '') : objectId;
          const entry = registry?.find((item) => item.entity_id === id);
          const identity = `${name} ${entry?.original_name || ''} ${entry?.translation_key || ''} ${entry?.unique_id || ''}`;
          return (domain === 'climate' && (/zonenmodul.*raum|zone[_ ]\d+[_ ]raum|idm_zone_|climate_zm\d+_room\d+/i.test(identity) || name.startsWith('zonenmodul_')))
            || (domain === 'sensor' && name.startsWith('zonenmodul_raum_'));
        }
      );

  for (const entityId of roomEntityCandidates) {
    const stateObj = hass?.states[entityId];
    if (!stateObj) continue;

    // Normalize room name
    const configuredName = config.room_names?.[entityId]?.trim();
    const defaultName = stateObj.attributes?.friendly_name || entityId.replace(/^(climate|sensor)\./, '').replace(/_/g, ' ');
    const lookupName = defaultName.replace(/Zonenmodul\s*/i, '').replace(/Klimagerät\s*/i, '').trim();
    const roomName = configuredName || lookupName;

    const currentTemp = stateObj.attributes?.current_temperature ?? getEntityNumeric(hass, entityId);
    const targetTemp = stateObj.attributes?.temperature;

    // Humidity resolution: from climate attribute, or matching humidity sensor
    let humidity = stateObj.attributes?.current_humidity;
    if (humidity === undefined) {
      const roomSlug = entityId.replace(/^(climate|sensor)\./, '');
      const lookupSlug = lookupName.toLowerCase().replace(/\s+/g, '_');
      const roomDevice = registry?.find((entry) => entry.entity_id === entityId)?.device_id;
      const sameDevice = roomDevice && registry?.filter((entry) =>
        entry.device_id === roomDevice && entry.entity_id.startsWith('sensor.') &&
        (!prefix || entry.entity_id.split('.')[1]?.startsWith(prefix)) &&
        /feucht|humidity/i.test(`${entry.entity_id} ${entry.original_name || ''} ${entry.translation_key || ''} ${entry.unique_id || ''}`) &&
        !!hass.states[entry.entity_id]
      );
      const candidates = registry ? registry.map((entry) => entry.entity_id) : Object.keys(hass?.states || {});
      const humiditySensorId = (sameDevice && sameDevice.length === 1 ? sameDevice[0].entity_id : undefined) || candidates.find(
        (id) => (id.includes(roomSlug) || (lookupSlug && id.includes(lookupSlug))) &&
                (!prefix || id.split('.')[1]?.startsWith(prefix)) &&
                (id.includes('feuchtigkeit') || id.includes('humidity') || id.includes('feuchte'))
      );
      if (humiditySensorId) {
        humidity = getEntityNumeric(hass, humiditySensorId);
      }
    }

    const hvacAction = stateObj.attributes?.hvac_action;

    let action: 'heating' | 'cooling' | 'idle' | 'off' = 'idle';
    let statusColor: 'orange' | 'blue' | 'grey' = 'grey';

    if (stateObj.state === 'off') {
      action = 'off';
    } else if (hvacAction === 'heating' || (!hvacAction && currentTemp !== undefined && targetTemp !== undefined && currentTemp < targetTemp && heatRequest)) {
      action = 'heating';
      statusColor = 'orange';
    } else if (hvacAction === 'cooling' || (!hvacAction && currentTemp !== undefined && targetTemp !== undefined && currentTemp > targetTemp && coolRequest)) {
      action = 'cooling';
      statusColor = 'blue';
    }

    rooms.push({
      entity_id: entityId,
      name: roomName,
      current_temp: currentTemp,
      target_temp: targetTemp,
      humidity: humidity,
      hvac_mode: stateObj.state,
      action: action,
      status_color: statusColor,
    });
  }

  // Determine detected integration
  let detectedIntegration: 'xerolux' | 'kodebach' | 'manual' | 'generic' = 'generic';
  const detectedIds = registry ? registry.map((entry) => entry.entity_id) : Object.keys(hass?.states || {});
  if (flowTempId?.includes('xero') || detectedIds.some((k) => k.includes('idm_warmepumpe_xero'))) {
    detectedIntegration = 'xerolux';
  } else if (detectedIds.some((k) => k.includes('idm_heatpump'))) {
    detectedIntegration = 'kodebach';
  } else if (config.entities && Object.keys(config.entities).length > 0) {
    detectedIntegration = 'manual';
  }

  return {
    outdoorTemp,
    flowTemp,
    returnTemp,
    flowTempColor: getTemperatureColor(flowTemp),
    returnTempColor: getTemperatureColor(returnTemp),
    copCurrent,
    thermalPower,
    electricalPower,
    electricalPowerCalculated,
    compressorActive,
    fanActive,
    fanInferred,
    heatRequest,
    coolRequest,
    operatingMode: getEntityState(hass, operatingModeId) || (heatRequest ? 'heating' : coolRequest ? 'cooling' : 'idle'),

    // DHW
    dhwTempTop,
    dhwTempBottom,
    dhwTargetTemp,
    dhwRequest,
    dhwBoost,
    dhwMode: getEntityState(hass, dhwModeId) || 'auto',
    dhwColorTop: getTemperatureColor(dhwTempTop),
    dhwColorBottom: getTemperatureColor(dhwTempBottom),

    // Heating Circuit A
    hkA: {
      name: 'HK A',
      flowTemp: getEntityNumeric(hass, hkAFlowId) ?? flowTemp,
      targetFlow: getEntityNumeric(hass, hkATargetFlowId),
      roomTemp: getEntityNumeric(hass, hkARoomTempId),
      mode: getEntityState(hass, hkAModeId) || 'auto',
      active: true,
      flowColor: getTemperatureColor(getEntityNumeric(hass, hkAFlowId) ?? flowTemp),
    },

    hkB: hkBFlowId ? {
      name: 'HK B',
      flowTemp: getEntityNumeric(hass, hkBFlowId),
      mode: 'auto',
      active: true,
      flowColor: getTemperatureColor(getEntityNumeric(hass, hkBFlowId)),
    } : undefined,

    // Pumps
    pumpSourceM15: { active: pumpSourceActive, value: pumpSourceVal },
    pumpChargeM73: { active: pumpChargeActive, value: pumpChargeVal },
    pumpCirculationM64: { active: pumpCircActive, value: pumpCircVal },

    // Supplementary
    electricHeaterPower,
    electricHeaterActive,
    pvSurplus,
    pvProduction,
    batterySoc,

    // Energy & Hours
    heatProducedToday: getEntityNumeric(hass, heatProducedTodayId),
    heatingPercentage: getEntityNumeric(hass, heatingPctId),
    coolingPercentage: getEntityNumeric(hass, coolingPctId),
    dhwPercentage: getEntityNumeric(hass, dhwPctId),
    defrostPercentage: getEntityNumeric(hass, defrostPctId),

    // Diagnostics
    inverterFrequency: getEntityNumeric(hass, findEntity(hass, manual.inverter_frequency, [/inverter_frequenz/i, /inverter_frequency/i])),
    highPressure: getEntityNumeric(hass, findEntity(hass, manual.high_pressure, [/hochdruck/i, /high_pressure/i])),
    lowPressure: getEntityNumeric(hass, findEntity(hass, manual.low_pressure, [/niederdruck/i, /low_pressure/i])),
    evaporatorTemp: getEntityNumeric(hass, findEntity(hass, manual.evaporator_temp, [/verdampfer/i, /evaporator/i])),
    condenserTemp: getEntityNumeric(hass, findEntity(hass, manual.condenser_temp, [/verflussiger/i, /condenser/i])),
    hasErrors: false,
    rooms,
    detectedIntegration,

    entityIds: {
      outdoorTemp: outdoorTempId,
      flowTemp: flowTempId,
      returnTemp: returnTempId,
      copCurrent: copCurrentId,
      thermalPower: thermalPowerId,
      electricalPower: electricalPowerId,
      compressor: compressorId,
      fan: fanId,
      heatRequest: heatRequestId,
      coolRequest: coolRequestId,
      operatingMode: operatingModeId,
      dhwTempTop: dhwTopId,
      dhwTempBottom: dhwBottomId,
      dhwTargetTemp: dhwTargetId,
      dhwRequest: dhwRequestId,
      dhwBoost: dhwBoostId,
      dhwMode: dhwModeId,
      hkAFlow: hkAFlowId,
      hkATargetFlow: hkATargetFlowId,
      hkARoomTemp: hkARoomTempId,
      hkAMode: hkAModeId,
      pumpSourceM15: pumpSourceM15Id,
      pumpChargeM73: pumpChargeM73Id,
      pumpCirculationM64: pumpCirculationM64Id,
      electricHeater: heaterPowerId,
      pvSurplus: pvSurplusId,
      pvProduction: pvProductionId,
      batterySoc: batterySocId,
      heatProducedToday: heatProducedTodayId,
      heatingPercentage: heatingPctId,
      coolingPercentage: coolingPctId,
      dhwPercentage: dhwPctId,
      defrostPercentage: defrostPctId,
    },
  };
}
