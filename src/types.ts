import { LovelaceCardConfig } from 'custom-card-helpers';

export type CardViewMode = 'system' | 'compact' | 'expert';
export type CardThemeMode = 'glass' | 'dark' | 'light' | 'auto';
export type HydraulicStyle = 'classic' | 'realistic' | 'technical' | 'glass';

export interface IdmManualEntities {
  // Heat Pump Core
  flow_temp?: string; // warmepumpe_vorlauf
  return_temp?: string; // warmepumpe_rucklauf
  thermal_power?: string; // thermische_momentanleistung
  cop_current?: string; // jahresarbeitszahl_cop_momentan
  compressor?: string; // verdichter_1
  fan?: string;
  heat_request?: string; // heizanforderung
  cool_request?: string; // kuhlanforderung
  outdoor_temp?: string; // aussentemperatur
  operating_mode?: string; // betriebsart_wp

  // Domestic Hot Water (Warmwasser)
  dhw_temp_top?: string; // warmwasser_oben
  dhw_temp_bottom?: string; // warmwasser_unten
  dhw_target_temp?: string; // warmwasser_sollwert
  dhw_request?: string; // warmwasseranforderung
  dhw_mode?: string; // betriebsart_ww
  dhw_boost?: string; // einmalige_ww_anforderung / switch.idm_warmepumpe_xero_einmalige_ww_anforderung

  // Heating Circuits (HK A, B, C)
  hk_a_flow_temp?: string; // heizkreis_a_vorlauftemperatur_hk_a
  hk_a_target_flow?: string; // heizkreis_a_sollvorlauftemperatur_hk_a
  hk_a_room_temp?: string; // heizkreis_a_raumtemperatur_hk_a
  hk_a_mode?: string; // heizkreis_a_betriebsart

  hk_b_flow_temp?: string;
  hk_b_target_flow?: string;
  hk_b_room_temp?: string;
  hk_b_mode?: string;

  hk_c_flow_temp?: string;
  hk_c_target_flow?: string;
  hk_c_room_temp?: string;
  hk_c_mode?: string;

  // Pumps
  pump_source_m15?: string; // warmequellenpumpe_m15
  pump_charge_m73?: string; // ladepumpe_m73
  pump_circulation_m64?: string; // zirkulationspumpe_m64
  pump_hk_a?: string;
  pump_hk_b?: string;

  // Energy & Heaters
  electrical_power?: string; // idm_warmepumpe_xero_elektrische_momentanleistung / aufnahmeleistung
  electric_heater_power?: string; // zusatzwarmeerzeuger_e_heizstab_leistung
  electric_heater_stage?: string; // zusatzwarmeerzeuger_e_heizstab_stufe
  pv_surplus?: string; // pv_uberschuss
  pv_production?: string; // pv_leistung / pv_produktion
  battery_soc?: string; // batterie_soc
  battery_power?: string; // batterie_leistung
  heat_produced_today?: string; // warmemenge_gesamt / heute
  electrical_energy_today?: string;
  heating_percentage?: string; // betriebsstunden_heizen_prozent
  cooling_percentage?: string; // betriebsstunden_kuhlen_prozent
  dhw_percentage?: string; // betriebsstunden_warmwasser_prozent
  defrost_percentage?: string; // betriebsstunden_abtauen_prozent

  // Additional diagnostics / ISC
  inverter_frequency?: string;
  evaporator_temp?: string;
  condenser_temp?: string;
  high_pressure?: string;
  low_pressure?: string;
  error_status?: string;
}

export interface IdmCardConfig extends LovelaceCardConfig {
  type: string;
  title?: string;
  view?: CardViewMode;
  theme?: CardThemeMode;
  hydraulic_style?: HydraulicStyle;
  device?: string; // 'auto' or specific device ID/prefix
  integration_entry?: string;
  entity_prefix?: string;
  show_rooms?: boolean;
  room_status_style?: boolean;
  show_pv?: boolean;
  show_battery?: boolean;
  show_animation?: boolean;
  show_header?: boolean;
  show_energy_bar?: boolean;
  show_dhw?: boolean;
  show_heating_circuit?: boolean;
  show_pump_m15?: boolean;
  show_pump_m73?: boolean;
  show_pump_m64?: boolean;
  show_metrics?: boolean;
  flow_speed?: 'slow' | 'normal' | 'fast';
  entities?: IdmManualEntities;
  room_entities?: string[];
  room_names?: Record<string, string>;
  metric_order?: string[];
  compact_order?: string[];
  expert_order?: string[];
  hidden_metrics?: string[];
  hidden_compact?: string[];
  hidden_expert?: string[];
  energy_entities?: { entity: string; name?: string }[];
}

