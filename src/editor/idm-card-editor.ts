import { LitElement, html, css, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor, fireEvent } from 'custom-card-helpers';
import { IdmCardConfig } from '../types';
import { localize } from '../localize/localize';
import { discoverSystemData } from '../discovery';
import { IntegrationEntry, IntegrationRegistry } from '../integration-registry';
import { compactKeys, expertKeys, orderedKeys, orderedMetrics } from '../components/energy-bar';

@customElement('idm-heatpump-card-editor')
export class IdmHeatpumpCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: IdmCardConfig;
  @state() private _roomToAdd = '';
  @state() private _roomError = '';
  @state() private _energyToAdd = '';
  @state() private _energyError = '';
  @state() private _integrations?: IntegrationEntry[];
  @state() private _integrationError = '';
  private _entriesConnection?: HomeAssistant['connection'];
  private _entriesGeneration = 0;
  private readonly _registry = new IntegrationRegistry(() => this.requestUpdate());

  public connectedCallback(): void {
    super.connectedCallback();
    this.requestUpdate();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._registry.disconnect();
    this._entriesGeneration++;
    this._entriesConnection = undefined;
  }

  private async _loadIntegrations(): Promise<void> {
    const connection = this.hass.connection;
    this._entriesConnection = connection;
    this._integrations = undefined;
    this._integrationError = '';
    const generation = ++this._entriesGeneration;
    try {
      const entries = await this.hass.callWS<IntegrationEntry[]>({ type: 'config_entries/get', domain: 'idm_heatpump' });
      if (generation !== this._entriesGeneration) return;
      this._integrations = entries;
    } catch (error) {
      if (generation !== this._entriesGeneration) return;
      console.error('IDM integration lookup failed:', error);
      this._integrationError = localize('integration.entries_error');
    }
  }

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

    if (this._entriesConnection !== this.hass.connection) void this._loadIntegrations();
    this._registry.update(this.hass, this._config.integration_entry);
    const entities = this._config.entities || {};
    const rooms = discoverSystemData(this.hass, this._config, this._registry.entities).rooms;
    const roomIds = this._config.room_entities ?? rooms.map((room) => room.entity_id);
    const metricOrder = orderedMetrics(this._config.metric_order, this._config.energy_entities);
    const metricLabels: Record<string, string> = {
      cop: 'COP', thermal: 'Thermische Leistung', heat_today: 'Wärme heute',
      heating: 'Heizanteil', cooling: 'Kühlanteil', dhw: 'Warmwasseranteil', defrost: 'Abtauanteil',
    };
    for (const item of this._config.energy_entities || []) {
      metricLabels[`entity:${item.entity}`] = item.name?.trim() || this.hass.states[item.entity]?.attributes.friendly_name || item.entity;
    }
    const compactOrder = orderedKeys(compactKeys, this._config.compact_order);
    const compactLabels: Record<string, string> = {
      flow: 'Vorlauf', return: 'Rücklauf', cop: 'COP', thermal: 'Thermische Leistung',
      dhw: 'Warmwasser', outdoor: 'Außentemperatur',
    };
    const expertOrder = orderedKeys(expertKeys, this._config.expert_order);
    const expertLabels: Record<string, string> = {
      circuit: 'Kältekreis & Verdichter', pumps: 'Pumpen & Hydraulik',
      dhw: 'Warmwasser & HK A', system: 'System & Integration',
    };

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

        <div class="editor-row">
          <label class="editor-label">Darstellung</label>
          <select class="editor-select" .value="${this._config.theme || 'auto'}" .configValue="${'theme'}" @change="${this._valueChanged}">
            <option value="auto">Home Assistant</option>
            <option value="glass">Glas</option>
            <option value="dark">Dunkel</option>
            <option value="light">Hell</option>
          </select>
        </div>

        <div class="editor-row">
          <label class="editor-label" for="idm-hydraulic-style">${localize('editor.hydraulic_style')}</label>
          <select id="idm-hydraulic-style" class="editor-select" .value="${this._config.hydraulic_style || 'classic'}"
            .configValue="${'hydraulic_style'}" @change="${this._valueChanged}">
            <option value="classic">${localize('editor.hydraulic_classic')}</option>
            <option value="realistic">${localize('editor.hydraulic_realistic')}</option>
            <option value="technical">${localize('editor.hydraulic_technical')}</option>
            <option value="glass">${localize('editor.hydraulic_glass')}</option>
          </select>
          <p class="editor-help-text">${localize('editor.hydraulic_style_help')}</p>
        </div>

        <div class="editor-row">
          <label class="editor-label" for="idm-integration">${localize('integration.label')}</label>
          <select id="idm-integration" class="editor-select" .value="${this._config.integration_entry || ''}"
            .configValue="${'integration_entry'}" @change="${this._valueChanged}">
            <option value="" ?selected="${!this._config.integration_entry}">${localize('integration.automatic')}</option>
            ${this._config.integration_entry && !this._integrations?.some((entry) => entry.entry_id === this._config.integration_entry)
              ? html`<option value="${this._config.integration_entry}" selected>${this._config.integration_entry}</option>` : ''}
            ${this._integrations?.map((entry) => html`<option value="${entry.entry_id}" ?selected="${entry.entry_id === this._config.integration_entry}">${entry.title} (${entry.entry_id})</option>`)}
          </select>
          <p class="editor-help-text">${localize('integration.help')}</p>
          ${this._integrationError ? html`<p class="editor-error" role="alert">${this._integrationError}
            <button type="button" @click="${() => this._loadIntegrations()}">${localize('integration.retry')}</button></p>` : ''}
          ${this._config.integration_entry && this._registry.error ? html`<p class="editor-error" role="alert">${this._registry.error}
            <button type="button" @click="${() => this._registry.retry()}">${localize('integration.retry')}</button></p>` : ''}
          ${this._config.integration_entry && !this._registry.error && !this._registry.entities
            ? html`<p class="editor-help-text">${localize('integration.loading')}</p>` : ''}
          ${this._config.integration_entry && this._registry.entities?.length === 0
            ? html`<p class="editor-error" role="alert">${localize('integration.empty')}</p>` : ''}
        </div>

        <div class="editor-row">
          <label class="editor-label">Entitätspräfix für automatische Erkennung</label>
          <input class="editor-input" type="text" .value="${this._config.entity_prefix || ''}"
            .configValue="${'entity_prefix'}" @change="${this._valueChanged}" placeholder="z. B. meine_wp_" />
          <p class="editor-help-text">Optional: begrenzt die automatische Suche auf dieses Präfix. Manuelle Zuordnungen bleiben unabhängig.</p>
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
              .checked="${this._config.room_status_style === true}"
              .configValue="${'room_status_style'}"
              @change="${this._checkboxChanged}"
            />
            ${localize('editor.room_status_style')}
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
          ${(['m15', 'm73', 'm64'] as const).map((pump) => html`
            <label class="editor-checkbox-label">
              <input type="checkbox" .checked="${this._config[`show_pump_${pump}`] !== false}"
                .configValue="${`show_pump_${pump}`}" @change="${this._checkboxChanged}" />
              Pumpe ${pump.toUpperCase()} anzeigen
            </label>
          `)}
        </div>
        ${([
          ['show_dhw', 'Warmwasserspeicher in Hydraulik'],
          ['show_heating_circuit', 'Heizkreis in Hydraulik'],
        ] as const).map(([field, label]) => html`
          <label class="editor-row"><span class="editor-label">${label}</span>
            <select class="editor-select" .value="${this._config[field] === undefined ? 'auto' : String(this._config[field])}"
              @change="${(event: Event) => this._setHydraulicVisibility(field, (event.target as HTMLSelectElement).value)}">
              <option value="auto" ?selected="${this._config[field] === undefined}">Automatisch nach Entitäten</option>
              <option value="true" ?selected="${this._config[field] === true}">Immer anzeigen</option>
              <option value="false" ?selected="${this._config[field] === false}">Ausblenden</option>
            </select>
          </label>
        `)}
        <p class="editor-help-text">Die Hydraulik ist ein vereinfachtes Schema, kein Abbild der tatsächlichen Verrohrung. Fehlende Entitäten beweisen nicht, dass eine Komponente fehlt; die Auswahl kann manuell angepasst werden.</p>

        <div class="editor-section-header">Räume und Reihenfolge</div>
        <p class="editor-help-text">Räume auswählen, umbenennen und mit den Pfeilen sortieren. Änderungen gelten nur für diese Karte.</p>
        ${roomIds.map((id, index) => html`
          <div class="editor-order-row">
            <div class="editor-room">
              <span class="editor-help-text">${id}${this.hass.states[id] ? '' : ' (nicht gefunden)'}</span>
              <input class="editor-input" aria-label="Anzeigename für ${id}" placeholder="${rooms.find((room) => room.entity_id === id)?.name || id}"
                .value="${this._config.room_names?.[id] || ''}" @change="${(event: Event) => this._setRoomName(id, (event.target as HTMLInputElement).value)}" />
            </div>
            <button type="button" aria-label="${id} nach oben" ?disabled="${index === 0}" @click="${() => this._moveRoom(roomIds, index, -1)}">↑</button>
            <button type="button" aria-label="${id} nach unten" ?disabled="${index === roomIds.length - 1}" @click="${() => this._moveRoom(roomIds, index, 1)}">↓</button>
            <button type="button" aria-label="${id} entfernen" @click="${() => this._setRoomIds(roomIds.filter((roomId) => roomId !== id))}">×</button>
          </div>
        `)}
        <div class="editor-order-row">
          <input class="editor-input editor-room" list="idm-room-entities" placeholder="climate.raum oder sensor.raum"
            .value="${this._roomToAdd}" @input="${(event: Event) => { this._roomToAdd = (event.target as HTMLInputElement).value; this._roomError = ''; }}" />
          <datalist id="idm-room-entities">
            ${Object.keys(this.hass.states).filter((id) => id.startsWith('climate.') || id.startsWith('sensor.zonenmodul_raum_')).map((id) => html`<option value="${id}"></option>`)}
          </datalist>
          <button type="button" @click="${() => this._addRoom(roomIds)}">Hinzufügen</button>
        </div>
        ${this._roomError ? html`<p class="editor-error" role="alert">${this._roomError}</p>` : ''}
        <button type="button" @click="${this._resetRooms}">Automatische Raumerkennung wiederherstellen</button>

        <div class="editor-section-header">Energiekacheln unter der Hydraulik</div>
        <p class="editor-help-text">Kacheln ein- oder ausblenden, sortieren und beliebige Entitäten ergänzen. Auch Takte und Laufzeiten sind möglich.</p>
        ${metricOrder.map((key, index) => html`
          <div class="editor-order-row">
            <label class="editor-room"><span>
              <input type="checkbox" .checked="${!this._config.hidden_metrics?.includes(key)}"
                @change="${(event: Event) => this._setTileVisibility('hidden_metrics', key, (event.target as HTMLInputElement).checked)}" />
              ${metricLabels[key]}
            </span>
            ${key.startsWith('entity:') ? html`<input class="editor-input" aria-label="Anzeigename für ${key.slice(7)}"
              placeholder="${key.slice(7)}" .value="${this._config.energy_entities?.find((item) => item.entity === key.slice(7))?.name || ''}"
              @change="${(event: Event) => this._setEnergyName(key.slice(7), (event.target as HTMLInputElement).value)}" />` : ''}
            </label>
            <button type="button" aria-label="${metricLabels[key]} nach oben" ?disabled="${index === 0}" @click="${() => this._moveMetric(metricOrder, index, -1)}">↑</button>
            <button type="button" aria-label="${metricLabels[key]} nach unten" ?disabled="${index === metricOrder.length - 1}" @click="${() => this._moveMetric(metricOrder, index, 1)}">↓</button>
            ${key.startsWith('entity:') ? html`<button type="button" aria-label="${metricLabels[key]} entfernen"
              @click="${() => this._removeEnergyEntity(key.slice(7))}">×</button>` : ''}
          </div>
        `)}
        <div class="editor-order-row">
          <input class="editor-input editor-room" list="idm-energy-entities" placeholder="sensor.takte oder sensor.laufzeit"
            .value="${this._energyToAdd}" @input="${(event: Event) => { this._energyToAdd = (event.target as HTMLInputElement).value; this._energyError = ''; }}" />
          <datalist id="idm-energy-entities">
            ${Object.keys(this.hass.states).map((id) => html`<option value="${id}"></option>`)}
          </datalist>
          <button type="button" @click="${this._addEnergyEntity}">Hinzufügen</button>
        </div>
        ${this._energyError ? html`<p class="editor-error" role="alert">${this._energyError}</p>` : ''}

        <div class="editor-section-header">Kompaktkacheln</div>
        ${compactOrder.map((key, index) => html`
          <div class="editor-order-row">
            <label class="editor-room"><span><input type="checkbox" .checked="${!this._config.hidden_compact?.includes(key)}"
              @change="${(event: Event) => this._setTileVisibility('hidden_compact', key, (event.target as HTMLInputElement).checked)}" /> ${compactLabels[key]}</span></label>
            <button type="button" aria-label="Kompakt ${compactLabels[key]} nach oben" ?disabled="${index === 0}"
              @click="${() => this._moveTile('compact_order', compactOrder, index, -1)}">↑</button>
            <button type="button" aria-label="Kompakt ${compactLabels[key]} nach unten" ?disabled="${index === compactOrder.length - 1}"
              @click="${() => this._moveTile('compact_order', compactOrder, index, 1)}">↓</button>
          </div>
        `)}

        <div class="editor-section-header">Diagnosekacheln</div>
        ${expertOrder.map((key, index) => html`
          <div class="editor-order-row">
            <label class="editor-room"><span><input type="checkbox" .checked="${!this._config.hidden_expert?.includes(key)}"
              @change="${(event: Event) => this._setTileVisibility('hidden_expert', key, (event.target as HTMLInputElement).checked)}" /> ${expertLabels[key]}</span></label>
            <button type="button" aria-label="Diagnose ${expertLabels[key]} nach oben" ?disabled="${index === 0}"
              @click="${() => this._moveTile('expert_order', expertOrder, index, -1)}">↑</button>
            <button type="button" aria-label="Diagnose ${expertLabels[key]} nach unten" ?disabled="${index === expertOrder.length - 1}"
              @click="${() => this._moveTile('expert_order', expertOrder, index, 1)}">↓</button>
          </div>
        `)}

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
          <label class="editor-label">Ventilator (optional)</label>
          <input type="text" class="editor-input" .value="${entities.fan || ''}" .entityKey="${'fan'}"
            @input="${this._entityChanged}" placeholder="sensor.meine_wp_ventilator" />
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

  private _setRoomIds(ids: string[]): void {
    this._config = { ...this._config, room_entities: ids };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _moveRoom(ids: string[], index: number, direction: number): void {
    const next = [...ids];
    [next[index], next[index + direction]] = [next[index + direction], next[index]];
    this._setRoomIds(next);
  }

  private _setRoomName(id: string, value: string): void {
    const names = { ...this._config.room_names };
    if (value.trim()) names[id] = value.trim();
    else delete names[id];
    this._config = { ...this._config, room_names: names };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _addRoom(ids: string[]): void {
    const id = this._roomToAdd.trim();
    if (!/^(climate|sensor)\./.test(id) || !this.hass.states[id]) {
      this._roomError = 'Bitte eine vorhandene climate- oder sensor-Entität auswählen.';
      return;
    }
    if (ids.includes(id)) {
      this._roomError = 'Dieser Raum ist bereits in der Liste.';
      return;
    }
    this._roomToAdd = '';
    this._roomError = '';
    this._setRoomIds([...ids, id]);
  }

  private _resetRooms(): void {
    const { room_entities, ...config } = this._config;
    this._config = config;
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _moveMetric(order: string[], index: number, direction: number): void {
    this._moveTile('metric_order', order, index, direction);
  }

  private _setTileVisibility(field: 'hidden_metrics' | 'hidden_compact' | 'hidden_expert', key: string, visible: boolean): void {
    const hidden = (this._config[field] || []).filter((item) => item !== key);
    if (!visible) hidden.push(key);
    this._config = { ...this._config, [field]: hidden };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _setHydraulicVisibility(field: 'show_dhw' | 'show_heating_circuit', value: string): void {
    const config = { ...this._config };
    if (value === 'auto') delete config[field];
    else config[field] = value === 'true';
    this._config = config;
    fireEvent(this, 'config-changed', { config });
  }

  private _addEnergyEntity(): void {
    const id = this._energyToAdd.trim();
    if (!this.hass.states[id]) {
      this._energyError = 'Bitte eine vorhandene Entität auswählen.';
      return;
    }
    if (this._config.energy_entities?.some((item) => item.entity === id)) {
      this._energyError = 'Diese Entität ist bereits in der Energieleiste.';
      return;
    }
    this._config = { ...this._config, energy_entities: [...(this._config.energy_entities || []), { entity: id }] };
    this._energyToAdd = '';
    this._energyError = '';
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _removeEnergyEntity(id: string): void {
    const key = `entity:${id}`;
    this._config = {
      ...this._config,
      energy_entities: (this._config.energy_entities || []).filter((item) => item.entity !== id),
      metric_order: this._config.metric_order?.filter((item) => item !== key),
      hidden_metrics: this._config.hidden_metrics?.filter((item) => item !== key),
    };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _setEnergyName(id: string, name: string): void {
    this._config = {
      ...this._config,
      energy_entities: (this._config.energy_entities || []).map((item) =>
        item.entity === id ? { ...item, name: name.trim() || undefined } : item),
    };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _moveTile(field: 'metric_order' | 'compact_order' | 'expert_order', order: string[], index: number, direction: number): void {
    const next = [...order];
    [next[index], next[index + direction]] = [next[index + direction], next[index]];
    this._config = { ...this._config, [field]: next };
    fireEvent(this, 'config-changed', { config: this._config });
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
    .editor-order-row { display: flex; align-items: center; gap: 6px; }
    .editor-room { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .editor-order-row button { min-width: 32px; min-height: 36px; cursor: pointer; }
    .editor-error { color: var(--error-color, #b91c1c); margin: 0; }
  `;
}
