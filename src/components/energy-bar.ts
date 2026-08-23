import { html, TemplateResult } from 'lit';
import { DiscoveredSystemData, IdmCardConfig } from '../types';
import { localize } from '../localize/localize';

export function renderEnergyBar(
  data: DiscoveredSystemData,
  config: IdmCardConfig,
  onEntityClick: (entityId?: string) => void
): TemplateResult {
  if (config.show_energy_bar === false) {
    return html``;
  }

  const copVal = data.copCurrent !== undefined ? data.copCurrent.toFixed(2) : '--';
  const thermalPowerVal = data.thermalPower !== undefined ? `${data.thermalPower.toFixed(1)} kW` : '--';
  const heatTodayVal = data.heatProducedToday !== undefined ? `${data.heatProducedToday.toFixed(1)} kWh` : '--';
  const heatingPct = data.heatingPercentage !== undefined ? `${data.heatingPercentage.toFixed(0)}%` : '--';
  const coolingPct = data.coolingPercentage !== undefined ? `${data.coolingPercentage.toFixed(0)}%` : '--';
  const dhwPct = data.dhwPercentage !== undefined ? `${data.dhwPercentage.toFixed(0)}%` : '--';
  const defrostPct = data.defrostPercentage !== undefined ? `${data.defrostPercentage.toFixed(1)}%` : '--';

  return html`
    <div class="energy-dashboard">
      <div
        class="energy-kpi clickable"
        @click="${() => onEntityClick(data.entityIds.copCurrent)}"
        title="Momentan-COP"
      >
        <span class="kpi-label">${localize('common.cop')}</span>
        <span class="kpi-value" style="color: #10b981;">${copVal}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${() => onEntityClick(data.entityIds.thermalPower)}"
        title="Thermische Momentanleistung"
      >
        <span class="kpi-label">${localize('common.thermal')}</span>
        <span class="kpi-value" style="color: #ffa500;">${thermalPowerVal}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${() => onEntityClick(data.entityIds.heatProducedToday)}"
        title="Wärmemenge Heute / Gesamt"
      >
        <span class="kpi-label">${localize('metrics.today_heat')}</span>
        <span class="kpi-value" style="color: #00c8ff;">${heatTodayVal}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${() => onEntityClick(data.entityIds.heatingPercentage)}"
        title="Betriebsstunden Heizen Anteil"
      >
        <span class="kpi-label">${localize('metrics.heating_hours')}</span>
        <span class="kpi-value" style="color: #ff9800;">${heatingPct}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${() => onEntityClick(data.entityIds.coolingPercentage)}"
        title="Betriebsstunden Kühlen Anteil"
      >
        <span class="kpi-label">${localize('metrics.cooling_hours')}</span>
        <span class="kpi-value" style="color: #00bcd4;">${coolingPct}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${() => onEntityClick(data.entityIds.dhwPercentage)}"
        title="Betriebsstunden Warmwasser Anteil"
      >
        <span class="kpi-label">${localize('metrics.dhw_hours')}</span>
        <span class="kpi-value" style="color: #f44336;">${dhwPct}</span>
      </div>

      <div
        class="energy-kpi clickable"
        @click="${() => onEntityClick(data.entityIds.defrostPercentage)}"
        title="Betriebsstunden Abtauen Anteil"
      >
        <span class="kpi-label">${localize('metrics.defrost_hours')}</span>
        <span class="kpi-value" style="color: #9e9e9e;">${defrostPct}</span>
      </div>
    </div>
  `;
}
