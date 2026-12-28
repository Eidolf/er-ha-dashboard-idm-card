import { html, TemplateResult } from 'lit';
import { DiscoveredSystemData, IdmCardConfig } from '../types';
import { localize } from '../localize/localize';

export const metricKeys = ['cop', 'thermal', 'heat_today', 'heating', 'cooling', 'dhw', 'defrost'] as const;
export const compactKeys = ['flow', 'return', 'cop', 'thermal', 'dhw', 'outdoor'] as const;
export const expertKeys = ['circuit', 'pumps', 'dhw', 'system'] as const;

export function orderedKeys(keys: readonly string[], order?: string[]): string[] {
  return [...new Set([...(order || []).filter((key) => keys.includes(key)), ...keys])];
}

export function orderedMetrics(order?: string[]): string[] {
  return orderedKeys(metricKeys, order);
}

export function renderEnergyBar(
  data: DiscoveredSystemData,
  config: IdmCardConfig,
  onEntityClick: (entityId?: string) => void
): TemplateResult {
  if (config.show_energy_bar === false) return html``;

  const metrics: Record<string, { label: string; value: string; entity?: string; color: string }> = {
    cop: { label: localize('common.cop'), value: data.copCurrent?.toFixed(2) ?? '--', entity: data.entityIds.copCurrent, color: '#10b981' },
    thermal: { label: localize('common.thermal'), value: data.thermalPower !== undefined ? `${data.thermalPower.toFixed(1)} kW` : '--', entity: data.entityIds.thermalPower, color: '#ffa500' },
    heat_today: { label: localize('metrics.today_heat'), value: data.heatProducedToday !== undefined ? `${data.heatProducedToday.toFixed(1)} kWh` : '--', entity: data.entityIds.heatProducedToday, color: '#00c8ff' },
    heating: { label: localize('metrics.heating_hours'), value: data.heatingPercentage !== undefined ? `${data.heatingPercentage.toFixed(0)}%` : '--', entity: data.entityIds.heatingPercentage, color: '#ff9800' },
    cooling: { label: localize('metrics.cooling_hours'), value: data.coolingPercentage !== undefined ? `${data.coolingPercentage.toFixed(0)}%` : '--', entity: data.entityIds.coolingPercentage, color: '#00bcd4' },
    dhw: { label: localize('metrics.dhw_hours'), value: data.dhwPercentage !== undefined ? `${data.dhwPercentage.toFixed(0)}%` : '--', entity: data.entityIds.dhwPercentage, color: '#f44336' },
    defrost: { label: localize('metrics.defrost_hours'), value: data.defrostPercentage !== undefined ? `${data.defrostPercentage.toFixed(1)}%` : '--', entity: data.entityIds.defrostPercentage, color: '#9e9e9e' },
  };

  return html`
    <div class="energy-dashboard">
      ${orderedMetrics(config.metric_order).filter((key) => metrics[key].entity).map((key) => {
        const metric = metrics[key];
        return html`
          <div class="energy-kpi clickable" @click="${() => onEntityClick(metric.entity)}" title="${metric.label}">
            <span class="kpi-label">${metric.label}</span>
            <span class="kpi-value" style="color: ${metric.color}">${metric.value}</span>
          </div>`;
      })}
    </div>
  `;
}
