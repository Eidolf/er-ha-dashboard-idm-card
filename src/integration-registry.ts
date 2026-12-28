import type { HomeAssistant } from 'custom-card-helpers';

export interface IntegrationEntity {
  entity_id: string;
  config_entry_id: string | null;
  device_id: string | null;
  disabled_by: string | null;
  original_name?: string | null;
  translation_key?: string | null;
  unique_id?: string;
}

export interface IntegrationEntry {
  entry_id: string;
  title: string;
}

export class IntegrationRegistry {
  public entities?: IntegrationEntity[];
  public error = '';
  private hass?: HomeAssistant;
  private entryId = '';
  private generation = 0;
  private unsubscribe?: () => void;
  private readyListener?: () => void;

  constructor(private readonly changed: () => void) {}

  public update(hass: HomeAssistant, entryId?: string): void {
    const id = entryId?.trim() || '';
    if (this.hass?.connection === hass.connection && this.entryId === id) return;
    this.disconnect();
    this.hass = hass;
    this.entryId = id;
    if (id) void this.start();
  }

  public retry(): void {
    if (!this.hass || !this.entryId) return;
    const hass = this.hass;
    const id = this.entryId;
    this.disconnect();
    this.update(hass, id);
    this.changed();
  }

  public disconnect(): void {
    this.generation++;
    if (this.readyListener) this.hass?.connection.removeEventListener('ready', this.readyListener);
    this.readyListener = undefined;
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.hass = undefined;
    this.entryId = '';
    this.entities = undefined;
    this.error = '';
  }

  private async start(): Promise<void> {
    const hass = this.hass!;
    const generation = this.generation;
    this.readyListener = () => {
      if (this.unsubscribe) void this.load(generation);
    };
    hass.connection.addEventListener('ready', this.readyListener);
    try {
      const unsubscribe = await hass.connection.subscribeEvents(
        () => { void this.load(generation); }, 'entity_registry_updated'
      );
      if (generation !== this.generation) {
        unsubscribe();
        return;
      }
      this.unsubscribe = unsubscribe;
      await this.load(generation);
    } catch (error) {
      if (generation !== this.generation) return;
      console.error('IDM entity registry subscription failed:', error);
      this.error = 'Das Entitätsregister konnte nicht abonniert werden.';
      this.changed();
    }
  }

  private async load(generation: number): Promise<void> {
    const hass = this.hass!;
    const entryId = this.entryId;
    const request = ++this.loadSequence;
    try {
      const entries = await hass.callWS<IntegrationEntity[]>({ type: 'config/entity_registry/list' });
      if (generation !== this.generation || request !== this.loadSequence) return;
      this.entities = entries.filter((entry) => entry.config_entry_id === entryId && !entry.disabled_by);
      this.error = '';
    } catch (error) {
      if (generation !== this.generation || request !== this.loadSequence) return;
      console.error('IDM entity registry lookup failed:', error);
      this.entities = undefined;
      this.error = 'Das Entitätsregister konnte nicht geladen werden.';
    }
    this.changed();
  }

  private loadSequence = 0;
}
