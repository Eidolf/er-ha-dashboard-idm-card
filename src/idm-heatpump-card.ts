import { LitElement, html, TemplateResult, PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCard, LovelaceCardEditor, fireEvent } from 'custom-card-helpers';
import { CardViewMode, IdmCardConfig, DiscoveredSystemData } from './types';
import { discoverSystemData } from './discovery';
import { IntegrationRegistry } from './integration-registry';
import { cardStyles } from './styles/card-styles';
import { renderScadaHydraulics } from './components/scada-hydraulics';
import { renderCompactView } from './components/compact-view';
import { renderExpertView } from './components/expert-view';
import { renderRoomsGrid } from './components/rooms-grid';
import { renderEnergyBar } from './components/energy-bar';
import { localize } from './localize/localize';
import { version } from '../package.json';
import './editor/idm-card-editor';

const cssPropertyRegistry = CSS as typeof CSS & {
  registerProperty?: (property: {
    name: string;
    syntax: string;
    inherits: boolean;
    initialValue: string;
  }) => void;
};

try {
  cssPropertyRegistry.registerProperty?.({
    name: '--room-status-angle',
    syntax: '<angle>',
    inherits: false,
    initialValue: '0deg',
  });
} catch (error) {
  if (!(error instanceof DOMException) || error.name !== 'InvalidModificationError') {
    throw error;
  }
}

// Register card in Lovelace custom card selector
(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: 'idm-heatpump-card',
  name: 'IDM Heat Pump Card',
  description: 'A modern, premium SCADA hydraulic dashboard and energy monitor for IDM heat pumps',
  preview: true,
  documentationURL: 'https://github.com/Eidolf/er-ha-dashboard-idm-card',
});

console.info(
  `%c IDM-HEATPUMP-CARD %c v${version} `,
  'color: white; background: #0084ff; font-weight: 700; border-radius: 4px 0 0 4px; padding: 2px 6px;',
  'color: #0084ff; background: rgba(0, 132, 255, 0.15); font-weight: 700; border-radius: 0 4px 4px 0; padding: 2px 6px;'
);

