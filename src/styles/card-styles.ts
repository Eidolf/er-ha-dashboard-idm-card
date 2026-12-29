import { css } from 'lit';

export const cardStyles = css`
  :host {
    --idm-primary: #0084ff;
    --idm-accent-warm: #ffa500;
    --idm-accent-hot: #ff4d4d;
    --idm-accent-cool: #4da8ff;
    --idm-accent-cold: #00c8ff;
    --idm-bg-glass: rgba(18, 26, 38, 0.75);
    --idm-bg-glass-card: rgba(255, 255, 255, 0.05);
    --idm-border-glass: rgba(255, 255, 255, 0.12);
    --idm-text-primary: var(--primary-text-color, #ffffff);
    --idm-text-secondary: var(--secondary-text-color, rgba(255, 255, 255, 0.65));
    --idm-text-muted: rgba(255, 255, 255, 0.45);
    --idm-success: #10b981;
    --idm-warning: #f59e0b;
    --idm-danger: #ef4444;
    --idm-radius-lg: 16px;
    --idm-radius-md: 12px;
    --idm-radius-sm: 8px;
    --idm-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
    --idm-glow: 0 0 15px rgba(0, 132, 255, 0.5);
    font-family: var(--ha-card-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif);
    display: block;
  }

  ha-card {
    background: var(--ha-card-background, var(--idm-bg-glass));
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--ha-card-border-color, var(--idm-border-glass));
    border-radius: var(--ha-card-border-radius, var(--idm-radius-lg));
    box-shadow: var(--ha-card-box-shadow, var(--idm-shadow));
    color: var(--idm-text-primary);
    overflow: hidden;
    position: relative;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  ha-card[data-theme="dark"] {
    --idm-bg-glass: #101c2a;
    --idm-bg-glass-card: rgba(255, 255, 255, 0.07);
    --ha-card-background: #101c2a;
    --idm-text-primary: #f1f5f9;
    --idm-text-secondary: #b9c9d9;
  }
  ha-card[data-theme="glass"] {
    --ha-card-background: rgba(18, 26, 38, 0.85);
    --idm-text-primary: #f1f5f9;
    --idm-text-secondary: #b9c9d9;
  }
  ha-card[data-theme="light"] {
    --ha-card-background: #f5f8fc;
    --idm-bg-glass-card: rgba(15, 23, 42, 0.06);
    --idm-border-glass: rgba(15, 23, 42, 0.18);
    --idm-text-primary: #17283b;
    --idm-text-secondary: #40546b;
    --idm-text-muted: #526579;
  }
  ha-card[data-theme="light"] .energy-dashboard,
  ha-card[data-theme="light"] .view-tabs { background: rgba(15, 23, 42, 0.06); }
  ha-card[data-theme="light"] .view-tab.active { background: #dce8f4; color: #17283b; }
  ha-card[data-theme="light"] .compact-view .telemetry-row { background: #e6edf5 !important; }

  .card-container {
    container-type: inline-size;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    box-sizing: border-box;
  }

  /* Header Section */
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--idm-border-glass);
  }

  .header-title-group {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .header-icon {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: linear-gradient(135deg, #0084ff 0%, #00d2ff 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 12px rgba(0, 132, 255, 0.6);
  }

  .header-icon svg {
    width: 18px;
    height: 18px;
    fill: #ffffff;
  }

  .header-title {
    font-size: 1.15rem;
    font-weight: 600;
    letter-spacing: 0.3px;
    color: var(--idm-text-primary);
    margin: 0;
  }

  .header-subtitle {
    font-size: 0.75rem;
    color: var(--idm-text-secondary);
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  .status-badge.heating {
    background: rgba(255, 165, 0, 0.15);
    border-color: rgba(255, 165, 0, 0.4);
    color: #ffa500;
    box-shadow: 0 0 10px rgba(255, 165, 0, 0.2);
  }

  .status-badge.cooling {
    background: rgba(0, 200, 255, 0.15);
    border-color: rgba(0, 200, 255, 0.4);
    color: #00c8ff;
    box-shadow: 0 0 10px rgba(0, 200, 255, 0.2);
  }

  .status-badge.dhw {
    background: rgba(255, 77, 77, 0.15);
    border-color: rgba(255, 77, 77, 0.4);
    color: #ff4d4d;
    box-shadow: 0 0 10px rgba(255, 77, 77, 0.2);
  }

  .status-badge.idle {
    background: rgba(16, 185, 129, 0.15);
    border-color: rgba(16, 185, 129, 0.4);
    color: #10b981;
  }

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    animation: pulseDot 1.8s infinite ease-in-out;
  }
  ha-card[data-animations="off"] .status-dot { animation: none; }

  /* View Switcher */
  .view-tabs {
    display: flex;
    background: rgba(0, 0, 0, 0.25);
    border-radius: 8px;
    padding: 2px;
    border: 1px solid var(--idm-border-glass);
  }

  .view-tab {
    padding: 4px 10px;
    font-size: 0.75rem;
    font-weight: 500;
    border-radius: 6px;
    cursor: pointer;
    background: transparent;
    border: none;
    color: var(--idm-text-secondary);
    transition: all 0.2s ease;
  }

  .view-tab:hover {
    color: var(--idm-text-primary);
  }

  .view-tab.active {
    background: rgba(255, 255, 255, 0.15);
    color: #ffffff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  }

  /* Quick Stats Header Bar */
  .quick-stats-bar {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
    gap: 8px;
  }

  .clickable {
    cursor: pointer;
    user-select: none;
    transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), filter 0.15s ease, border-color 0.15s ease;
  }

  .clickable:hover {
    transform: translateY(-2px);
    filter: brightness(1.2);
    border-color: rgba(255, 255, 255, 0.35) !important;
  }

  .clickable:active {
    transform: translateY(0);
    filter: brightness(0.95);
  }

  .svg-clickable {
    cursor: pointer;
    transition: filter 0.2s ease, opacity 0.2s ease;
  }

  .svg-clickable:hover {
    filter: drop-shadow(0 0 10px rgba(0, 200, 255, 0.8)) brightness(1.25);
  }

  .svg-clickable:active {
    opacity: 0.8;
  }

  .stat-pill {
    background: var(--idm-bg-glass-card);
    border: 1px solid var(--idm-border-glass);
    border-radius: var(--idm-radius-md);
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
  }

  .stat-pill .label {
    font-size: 0.7rem;
    color: var(--idm-text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .stat-pill .value-row {
    display: flex;
    align-items: baseline;
    gap: 4px;
    margin-top: 2px;
  }

  .stat-pill .value {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--idm-text-primary);
  }

  .stat-pill .unit {
    font-size: 0.75rem;
    color: var(--idm-text-muted);
  }

  /* Hydraulic SCADA Container */
  .scada-container {
    position: relative;
    width: 100%;
    border-radius: var(--idm-radius-md);
    background: radial-gradient(circle at 50% 50%, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%);
    border: 1px solid var(--idm-border-glass);
    padding: 12px;
    box-sizing: border-box;
    overflow: hidden;
  }

  .scada-svg {
    width: 100%;
    height: auto;
    display: block;
    filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.4));
  }

  .scada-container[data-hydraulic-style="realistic"] {
    background: linear-gradient(145deg, #f3f6f7, #d8e2e8);
    border-color: #b7c8d0;
  }
  .scada-container[data-hydraulic-style="technical"] {
    background-color: #f7fafc;
    background-image: linear-gradient(#e1e9ee 1px, transparent 1px), linear-gradient(90deg, #e1e9ee 1px, transparent 1px);
    background-size: 24px 24px;
    border-color: #c9d8e0;
  }
  .scada-container[data-hydraulic-style="glass"] {
    background: radial-gradient(circle at 50% 35%, #193c50, #101320 80%);
    border-color: #416d80;
  }
  .scada-container[data-hydraulic-style="realistic"] .scada-svg {
    filter: drop-shadow(0 5px 5px rgba(41, 65, 77, 0.22));
  }
  .scada-container[data-hydraulic-style="technical"] .scada-svg {
    filter: none;
  }

  .scada-container:is([data-hydraulic-style="realistic"], [data-hydraulic-style="technical"]) .scada-svg text {
    fill: #263f4e;
  }
  .scada-container:is([data-hydraulic-style="realistic"], [data-hydraulic-style="technical"]) .scada-svg rect[fill^="rgba(0, 0, 0,"] {
    fill: #f1f6f8;
    stroke: #b6c8d1;
  }
  .scada-container:is([data-hydraulic-style="realistic"], [data-hydraulic-style="technical"]) .flow-pipe-bg {
    stroke: #b5c5ce;
    stroke-width: 9;
  }
  .scada-container[data-hydraulic-style="realistic"] :is(#heat-source, #heat-pump-unit, #dhw-tank, #heating-circuit-a) > rect:first-of-type {
    fill: url(#idm-metal);
    stroke: #8ea3ad;
  }
  .scada-container[data-hydraulic-style="realistic"] #heat-pump-unit > g:first-of-type > rect {
    fill: #263943;
  }
  .scada-container[data-hydraulic-style="realistic"] #heat-pump-unit > g:first-of-type > text {
    fill: #f4fafc;
  }
  .scada-container:is([data-hydraulic-style="realistic"], [data-hydraulic-style="glass"]) #heat-pump-unit > g:first-of-type > g text {
    fill: #b7ffe6;
  }
  .scada-container[data-hydraulic-style="realistic"] #heating-circuit-a > rect:nth-of-type(2) {
    fill: #d3dfe4;
  }
  .scada-container[data-hydraulic-style="technical"] :is(#heat-source, #heat-pump-unit, #dhw-tank, #heating-circuit-a) > rect:first-of-type {
    fill: #ffffff;
    stroke: #91aebc;
  }
  .scada-container[data-hydraulic-style="technical"] :is(#heat-pump-unit > g:first-of-type, #heating-circuit-a) > rect {
    fill: #e6f0f5;
    stroke: #aac3ce;
  }
  .scada-container[data-hydraulic-style="glass"] :is(#heat-source, #heat-pump-unit, #heating-circuit-a) > rect:first-of-type {
    fill: url(#idm-glass-panel);
    stroke: #55c5df;
    stroke-opacity: 0.65;
  }
  .scada-container[data-hydraulic-style="glass"] .flow-pipe {
    filter: drop-shadow(0 0 5px currentColor);
  }

  /* SVG Animations & Effects */
  .flow-pipe {
    fill: none;
    stroke-width: 5;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: stroke 0.6s ease;
  }

  .flow-pipe-bg {
    fill: none;
    stroke: rgba(255, 255, 255, 0.08);
    stroke-width: 7;
    stroke-linecap: round;
  }

  .flow-particles {
    fill: none;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-dasharray: 4, 12;
    animation: flowParticles 1.2s linear infinite;
  }

  .flow-particles.reverse {
    animation: flowParticlesReverse 1.2s linear infinite;
  }

  .flow-particles.fast {
    animation-duration: 0.7s;
  }

  .flow-particles.slow {
    animation-duration: 2s;
  }

  @keyframes flowParticles {
    from {
      stroke-dashoffset: 32;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  @keyframes flowParticlesReverse {
    from {
      stroke-dashoffset: 0;
    }
    to {
      stroke-dashoffset: 32;
    }
  }

  /* Rotating Pump Impeller */
  .rotating-pump, .rotating-fan, .rotating-compressor {
    transform-box: fill-box;
    transform-origin: center;
    animation: rotatePump 2s linear infinite;
  }
  .rotating-fan { animation-duration: 1.2s; }
  .rotating-compressor { animation-duration: 1.4s; }

  .pump-glow {
    filter: drop-shadow(0 0 8px rgba(0, 200, 255, 0.8));
  }

  @keyframes rotatePump {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  /* Rotating Compressor */
  .scada-actions { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
  .scada-scroll-hint { display: none; color: var(--idm-text-secondary); font-size: 0.75rem; }
  .action-error { color: #b91c1c; background: #fee2e2; border-radius: 8px; padding: 8px 12px; }
  .dhw-boost {
    min-height: 44px;
    padding: 8px 14px;
    color: var(--idm-text-primary);
    background: rgba(255, 165, 0, 0.15);
    border: 1px solid rgba(255, 165, 0, 0.6);
    border-radius: 8px;
    cursor: pointer;
    font: inherit;
  }

  @container (max-width: 600px) {
    .scada-container { overflow-x: auto; overscroll-behavior-x: contain; }
    .scada-svg { min-width: 760px; }
    .scada-scroll-hint { display: inline; }
  }
  .electric-pulse {
    animation: electricPulse 1.2s ease-in-out infinite;
  }

  @keyframes electricPulse {
    0% {
      opacity: 0.3;
      stroke-width: 2;
    }
    50% {
      opacity: 1;
      stroke-width: 4;
      filter: drop-shadow(0 0 6px #00d2ff);
    }
    100% {
      opacity: 0.3;
      stroke-width: 2;
    }
  }

  /* Heating Rod Glow */
  .heater-glow {
    animation: heaterGlow 1.5s ease-in-out infinite alternate;
  }

  @keyframes heaterGlow {
    0% {
      filter: drop-shadow(0 0 4px rgba(255, 77, 77, 0.5));
      opacity: 0.7;
    }
    100% {
      filter: drop-shadow(0 0 16px rgba(255, 77, 77, 1));
      opacity: 1;
    }
  }

  /* Hot Water Tank Wave Animation */
  .tank-wave {
    animation: waterWave 3s ease-in-out infinite alternate;
  }

  @keyframes waterWave {
    0% {
      transform: translateY(0) scaleY(1);
    }
    100% {
      transform: translateY(-2px) scaleY(1.02);
    }
  }

  @keyframes pulseDot {
    0% {
      transform: scale(0.9);
      opacity: 0.7;
    }
    50% {
      transform: scale(1.3);
      opacity: 1;
    }
    100% {
      transform: scale(0.9);
      opacity: 0.7;
    }
  }

  @property --room-status-angle {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
  }

  @keyframes roomStatusSpin {
    to { --room-status-angle: 360deg; }
  }

  @keyframes roomHeatingPulse {
    0%, 100% { box-shadow: inset 3px 0 #ffa500, 0 0 3px rgba(255, 165, 0, 0.12); }
    50% { box-shadow: inset 3px 0 #ffa500, 0 0 9px rgba(255, 165, 0, 0.3); }
  }

  @keyframes roomReadyWave {
    0%, 100% { background-position: 100% 0, 0 0; }
    50% { background-position: 0 0, 0 0; }
  }

  @keyframes roomReadyBlink {
    0%, 4%, 8%, 100% { box-shadow: 0 0 0 rgba(16, 185, 129, 0); }
    2%, 6% { box-shadow: 0 0 12px rgba(16, 185, 129, 0.55); }
  }

  @keyframes roomFrostShiver {
    0%, 74%, 78%, 82%, 100% { translate: 0 0; }
    75%, 79% { translate: -1px 0; }
    77%, 81% { translate: 1px 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .rotating-pump, .rotating-fan, .rotating-compressor, .flow-particles, .flow-particles.reverse, .heater-glow, .status-dot {
      animation: none;
    }
  }

  /* Room Tiles Section */
  .rooms-section {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .section-title {
    font-size: 0.85rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: var(--idm-text-secondary);
    margin: 0;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .rooms-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 8px;
  }

  .room-tile {
    background: var(--idm-bg-glass-card);
    border: 1px solid var(--idm-border-glass);
    border-radius: var(--idm-radius-md);
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .room-tile:hover {
    transform: translateY(-2px);
    border-color: rgba(255, 255, 255, 0.25);
  }

  .room-tile.heating {
    border-left: 3px solid var(--idm-accent-warm);
    background: linear-gradient(135deg, rgba(255, 165, 0, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);
  }

  .room-tile.cooling {
    border-left: 3px solid var(--idm-accent-cold);
    background: linear-gradient(135deg, rgba(0, 200, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);
  }

  .room-tile.idle {
    border-left: 3px solid rgba(255, 255, 255, 0.2);
  }

  .room-tile:not(.status-advanced).off {
    opacity: 0.58;
  }

  .room-tile:not(.status-advanced).heating {
    animation: roomHeatingPulse 3s ease-in-out infinite;
  }

  .room-tile:not(.status-advanced).idle {
    background:
      linear-gradient(110deg, transparent 20%, rgba(16, 185, 129, 0.08) 40%, rgba(16, 185, 129, 0.16) 50%, rgba(16, 185, 129, 0.08) 60%, transparent 80%),
      var(--idm-bg-glass-card);
    background-size: 220% 100%, auto;
    animation: roomReadyWave 7s ease-in-out infinite;
  }

  .room-tile.status-advanced {
    border-color: transparent;
  }

  .room-tile.status-advanced::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 0;
    padding: 2px;
    border-radius: inherit;
    background: conic-gradient(
      from var(--room-status-angle),
      var(--room-status-color) 0deg 150deg,
      #ffffff 155deg 165deg,
      var(--room-status-color) 180deg 330deg,
      #ffffff 335deg 345deg,
      transparent 350deg
    );
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
    animation: roomStatusSpin 5s linear infinite;
  }

  .room-tile > * {
    position: relative;
    z-index: 1;
  }

  .room-tile.status-advanced.heating {
    --room-status-color: #ef4444;
    background: rgba(239, 68, 68, 0.07);
  }

  .room-tile.status-advanced.idle {
    --room-status-color: #10b981;
    background: rgba(16, 185, 129, 0.07);
    animation: roomReadyBlink 8s ease-in-out infinite;
  }

  .room-tile.status-advanced.off {
    --room-status-color: #3b82f6;
    background: rgba(59, 130, 246, 0.07);
    animation: roomFrostShiver 8s step-end infinite;
  }

  .room-tile.status-advanced.cooling {
    border-left-color: var(--idm-accent-cold);
  }

  .room-tile.status-advanced.cooling::before {
    display: none;
  }

  ha-card[data-animations="off"] .room-tile.heating,
  ha-card[data-animations="off"] .room-tile.idle,
  ha-card[data-animations="off"] .room-tile.status-advanced.off,
  ha-card[data-animations="off"] .room-tile.status-advanced::before {
    animation: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .room-tile,
    .room-tile::before {
      animation: none !important;
    }
  }

  .room-name {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--idm-text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .room-temp-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }

  .room-temp {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--idm-text-primary);
  }

  .room-target {
    font-size: 0.75rem;
    color: var(--idm-text-muted);
  }

  .room-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.7rem;
    color: var(--idm-text-secondary);
    margin-top: 4px;
    padding-top: 4px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }

  .room-humidity {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 0.72rem;
    font-weight: 600;
    color: #38bdf8;
    background: rgba(56, 189, 248, 0.12);
    padding: 1px 5px;
    border-radius: 4px;
    border: 1px solid rgba(56, 189, 248, 0.25);
  }

  .room-mode-tag {
    font-size: 0.65rem;
    text-transform: capitalize;
    font-weight: 500;
  }

  /* Energy Bar & KPIs */
  .energy-dashboard {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
    gap: 8px;
    background: rgba(0, 0, 0, 0.2);
    border-radius: var(--idm-radius-md);
    padding: 10px;
    border: 1px solid var(--idm-border-glass);
  }

  .energy-kpi {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .energy-kpi .kpi-label {
    font-size: 0.65rem;
    color: var(--idm-text-muted);
    text-transform: uppercase;
  }

  .energy-kpi .kpi-value {
    font-size: 1rem;
    font-weight: 700;
    color: var(--idm-text-primary);
    margin-top: 2px;
  }

  /* Compact View */
  .compact-view {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .compact-main-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }

  .compact-temps {
    display: flex;
    gap: 16px;
  }

  .temp-gauge-item {
    display: flex;
    flex-direction: column;
  }

  /* Expert View Grid */
  .expert-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 12px;
  }

  .expert-card {
    background: var(--idm-bg-glass-card);
    border: 1px solid var(--idm-border-glass);
    border-radius: var(--idm-radius-md);
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .expert-card-title {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--idm-accent-cool);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding-bottom: 4px;
    display: flex;
    justify-content: space-between;
  }

  .telemetry-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.75rem;
    padding: 2px 0;
  }

  .telemetry-label {
    color: var(--idm-text-secondary);
  }

  .telemetry-value {
    font-weight: 600;
    color: var(--idm-text-primary);
  }

  /* Responsive Adjustments */
  @media (max-width: 600px) {
    .card-container {
      padding: 12px;
      gap: 12px;
    }
    .header-title {
      font-size: 1rem;
    }
    .rooms-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`;
