import { html, TemplateResult } from 'lit';
import { HomeAssistant } from 'custom-card-helpers';
import { RoomZoneState } from '../types';
import { localize } from '../localize/localize';

export function renderRoomsGrid(
  rooms: RoomZoneState[],
  hass: HomeAssistant,
  onRoomClick?: (entityId: string) => void
): TemplateResult {
  if (!rooms || rooms.length === 0) {
    return html``;
  }

  return html`
    <div class="rooms-section">
      <div class="section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 4.5l6 5.4V18h-3v-4H9v4H6v-5.1l6-5.4z" />
        </svg>
        ${localize('sections.zones')} (${rooms.length})
      </div>

      <div class="rooms-grid">
        ${rooms.map((room) => {
          const currentStr = room.current_temp !== undefined ? `${room.current_temp.toFixed(1)}°` : '--';
          const targetStr = room.target_temp !== undefined ? `Soll: ${room.target_temp.toFixed(1)}°` : '';
          const humStr = room.humidity !== undefined ? `${room.humidity.toFixed(0)}%` : '';

          const tileClass = `room-tile ${room.status_color || 'idle'}`;

          return html`
            <div
              class="${tileClass}"
              style="cursor: pointer;"
              @click="${() => onRoomClick && onRoomClick(room.entity_id)}"
              title="${room.name}"
            >
              <div class="room-name">${room.name}</div>
              <div class="room-temp-row">
                <span class="room-temp">${currentStr}</span>
                <span class="room-target">${targetStr}</span>
              </div>
              <div class="room-footer">
                <span>${humStr}</span>
                <span style="text-transform: capitalize; font-size: 0.65rem;">
                  ${room.action === 'heating' ? '♨ Heizen' : room.action === 'cooling' ? '❄ Kühlen' : 'Bereit'}
                </span>
              </div>
            </div>
          `;
        })}
      </div>
    </div>
  `;
}