export interface RoomZoneState {
  entity_id: string;
  name: string;
  current_temp?: number;
  target_temp?: number;
  humidity?: number;
  hvac_mode?: string;
  action?: 'heating' | 'cooling' | 'idle' | 'off';
  status_color?: 'orange' | 'blue' | 'grey';
  icon?: string;
}

export interface DiscoveredSystemData {
  // Core temperatures & states
  outdoorTemp?: number;
  flowTemp?: number;
  returnTemp?: number;
  flowTempColor: string;
  returnTempColor: string;
  copCurrent?: number;
  thermalPower?: number; // kW
  electricalPower?: number; // kW
  electricalPowerCalculated: boolean;
  compressorActive: boolean;
  fanActive: boolean;
  fanInferred: boolean;
  heatRequest: boolean;
  coolRequest: boolean;
  operatingMode: string;

  // DHW Tank
  dhwTempTop?: number;
  dhwTempBottom?: number;
  dhwTargetTemp?: number;
  dhwRequest: boolean;
  dhwBoost: boolean;
  dhwMode: string;
  dhwColorTop: string;
  dhwColorBottom: string;

  // Heating Circuits
  hkA: {
    name: string;
    flowTemp?: number;
    targetFlow?: number;
    roomTemp?: number;
    mode: string;
    active: boolean;
    flowColor: string;
  };
  hkB?: {
    name: string;
    flowTemp?: number;
    targetFlow?: number;
    roomTemp?: number;
    mode: string;
    active: boolean;
    flowColor: string;
  };
  hkC?: {
    name: string;
    flowTemp?: number;
    targetFlow?: number;
    roomTemp?: number;
    mode: string;
    active: boolean;
    flowColor: string;
  };

  // Pumps (active / speed / state)
  pumpSourceM15: { active: boolean; value?: string | number };
  pumpChargeM73: { active: boolean; value?: string | number };
  pumpCirculationM64: { active: boolean; value?: string | number };

  // Electrical & Supplementary
  electricHeaterPower?: number; // kW or W
  electricHeaterActive: boolean;
  pvSurplus?: number; // kW or W
  pvProduction?: number; // kW or W
  batterySoc?: number; // %
  batteryPower?: number; // kW or W

  // Energy & Operations
  heatProducedToday?: number; // kWh
  heatingPercentage?: number;
  coolingPercentage?: number;
  dhwPercentage?: number;
  defrostPercentage?: number;

  // Diagnostics & Expert
  inverterFrequency?: number;
  highPressure?: number;
  lowPressure?: number;
  evaporatorTemp?: number;
  condenserTemp?: number;
  hasErrors: boolean;
  errorText?: string;

  // Rooms
  rooms: RoomZoneState[];

  // Discovered Integration Source
  detectedIntegration: 'xerolux' | 'kodebach' | 'manual' | 'generic';

  // Entity IDs for interactive more-info dialogs
  entityIds: {
    outdoorTemp?: string;
    flowTemp?: string;
    returnTemp?: string;
    copCurrent?: string;
    thermalPower?: string;
    electricalPower?: string;
    compressor?: string;
    fan?: string;
    heatRequest?: string;
    coolRequest?: string;
    operatingMode?: string;
    dhwTempTop?: string;
    dhwTempBottom?: string;
    dhwTargetTemp?: string;
    dhwRequest?: string;
    dhwBoost?: string;
    dhwMode?: string;
    hkAFlow?: string;
    hkATargetFlow?: string;
    hkARoomTemp?: string;
    hkAMode?: string;
    pumpSourceM15?: string;
    pumpChargeM73?: string;
    pumpCirculationM64?: string;
    electricHeater?: string;
    pvSurplus?: string;
    pvProduction?: string;
    batterySoc?: string;
    heatProducedToday?: string;
    heatingPercentage?: string;
    coolingPercentage?: string;
    dhwPercentage?: string;
    defrostPercentage?: string;
  };
}
