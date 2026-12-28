import { html, TemplateResult } from 'lit';
import { DiscoveredSystemData, IdmCardConfig } from '../types';
import { localize } from '../localize/localize';
import { compactKeys, orderedKeys } from './energy-bar';

export function renderCompactView(
  data: DiscoveredSystemData,
  config: IdmCardConfig,
  onEntityClick: (entityId?: string) => void
): TemplateResult {
  const outdoorStr = data.outdoorTemp !== undefined ? `${data.outdoorTemp.toFixed(1)}°C` : '--';
  const flowStr = data.flowTemp !== undefined ? `${data.flowTemp.toFixed(1)}°C` : '--';
  const returnStr = data.returnTemp !== undefined ? `${data.returnTemp.toFixed(1)}°C` : '--';
  const powerStr = data.thermalPower !== undefined ? `${data.thermalPower.toFixed(1)} kW` : '--';
  const copStr = data.copCurrent !== undefined ? data.copCurrent.toFixed(2) : '--';
  const dhwTopStr = data.dhwTempTop !== undefined ? `${data.dhwTempTop.toFixed(1)}°C` : '--';
  const order = orderedKeys(compactKeys, config.compact_order);

  return html`
    <div class="compact-view">
      <!-- Main Status Row -->
      <div class="quick-stats-bar">
        ${!config.hidden_compact?.includes('flow') ? html`<div
          class="stat-pill clickable"
          style="order: ${order.indexOf('flow')}; border-left: 3px solid ${data.flowTempColor}"
          @click="${() => onEntityClick(data.entityIds.flowTemp)}"
          title="Vorlauftemperatur"
        >
          <span class="label">${localize('common.flow')}</span>
          <div class="value-row">
            <span class="value" style="color: ${data.flowTempColor}">${flowStr}</span>
          </div>` : ''}
        </div>

        ${!config.hidden_compact?.includes('return') ? html`<div
          class="stat-pill clickable"
          style="order: ${order.indexOf('return')}; border-left: 3px solid ${data.returnTempColor}"
          @click="${() => onEntityClick(data.entityIds.returnTemp)}"
          title="Rücklauftemperatur"
        >
          <span class="label">${localize('common.return')}</span>
          <div class="value-row">
            <span class="value" style="color: ${data.returnTempColor}">${returnStr}</span>
          </div>` : ''}
        </div>

        ${!config.hidden_compact?.includes('cop') && data.entityIds.copCurrent ? html`<div
          class="stat-pill clickable"
          style="order: ${order.indexOf('cop')}; border-left: 3px solid #10b981"
          @click="${() => onEntityClick(data.entityIds.copCurrent)}"
          title="Momentan-COP"
        >
          <span class="label">${localize('common.cop')}</span>
          <div class="value-row">
            <span class="value" style="color: #10b981">${copStr}</span>
          </div>` : ''}
        </div>

        ${!config.hidden_compact?.includes('thermal') ? html`<div
          class="stat-pill clickable"
          style="order: ${order.indexOf('thermal')}; border-left: 3px solid #ffa500"
          @click="${() => onEntityClick(data.entityIds.thermalPower)}"
          title="Thermische Leistung"
        >
          <span class="label">${localize('common.thermal')}</span>
          <div class="value-row">
            <span class="value" style="color: #ffa500">${powerStr}</span>
          </div>` : ''}
        </div>

        ${!config.hidden_compact?.includes('dhw') ? html`<div
          class="stat-pill clickable"
          style="order: ${order.indexOf('dhw')}; border-left: 3px solid ${data.dhwColorTop}"
          @click="${() => onEntityClick(data.entityIds.dhwTempTop)}"
          title="Warmwasser Oben"
        >
          <span class="label">${localize('common.dhw')}</span>
          <div class="value-row">
            <span class="value" style="color: ${data.dhwColorTop}">${dhwTopStr}</span>
          </div>` : ''}
        </div>

        ${!config.hidden_compact?.includes('outdoor') ? html`<div
          class="stat-pill clickable"
          style="order: ${order.indexOf('outdoor')}; border-left: 3px solid #00c8ff"
          @click="${() => onEntityClick(data.entityIds.outdoorTemp)}"
          title="Außentemperatur"
        >
          <span class="label">${localize('common.outdoor')}</span>
          <div class="value-row">
            <span class="value" style="color: #00c8ff">${outdoorStr}</span>
          </div>` : ''}
        </div>
      </div>

      <!-- Quick Status Indicators -->
      <div
        class="telemetry-row"
        style="padding: 8px 12px; background: rgba(0,0,0,0.25); border-radius: var(--idm-radius-sm); flex-wrap: wrap; gap: 8px;"
      >
        <div
          class="clickable"
          @click="${() => onEntityClick(data.entityIds.compressor)}"
          style="display: flex; gap: 4px; align-items: center;"
        >
          <span class="telemetry-label">Verdichter:</span>
          <span class="telemetry-value" style="color: ${data.compressorActive ? '#00d2ff' : '#94a3b8'}">
            ${data.compressorActive ? '● AKTIV' : '○ BEREIT'}
          </span>
        </div>

        ${config.show_pump_m15 !== false && data.entityIds.pumpSourceM15 ? html`<div
          class="clickable"
          @click="${() => onEntityClick(data.entityIds.pumpSourceM15)}"
          style="display: flex; gap: 4px; align-items: center;"
        >
          <span class="telemetry-label">Quellenpumpe M15:</span>
          <span class="telemetry-value" style="color: ${data.pumpSourceM15.active ? '#00c8ff' : '#94a3b8'}">
            ${data.pumpSourceM15.value ?? 'N/V'}
          </span>
        </div>` : ''}

        ${config.show_pv !== false && data.pvSurplus !== undefined
          ? html`
              <div
                class="clickable"
                @click="${() => onEntityClick(data.entityIds.pvSurplus)}"
                style="display: flex; gap: 4px; align-items: center;"
              >
                <span class="telemetry-label">PV:</span>
                <span class="telemetry-value" style="color: #f59e0b">${data.pvSurplus.toFixed(1)} kW</span>
              </div>
            `
          : ''}
      </div>
    </div>
  `;
}