@customElement('idm-heatpump-card')
export class IdmHeatpumpCard extends LitElement implements LovelaceCard {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: IdmCardConfig;
  @state() private _activeView: CardViewMode = 'system';
  @state() private _actionError = '';
  private readonly _registry = new IntegrationRegistry(() => this.requestUpdate());

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._registry.disconnect();
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this.requestUpdate();
  }

  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    return document.createElement('idm-heatpump-card-editor') as LovelaceCardEditor;
  }

  public static getStubConfig(): Record<string, unknown> {
    return {
      type: 'custom:idm-heatpump-card',
      device: 'auto',
      view: 'system',
      show_rooms: true,
      show_pv: true,
      show_battery: true,
      show_animation: true,
      show_energy_bar: true,
    };
  }

  public setConfig(config: IdmCardConfig): void {
    if (!config) {
      throw new Error('Invalid configuration');
    }
    this._config = {
      show_rooms: true,
      show_pv: true,
      show_battery: true,
      show_animation: true,
      show_header: true,
      show_energy_bar: true,
      view: 'system',
      ...config,
    };
    if (this._config.view) {
      this._activeView = this._config.view;
    }
  }

  public getCardSize(): number {
    return this._activeView === 'compact' ? 3 : 7;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this._config) {
      return html``;
    }

    this._registry.update(this.hass, this._config.integration_entry);
    if (this._config.integration_entry && (this._registry.error || !this._registry.entities)) {
      return html`<ha-card><div class="card-container" role="status">
        ${this._registry.error || localize('integration.loading')}
        ${this._registry.error ? html`<button @click="${() => this._registry.retry()}">${localize('integration.retry')}</button>` : ''}
      </div></ha-card>`;
    }

    const data = discoverSystemData(this.hass, this._config, this._registry.entities);

    // Determine status badge class & label
    let statusClass = 'idle';
    let statusLabel = localize('common.idle');

    if (data.dhwRequest) {
      statusClass = 'dhw';
      statusLabel = localize('common.dhw');
    } else if (data.heatRequest || (data.compressorActive && (data.operatingMode === 'heating' || data.operatingMode === 'heizen'))) {
      statusClass = 'heating';
      statusLabel = localize('common.heating');
    } else if (data.coolRequest || (data.compressorActive && (data.operatingMode === 'cooling' || data.operatingMode === 'kuhlen'))) {
      statusClass = 'cooling';
      statusLabel = localize('common.cooling');
    }

    return html`
      <ha-card data-theme="${this._config.theme || 'auto'}" data-animations="${this._config.show_animation === false ? 'off' : 'on'}">
        <div class="card-container">
          ${this._config.integration_entry && this._registry.entities?.length === 0
            ? html`<div class="action-error" role="alert">${localize('integration.empty')}</div>` : ''}
          <!-- Header -->
          ${this._config.show_header !== false
            ? html`
                <div class="card-header">
                  <div class="header-title-group">
                    <div class="header-icon">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                      </svg>
                    </div>
                    <div>
                      <h1 class="header-title">${this._config.title || localize('common.title')}</h1>
                      <div class="header-subtitle">
                        <span
                          class="status-badge ${statusClass} clickable"
                          @click="${() => this._handleEntityClick(data.entityIds.operatingMode || data.entityIds.heatRequest || data.entityIds.dhwRequest)}"
                          title="Betriebsstatus"
                        >
                          <span class="status-dot"></span>
                          ${statusLabel}
                        </span>
                        ${data.outdoorTemp !== undefined
                          ? html`
                              <span
                                class="clickable"
                                @click="${() => this._handleEntityClick(data.entityIds.outdoorTemp)}"
                                title="Außentemperatur"
                              >
                                • ${localize('common.outdoor')}: ${data.outdoorTemp.toFixed(1)}°C
                              </span>
                            `
                          : ''}
                      </div>
                    </div>
                  </div>

                  <!-- View Switcher -->
                  <div class="view-tabs">
                    <button
                      class="view-tab ${this._activeView === 'system' ? 'active' : ''}"
                      @click="${() => this._switchView('system')}"
                    >
                      ${localize('views.system')}
                    </button>
                    <button
                      class="view-tab ${this._activeView === 'compact' ? 'active' : ''}"
                      @click="${() => this._switchView('compact')}"
                    >
                      ${localize('views.compact')}
                    </button>
                    <button
                      class="view-tab ${this._activeView === 'expert' ? 'active' : ''}"
                      @click="${() => this._switchView('expert')}"
                    >
                      ${localize('views.expert')}
                    </button>
                  </div>
                </div>
              `
            : ''}

          <!-- View Body -->
          ${this._renderActiveView(data)}
          ${this._actionError ? html`<div class="action-error" role="alert">${this._actionError}</div>` : ''}
        </div>
      </ha-card>
    `;
  }

  private _renderActiveView(data: DiscoveredSystemData): TemplateResult {
    const handleEntity = (entityId?: string) => this._handleEntityClick(entityId);
    const handleToggle = (entityId?: string) => this._handleToggleEntity(entityId);

    switch (this._activeView) {
      case 'compact':
        return renderCompactView(data, this._config, handleEntity);

      case 'expert':
        return renderExpertView(data, this._config, handleEntity);

      case 'system':
      default:
        return html`
          ${renderScadaHydraulics(data, this._config, handleEntity, handleToggle)}
          ${renderEnergyBar(data, this._config, this.hass, handleEntity)}
          ${this._config.show_rooms !== false
            ? renderRoomsGrid(
                data.rooms,
                this.hass,
                (entityId) => this._handleEntityClick(entityId),
                this._config.room_status_style === true
              )
            : ''}
        `;
    }
  }

  private _switchView(view: CardViewMode): void {
    this._activeView = view;
  }

  private _handleEntityClick(entityId?: string): void {
    if (!entityId) return;
    fireEvent(this, 'hass-more-info', { entityId });
  }

  private async _handleToggleEntity(entityId?: string): Promise<void> {
    if (!entityId || !this.hass) return;
    const domain = entityId.split('.')[0];
    if (domain !== 'switch' && domain !== 'button') {
      this._actionError = 'Warmwasseraktion benötigt eine switch- oder button-Entität.';
      return;
    }
    this._actionError = '';
    try {
      await this.hass.callService(domain, domain === 'switch' ? 'toggle' : 'press', { entity_id: entityId });
    } catch (error) {
      console.error('Warmwasseraktion fehlgeschlagen:', error);
      this._actionError = 'Warmwasseraktion fehlgeschlagen. Details stehen in der Browserkonsole.';
    }
  }

  static styles = cardStyles;
}
