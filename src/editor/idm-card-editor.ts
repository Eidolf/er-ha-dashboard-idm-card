import { LitElement, html, css, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor, fireEvent } from 'custom-card-helpers';
import { IdmCardConfig } from '../types';
import { localize } from '../localize/localize';

@customElement('idm-heatpump-card-editor')
export class IdmHeatpumpCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: IdmCardConfig;

  public setConfig(config: IdmCardConfig): void {
    this._config = config;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this._config) {
      return html``;
    }

    const views = [
      { id: 'system', label: localize('views.system') },
      { id: 'compact', label: localize('views.compact') },
      { id: 'expert', label: localize('views.expert') },
    ];

    const entities = this._config.entities || {};

    return html`
      <div class="editor-container">
        <!-- Title -->
        <div class="editor-row">
          <label class="editor-label">${localize('common.title')}</label>
          <input
            type="text"
            class="editor-input"
            .value="${this._config.title || ''}"
            .configValue="${'title'}"
            @input="${this._valueChanged}"
            placeholder="IDM Wärmepumpe"
          />
        </div>

        <!-- Default View -->
        <div class="editor-row">
          <label class="editor-label">${localize('editor.view_mode')}</label>
          <select
            class="editor-select"
            .value="${this._config.view || 'system'}"
            .configValue="${'view'}"
            @change="${this._valueChanged}"
          >
            ${views.map((v) => html`<option value="${v.id}" ?selected="${this._config.view === v.id}">${v.label}</option>`)}
          </select>
        </div>

        <!-- Visual Toggles -->
        <div class="editor-section-header">Darstellung & Module</div>
        <div class="editor-checkbox-grid">
          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${this._config.show_rooms !== false}"
              .configValue="${'show_rooms'}"
              @change="${this._checkboxChanged}"
            />
            ${localize('editor.show_rooms')}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${this._config.show_animation !== false}"
              .configValue="${'show_animation'}"
              @change="${this._checkboxChanged}"
            />
            ${localize('editor.show_animation')}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${this._config.show_pv !== false}"
              .configValue="${'show_pv'}"
              @change="${this._checkboxChanged}"
            />
            ${localize('editor.show_pv')}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${this._config.show_battery !== false}"
              .configValue="${'show_battery'}"
              @change="${this._checkboxChanged}"
            />
            ${localize('editor.show_battery')}
          </label>

          <label class="editor-checkbox-label">
            <input
              type="checkbox"
              .checked="${this._config.show_energy_bar !== false}"
              .configValue="${'show_energy_bar'}"
              @change="${this._checkboxChanged}"
            />
            ${localize('editor.show_energy_bar')}
          </label>
        </div>

        <!-- Manual Entity Overrides (Optional) -->
        <div class="editor-section-header">Manuelle Entitätszuordnung (Optional)</div>
        <p class="editor-help-text">
          Lasse die Felder leer, um die automatische Erkennung (Xerolux / Kodebach) zu nutzen.
        </p>

        <div class="editor-row">
          <label class="editor-label">Vorlauf Temperatur</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.flow_temp || ''}"
            .entityKey="${'flow_temp'}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_warmepumpe_vorlauf"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Rücklauf Temperatur</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.return_temp || ''}"
            .entityKey="${'return_temp'}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_warmepumpe_rucklauf"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Verdichter / Compressor</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.compressor || ''}"
            .entityKey="${'compressor'}"
            @input="${this._entityChanged}"
            placeholder="binary_sensor.idm_warmepumpe_xero_verdichter_1"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Warmwasser Oben</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.dhw_temp_top || ''}"
            .entityKey="${'dhw_temp_top'}"
            @input="${this._entityChanged}"
            placeholder="sensor.warmwasser_warmwasser_oben"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Warmwasser Unten</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.dhw_temp_bottom || ''}"
            .entityKey="${'dhw_temp_bottom'}"
            @input="${this._entityChanged}"
            placeholder="sensor.warmwasser_warmwasser_unten"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Einmalige WW-Anforderung (1x Boost)</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.dhw_boost || ''}"
            .entityKey="${'dhw_boost'}"
            @input="${this._entityChanged}"
            placeholder="switch.idm_warmepumpe_xero_einmalige_ww_anforderung"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Systembetriebsart (Modus)</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.operating_mode || ''}"
            .entityKey="${'operating_mode'}"
            @input="${this._entityChanged}"
            placeholder="select.idm_warmepumpe_xero_systembetriebsart"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">PV Gesamtproduktion</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.pv_production || ''}"
            .entityKey="${'pv_production'}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_pv_produktion"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">PV Überschuss</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.pv_surplus || ''}"
            .entityKey="${'pv_surplus'}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_pv_uberschuss"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Elektrische Leistungsaufnahme</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.electrical_power || ''}"
            .entityKey="${'electrical_power'}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_elektrische_leistungsaufnahme_warmepumpe"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Aktueller COP</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.cop_current || ''}"
            .entityKey="${'cop_current'}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_jahresarbeitszahl_cop_momentan"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Thermische Leistung</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.thermal_power || ''}"
            .entityKey="${'thermal_power'}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_thermische_momentanleistung"
          />
        </div>

        <div class="editor-row">
          <label class="editor-label">Batterie Ladezustand (SoC)</label>
          <input
            type="text"
            class="editor-input"
            .value="${entities.battery_soc || ''}"
            .entityKey="${'battery_soc'}"
            @input="${this._entityChanged}"
            placeholder="sensor.idm_warmepumpe_xero_batterie_soc"
          />
        </div>
      </div>
    `;
  }

  private _valueChanged(ev: Event): void {
    if (!this._config || !this.hass) return;
    const target = ev.target as any;
    const configValue = target.configValue;
    if (!configValue) return;

    this._config = {
      ...this._config,
      [configValue]: target.value,
    };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _checkboxChanged(ev: Event): void {
    if (!this._config || !this.hass) return;
    const target = ev.target as any;
    const configValue = target.configValue;
    if (!configValue) return;

    this._config = {
      ...this._config,
      [configValue]: target.checked,
    };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _entityChanged(ev: Event): void {
    if (!this._config || !this.hass) return;
    const target = ev.target as any;
    const entityKey = target.entityKey;
    if (!entityKey) return;

    const entities = { ...(this._config.entities || {}) };
    if (target.value.trim() === '') {
      delete entities[entityKey];
    } else {
      entities[entityKey] = target.value.trim();
    }

    this._config = {
      ...this._config,
      entities,
    };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  static styles = css`
    .editor-container {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 0;
      font-family: inherit;
    }
    .editor-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .editor-label {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--primary-text-color, #ffffff);
    }
    .editor-input,
    .editor-select {
      padding: 8px 12px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.2));
      background: var(--card-background-color, rgba(0, 0, 0, 0.2));
      color: var(--primary-text-color, #ffffff);
      font-size: 0.9rem;
    }
    .editor-section-header {
      font-size: 0.95rem;
      font-weight: 600;
      margin-top: 12px;
      padding-bottom: 4px;
      border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.15));
      color: var(--primary-color, #0084ff);
    }
    .editor-help-text {
      font-size: 0.75rem;
      color: var(--secondary-text-color, rgba(255, 255, 255, 0.6));
      margin: 0;
    }
    .editor-checkbox-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 8px;
    }
    .editor-checkbox-label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.85rem;
      cursor: pointer;
    }
  `;
}
