import { html, TemplateResult } from 'lit';
import { DiscoveredSystemData, IdmCardConfig } from '../types';
import { localize } from '../localize/localize';
import { formatNumber } from '../format-number';
import { expertKeys, orderedKeys } from './energy-bar';

export function renderExpertView(
  data: DiscoveredSystemData,
  config: IdmCardConfig,
  onEntityClick: (entityId?: string) => void
): TemplateResult {
  const order = orderedKeys(expertKeys, config.expert_order);
  return html`
    <div class="expert-grid">
      <!-- Thermodynamic Circuit -->
      ${!config.hidden_expert?.includes('circuit') ? html`<div class="expert-card" style="order: ${order.indexOf('circuit')}">
        <div
          class="expert-card-title clickable"
          @click="${() => onEntityClick(data.entityIds.compressor)}"
        >
          <span>Kältekreis & Verdichter</span>
          <span style="color: ${data.compressorActive ? '#10b981' : '#94a3b8'}">
            ${data.compressorActive ? 'EIN' : 'AUS'}
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.flowTemp)}"
        >
          <span class="telemetry-label">Vorlauf / Rücklauf</span>
          <span class="telemetry-value">
            ${data.flowTemp?.toFixed(1) ?? '--'}°C / ${data.returnTemp?.toFixed(1) ?? '--'}°C
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.flowTemp)}"
        >
          <span class="telemetry-label">Spreizung (ΔT)</span>
          <span class="telemetry-value">
            ${data.flowTemp !== undefined && data.returnTemp !== undefined
              ? `${(data.flowTemp - data.returnTemp).toFixed(1)} K`
              : '--'}
          </span>
        </div>
        ${data.entityIds.copCurrent ? html`<div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.copCurrent)}"
        >
          <span class="telemetry-label">Momentan-COP</span>
          <span class="telemetry-value" style="color: #10b981">${data.copCurrent?.toFixed(2) ?? '--'}</span>
        </div>` : ''}
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.thermalPower)}"
        >
          <span class="telemetry-label">Thermische Leistung</span>
          <span class="telemetry-value" style="color: #ffa500">${data.thermalPower?.toFixed(2) ?? '--'} kW</span>
        </div>
        <div class="telemetry-row">
          <span class="telemetry-label">Elektrische Leistung${data.electricalPowerCalculated ? ' (berechnet)' : ''}</span>
          <span class="telemetry-value">${data.electricalPower?.toFixed(2) ?? '--'} kW</span>
        </div>
      </div>` : ''}

      <!-- Hydraulics & Pumps -->
      ${!config.hidden_expert?.includes('pumps') ? html`<div class="expert-card" style="order: ${order.indexOf('pumps')}">
        <div class="expert-card-title">
          <span>Pumpen & Hydraulik</span>
        </div>
        ${config.show_pump_m15 !== false && data.entityIds.pumpSourceM15 ? html`<div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.pumpSourceM15)}"
        >
          <span class="telemetry-label">Quellenpumpe M15</span>
          <span class="telemetry-value" style="color: ${data.pumpSourceM15.active ? '#00c8ff' : '#94a3b8'}">
            ${data.pumpSourceM15.value ?? 'N/V'}
          </span>
        </div>` : ''}
        ${config.show_pump_m73 !== false && data.entityIds.pumpChargeM73 ? html`<div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.pumpChargeM73)}"
        >
          <span class="telemetry-label">Ladepumpe M73</span>
          <span class="telemetry-value" style="color: ${data.pumpChargeM73.active ? '#ffa500' : '#94a3b8'}">
            ${data.pumpChargeM73.value ?? 'N/V'}
          </span>
        </div>` : ''}
        ${config.show_pump_m64 !== false && data.entityIds.pumpCirculationM64 ? html`<div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.pumpCirculationM64)}"
        >
          <span class="telemetry-label">Zirkulationspumpe M64</span>
          <span class="telemetry-value" style="color: ${data.pumpCirculationM64.active ? '#00c8ff' : '#94a3b8'}">
            ${data.pumpCirculationM64.value ?? 'N/V'}
          </span>
        </div>` : ''}
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.electricHeater)}"
        >
          <span class="telemetry-label">E-Heizstab Leistung</span>
          <span class="telemetry-value" style="color: ${data.electricHeaterActive ? '#ff4d4d' : '#94a3b8'}">
            ${data.electricHeaterPower !== undefined ? `${formatNumber(data.electricHeaterPower)} W` : '--'}
          </span>
        </div>
      </div>` : ''}

      <!-- Hot Water & Heating Circuit -->
      ${!config.hidden_expert?.includes('dhw') ? html`<div class="expert-card" style="order: ${order.indexOf('dhw')}">
        <div
          class="expert-card-title clickable"
          @click="${() => onEntityClick(data.entityIds.dhwRequest || data.entityIds.dhwMode)}"
        >
          <span>Warmwasser & HK A</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.dhwTempTop)}"
        >
          <span class="telemetry-label">Speicher Oben / Unten</span>
          <span class="telemetry-value">
            ${data.dhwTempTop?.toFixed(1) ?? '--'}°C / ${data.dhwTempBottom?.toFixed(1) ?? '--'}°C
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.dhwTargetTemp)}"
        >
          <span class="telemetry-label">Warmwasser Sollwert</span>
          <span class="telemetry-value">${data.dhwTargetTemp?.toFixed(1) ?? '--'}°C</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.dhwRequest)}"
        >
          <span class="telemetry-label">WW Anforderung</span>
          <span class="telemetry-value" style="color: ${data.dhwRequest ? '#ff4d4d' : '#94a3b8'}">
            ${data.dhwRequest ? 'JA' : 'NEIN'}
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.hkAFlow)}"
        >
          <span class="telemetry-label">HK A Vorlauf Ist / Soll</span>
          <span class="telemetry-value">
            ${data.hkA.flowTemp?.toFixed(1) ?? '--'}°C / ${data.hkA.targetFlow?.toFixed(1) ?? '--'}°C
          </span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.hkARoomTemp)}"
        >
          <span class="telemetry-label">HK A Raumtemperatur</span>
          <span class="telemetry-value">${data.hkA.roomTemp?.toFixed(1) ?? '--'}°C</span>
        </div>
      </div>` : ''}

      <!-- System & Diagnostics -->
      ${!config.hidden_expert?.includes('system') ? html`<div class="expert-card" style="order: ${order.indexOf('system')}">
        <div class="expert-card-title">
          <span>System & Integration</span>
          <span style="color: #00d2ff; text-transform: uppercase;">${data.detectedIntegration}</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.outdoorTemp)}"
        >
          <span class="telemetry-label">Außentemperatur</span>
          <span class="telemetry-value">${data.outdoorTemp?.toFixed(1) ?? '--'}°C</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.heatRequest)}"
        >
          <span class="telemetry-label">Heizanforderung</span>
          <span class="telemetry-value">${data.heatRequest ? 'Aktiv' : 'Inaktiv'}</span>
        </div>
        <div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.coolRequest)}"
        >
          <span class="telemetry-label">Kühlanforderung</span>
          <span class="telemetry-value">${data.coolRequest ? 'Aktiv' : 'Inaktiv'}</span>
        </div>
        ${config.show_pv !== false ? html`<div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.pvSurplus)}"
        >
          <span class="telemetry-label">PV-Überschuss</span>
          <span class="telemetry-value">${data.pvSurplus?.toFixed(2) ?? '--'} kW</span>
        </div>` : ''}
        ${config.show_battery !== false ? html`<div
          class="telemetry-row clickable"
          @click="${() => onEntityClick(data.entityIds.batterySoc)}"
        >
          <span class="telemetry-label">Batterie SOC</span>
          <span class="telemetry-value">${data.batterySoc?.toFixed(0) ?? '--'} %</span>
        </div>` : ''}
      </div>` : ''}
    </div>
  `;
}
