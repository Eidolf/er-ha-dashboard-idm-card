import { html, svg, TemplateResult } from 'lit';
import { DiscoveredSystemData, IdmCardConfig } from '../types';
import { localize } from '../localize/localize';
import { formatNumber } from '../format-number';

export function renderScadaHydraulics(
  data: DiscoveredSystemData,
  config: IdmCardConfig,
  onEntityClick: (entityId?: string) => void,
  onToggleEntity?: (entityId?: string) => void
): TemplateResult {
  const animEnabled = config.show_animation !== false;
  const flowClass = animEnabled && (data.pumpChargeM73.active || data.compressorActive)
    ? `flow-particles ${config.flow_speed || 'normal'}` : '';

  const compressorActive = data.compressorActive;
  const pumpSourceActive = data.pumpSourceM15.active;
  const pumpChargeActive = data.pumpChargeM73.active;
  const pumpCircActive = data.pumpCirculationM64.active;
  const heaterActive = data.electricHeaterActive;
  const showDhw = config.show_dhw ?? !!(
    data.entityIds.dhwTempTop || data.entityIds.dhwTempBottom || data.entityIds.dhwTargetTemp ||
    data.entityIds.dhwRequest || data.entityIds.dhwMode || data.entityIds.dhwBoost ||
    data.entityIds.pumpChargeM73 || data.entityIds.pumpCirculationM64
  );
  const showHeatingCircuit = config.show_heating_circuit ?? !!(
    data.entityIds.hkAFlow || data.entityIds.hkATargetFlow || data.entityIds.hkARoomTemp ||
    data.entityIds.hkAMode || data.entityIds.flowTemp || data.entityIds.heatRequest
  );

  // Temperature strings
  const outdoorStr = data.outdoorTemp !== undefined ? `${data.outdoorTemp.toFixed(1)}°C` : '--';
  const flowStr = data.flowTemp !== undefined ? `${data.flowTemp.toFixed(1)}°C` : '--';
  const returnStr = data.returnTemp !== undefined ? `${data.returnTemp.toFixed(1)}°C` : '--';
  const dhwTopStr = data.dhwTempTop !== undefined ? `${data.dhwTempTop.toFixed(1)}°C` : '--';
  const dhwBottomStr = data.dhwTempBottom !== undefined ? `${data.dhwTempBottom.toFixed(1)}°C` : '--';
  const hkAFlowStr = data.hkA.flowTemp !== undefined ? `${data.hkA.flowTemp.toFixed(1)}°C` : '--';
  const hkATargetStr = data.hkA.targetFlow !== undefined ? `${data.hkA.targetFlow.toFixed(1)}°C` : '--';
  const powerStr = data.thermalPower !== undefined ? `${data.thermalPower.toFixed(1)} kW` : '--';
  const copStr = data.copCurrent !== undefined ? data.copCurrent.toFixed(2) : '--';
  const heaterPowerStr = data.electricHeaterPower !== undefined ? `${formatNumber(data.electricHeaterPower)} W` : '--';

  return html`
    <div class="scada-container" data-hydraulic-style="${config.hydraulic_style || 'classic'}">
      <svg class="scada-svg" viewBox="0 0 920 480" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <!-- Gradients -->
          <linearGradient id="dhwTankGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${data.dhwColorTop}" stop-opacity="0.85" />
            <stop offset="60%" stop-color="${data.dhwColorBottom}" stop-opacity="0.7" />
            <stop offset="100%" stop-color="#1e293b" stop-opacity="0.9" />
          </linearGradient>

          <linearGradient id="hpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(30, 41, 59, 0.85)" />
            <stop offset="100%" stop-color="rgba(15, 23, 42, 0.95)" />
          </linearGradient>

          <linearGradient id="sourceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(0, 200, 255, 0.15)" />
            <stop offset="100%" stop-color="rgba(0, 132, 255, 0.05)" />
          </linearGradient>

          <linearGradient id="idm-metal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#b9c5cb" />
            <stop offset="20%" stop-color="#f8fafb" />
            <stop offset="75%" stop-color="#e4eaed" />
            <stop offset="100%" stop-color="#aebdc5" />
          </linearGradient>
          <linearGradient id="idm-metal-side" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#aab8bf" />
            <stop offset="100%" stop-color="#6e808a" />
          </linearGradient>
          <linearGradient id="idm-glass-panel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#29485c" stop-opacity="0.9" />
            <stop offset="100%" stop-color="#142334" stop-opacity="0.95" />
          </linearGradient>

          <!-- Glow Filters -->
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="glow-orange" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <!-- Background grid subtle styling -->
        <rect x="0" y="0" width="920" height="480" fill="none" rx="16" />

        <!-- ========================================== -->
        <!-- 1. LEFT: HEAT SOURCE (Air / Ground Source) -->
        <!-- ========================================== -->
        <g id="heat-source" transform="translate(40, 140)">
          ${config.hydraulic_style === 'realistic' ? svg`
            <path d="M 4 0 L 16 -9 H 128 L 120 0 Z" fill="#f8fafb" stroke="#adbdc5" pointer-events="none" />
            <path d="M 120 0 L 128 -9 V 170 L 120 180 Z" fill="url(#idm-metal-side)" stroke="#8699a2" pointer-events="none" />
          ` : ''}
          <!-- Source Chassis -->
          <rect
            x="0"
            y="0"
            width="120"
            height="180"
            rx="14"
            fill="url(#sourceGrad)"
            stroke="rgba(0, 200, 255, 0.3)"
            stroke-width="1.5"
            class="svg-clickable"
            @click="${() => onEntityClick(data.entityIds.outdoorTemp)}"
          />
          <text x="60" y="24" text-anchor="middle" fill="#00c8ff" font-size="11" font-weight="700" letter-spacing="0.5">
            WÄRMEQUELLE
          </text>
          <text x="60" y="40" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="9">
            LUFT / SOLE
          </text>

          <!-- Fan / Ground Evaporator Animated Symbol -->
          <g transform="translate(60, 95)" class="svg-clickable" @click="${() => onEntityClick(data.entityIds.fan || data.entityIds.outdoorTemp)}">
            <circle cx="0" cy="0" r="28" fill="rgba(0, 0, 0, 0.3)" stroke="rgba(0, 200, 255, 0.4)" stroke-width="2" />
            ${data.entityIds.pumpSourceM15 && !data.entityIds.fan ? svg`
              <path d="M-20,-18 H8 Q20,-18 20,-10 Q20,-2 8,-2 H-8 Q-20,-2 -20,6 Q-20,14 -8,14 H20"
                fill="none" stroke="#00c8ff" stroke-width="4" stroke-linecap="round" />
            ` : svg`<g class="${data.fanActive && animEnabled ? 'rotating-fan' : ''}">
              <path d="M0,-3 C-10,-9 -11,-22 -3,-23 C5,-24 7,-15 3,-4 Z" fill="#00c8ff" opacity="0.85" />
              <path d="M3,0 C9,-10 22,-11 23,-3 C24,5 15,7 4,3 Z" fill="#00c8ff" opacity="0.85" />
              <path d="M0,3 C10,9 11,22 3,23 C-5,24 -7,15 -3,4 Z" fill="#00c8ff" opacity="0.85" />
              <path d="M-3,0 C-9,10 -22,11 -23,3 C-24,-5 -15,-7 -4,-3 Z" fill="#00c8ff" opacity="0.85" />
              <circle cx="0" cy="0" r="6" fill="#ffffff" />
            </g>`}
            <title>${data.entityIds.pumpSourceM15 && !data.entityIds.fan ? 'Wärmequelle mit Quellenpumpe' : data.fanInferred ? 'Ventilatorstatus aus Verdichterbetrieb abgeleitet' : 'Ventilator'}</title>
          </g>

          <!-- Outdoor Temperature Badge -->
          <g
            class="svg-clickable"
            transform="translate(15, 142)"
            @click="${() => onEntityClick(data.entityIds.outdoorTemp)}"
          >
            <rect x="0" y="0" width="90" height="26" rx="6" fill="rgba(0, 0, 0, 0.5)" stroke="rgba(0, 200, 255, 0.4)" />
            <text x="45" y="17" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">
              ${outdoorStr}
            </text>
          </g>
        </g>

        <!-- Source Pipes (Connecting Heat Source <-> HP) -->
        <!-- Source Inflow (Suction / Ambient air into HP, Left -> Right: x=160 -> x=260) -->
        <path d="M 160 190 L 260 190" class="flow-pipe-bg" />
        <path d="M 160 190 L 260 190" class="flow-pipe" stroke="#00c8ff" />
        <path d="M 160 190 L 260 190" class="${(pumpSourceActive || (!data.entityIds.pumpSourceM15 && data.fanActive)) && animEnabled ? 'flow-particles' : ''}" stroke="#ffffff" />
        <!-- Direction Arrow Left -> Right -->
        <polygon points="210,186 218,190 210,194" fill="#00c8ff" opacity="0.9" />

        <!-- Source Outflow (Exhaust / Return air from HP, Right -> Left: x=260 -> x=160) -->
        <path d="M 260 270 L 160 270" class="flow-pipe-bg" />
        <path d="M 260 270 L 160 270" class="flow-pipe" stroke="#0084ff" />
        <path d="M 260 270 L 160 270" class="${(pumpSourceActive || (!data.entityIds.pumpSourceM15 && data.fanActive)) && animEnabled ? 'flow-particles' : ''}" stroke="#ffffff" />
        <!-- Direction Arrow Right -> Left -->
        <polygon points="210,266 202,270 210,274" fill="#0084ff" opacity="0.9" />

        <!-- Pump M15 (Source Pump) on return line -->
        ${config.show_pump_m15 !== false && data.entityIds.pumpSourceM15 ? svg`<g
          id="pump-m15"
          class="svg-clickable"
          transform="translate(195, 270)"
          @click="${() => onEntityClick(data.entityIds.pumpSourceM15)}"
        >
          <circle cx="0" cy="0" r="13" fill="#0f172a" stroke="${pumpSourceActive ? '#00c8ff' : 'rgba(255, 255, 255, 0.2)'}" stroke-width="1.5" class="${pumpSourceActive ? 'pump-glow' : ''}" />
          <g class="${pumpSourceActive && animEnabled ? 'rotating-pump' : ''}">
            <path d="M-6,0 L6,0 M0,-6 L0,6" stroke="${pumpSourceActive ? '#00c8ff' : '#64748b'}" stroke-width="2" stroke-linecap="round" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
          <text x="0" y="22" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="7" font-weight="600">M15</text>
        </g>` : ''}


        <!-- ========================================== -->
        <!-- 2. CENTER: HEAT PUMP HOUSING              -->
        <!-- ========================================== -->
        <g id="heat-pump-unit" transform="translate(260, 110)">
          ${config.hydraulic_style === 'realistic' ? svg`
            <path d="M 4 0 L 18 -10 H 272 L 260 0 Z" fill="#f8fafb" stroke="#adbdc5" pointer-events="none" />
            <path d="M 260 0 L 272 -10 V 228 L 260 240 Z" fill="url(#idm-metal-side)" stroke="#8699a2" pointer-events="none" />
          ` : ''}
          <!-- Main Chassis -->
          <rect
            x="0"
            y="0"
            width="260"
            height="240"
            rx="16"
            fill="url(#hpGrad)"
            stroke="rgba(0, 132, 255, 0.3)"
            stroke-width="2"
            class="svg-clickable"
            @click="${() => onEntityClick(data.entityIds.operatingMode)}"
          />

          ${config.hydraulic_style === 'realistic' ? svg`
            <path d="M 16 194 H 244" stroke="#b4c3ca" stroke-width="1" pointer-events="none" />
            <rect x="6" y="7" width="4" height="18" rx="2" fill="#e8753d" pointer-events="none" />
          ` : ''}

          <!-- Title Bar with Interactive Operating Mode Selector -->
          <g
            class="svg-clickable"
            @click="${() => onEntityClick(data.entityIds.operatingMode)}"
            title="Systembetriebsart ändern"
          >
            <rect
              x="0"
              y="0"
              width="260"
              height="32"
              rx="16"
              fill="rgba(0, 132, 255, 0.15)"
            />
            <text x="14" y="21" fill="#ffffff" font-size="11" font-weight="700" letter-spacing="0.5">
              IDM WÄRMEPUMPE
            </text>

            <!-- Mode Selector Pill -->
            <g transform="translate(142, 6)">
              <rect x="0" y="0" width="108" height="20" rx="10" fill="rgba(16, 185, 129, 0.18)" stroke="rgba(16, 185, 129, 0.6)" stroke-width="1" />
              <text x="54" y="14" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700" letter-spacing="0.2">
                ${(data.operatingMode || 'AUTO').toUpperCase().slice(0, 12)} ▾
              </text>
            </g>
          </g>

          <!-- ========================================== -->
          <!-- TOP ROW: Thermodynamic KPIs (Above Cycle) -->
          <!-- ========================================== -->
          ${data.entityIds.copCurrent ? svg`<g
            class="svg-clickable"
            transform="translate(15, 38)"
            @click="${() => onEntityClick(data.entityIds.copCurrent)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">COP</text>
            <text x="55" y="23" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">${copStr}</text>
          </g>` : ''}

          <g
            class="svg-clickable"
            transform="translate(135, 38)"
            @click="${() => onEntityClick(data.entityIds.thermalPower)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">TH. LEISTUNG</text>
            <text x="55" y="23" text-anchor="middle" fill="#ffa500" font-size="11" font-weight="700">${powerStr}</text>
          </g>

          <!-- ========================================== -->
          <!-- MIDDLE: Refrigerant Cycle Schematic       -->
          <!-- ========================================== -->
          <!-- Evaporator Coil Left -->
          <path d="M 25 80 L 25 170" stroke="#00c8ff" stroke-width="6" stroke-dasharray="6,4" stroke-linecap="round" />
          <text x="25" y="186" text-anchor="middle" fill="rgba(255, 255, 255, 0.5)" font-size="8">Verdampfer</text>

          <!-- Condenser Coil Right -->
          <path d="M 235 80 L 235 170" stroke="${data.flowTempColor}" stroke-width="6" stroke-dasharray="6,4" stroke-linecap="round" />
          <text x="235" y="186" text-anchor="middle" fill="rgba(255, 255, 255, 0.5)" font-size="8">Kondensator</text>

          <!-- Internal Circuit Lines -->
          <path d="M 25 80 Q 130 70 130 92" fill="none" stroke="#00c8ff" stroke-width="2.5" />
          <path d="M 130 144 Q 130 70 235 80" fill="none" stroke="${data.flowTempColor}" stroke-width="2.5" />
          <path d="M 235 170 Q 130 188 130 174" fill="none" stroke="${data.returnTempColor}" stroke-width="2.5" />
          <path d="M 130 174 Q 130 188 25 170" fill="none" stroke="#00c8ff" stroke-width="2.5" />

          <!-- COMPRESSOR (Verdichter 1) Center Element -->
          <g
            id="compressor-symbol"
            class="svg-clickable"
            transform="translate(130, 118)"
            @click="${() => onEntityClick(data.entityIds.compressor)}"
          >
            <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="${compressorActive ? '#00d2ff' : 'rgba(255, 255, 255, 0.2)'}" stroke-width="2" class="${compressorActive ? 'pump-glow' : ''}" />
            <g class="${compressorActive && animEnabled ? 'rotating-compressor' : ''}">
              <path d="M0,0 Q-9,-11 -16,0 Q-9,11 0,0" fill="${compressorActive ? '#00d2ff' : '#64748b'}" opacity="0.8" />
              <path d="M0,0 Q9,-11 16,0 Q9,11 0,0" fill="${compressorActive ? '#00d2ff' : '#64748b'}" opacity="0.8" />
              <circle cx="0" cy="0" r="3.5" fill="#ffffff" />
            </g>
            <text x="0" y="32" text-anchor="middle" fill="${compressorActive ? '#00d2ff' : 'rgba(255, 255, 255, 0.6)'}" font-size="8.5" font-weight="700">
              VERDICHTER ${compressorActive ? 'AN' : 'AUS'}
            </text>
          </g>

          <!-- Expansion Valve -->
          <polygon points="124,168 136,168 130,176" fill="#94a3b8" />
          <polygon points="124,176 136,176 130,168" fill="#94a3b8" />

          <!-- ========================================== -->
          <!-- BOTTOM ROW: Electrical & PV KPIs (Below)  -->
          <!-- ========================================== -->
          <g
            class="svg-clickable"
            transform="translate(15, 202)"
            @click="${() => onEntityClick(data.entityIds.electricalPower || data.entityIds.thermalPower || data.entityIds.compressor)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">EL. AUFNAHME</text>
            <text x="55" y="23" text-anchor="middle" fill="#00d2ff" font-size="11" font-weight="700">${data.electricalPower !== undefined ? `${data.electricalPower.toFixed(2)} kW` : '--'}</text>
          </g>

          ${config.show_pv !== false ? svg`<g
            class="svg-clickable"
            transform="translate(135, 202)"
            @click="${() => onEntityClick(data.entityIds.pvProduction || data.entityIds.pvSurplus)}"
          >
            <rect x="0" y="0" width="110" height="28" rx="6" fill="rgba(0, 0, 0, 0.45)" stroke="rgba(255, 255, 255, 0.08)" />
            <text x="55" y="10" text-anchor="middle" fill="rgba(255, 255, 255, 0.6)" font-size="8">${data.pvProduction !== undefined ? 'PV PRODUKTION' : 'PV ÜBERSCHUSS'}</text>
            <text x="55" y="23" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">${data.pvProduction !== undefined ? `${data.pvProduction.toFixed(1)} kW` : (data.pvSurplus !== undefined ? `${data.pvSurplus.toFixed(1)} kW` : '--')}</text>
          </g>` : ''}
        </g>


        <!-- ========================================== -->
        <!-- 3. TOP: DOMESTIC HOT WATER (DHW) TANK      -->
        <!-- ========================================== -->
        ${showDhw ? svg`<g id="dhw-tank" transform="translate(320, 10)">
          <!-- Cylinder Body -->
          <rect
            x="0"
            y="0"
            width="140"
            height="80"
            rx="14"
            fill="url(#dhwTankGrad)"
            stroke="rgba(255, 255, 255, 0.2)"
            stroke-width="1.5"
            class="svg-clickable"
            @click="${() => onEntityClick(data.entityIds.dhwRequest || data.entityIds.dhwMode)}"
          />

          <!-- DHW Title -->
          <text x="70" y="15" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700" letter-spacing="0.5">
            WARMWASSER
          </text>

          <!-- Top Temperature Gauge -->
          <g
            class="svg-clickable"
            @click="${() => onEntityClick(data.entityIds.dhwTempTop)}"
          >
            <circle cx="22" cy="34" r="3.5" fill="${data.dhwColorTop}" />
            <text x="30" y="38" fill="#ffffff" font-size="11" font-weight="700">${dhwTopStr}</text>
            <text x="30" y="27" fill="rgba(255, 255, 255, 0.5)" font-size="7">OBEN</text>
          </g>

          <!-- Bottom Temperature Gauge -->
          <g
            class="svg-clickable"
            @click="${() => onEntityClick(data.entityIds.dhwTempBottom)}"
          >
            <circle cx="85" cy="34" r="3.5" fill="${data.dhwColorBottom}" />
            <text x="93" y="38" fill="#ffffff" font-size="11" font-weight="700">${dhwBottomStr}</text>
            <text x="93" y="27" fill="rgba(255, 255, 255, 0.5)" font-size="7">UNTEN</text>
          </g>

          <text x="70" y="65" text-anchor="middle" fill="rgba(255, 255, 255, 0.7)" font-size="9">
            ${data.dhwRequest ? 'LADUNG AKTIV' : 'SPEICHER'}
          </text>
        </g>

        <!-- DHW Connecting Pipes & Pump M73 -->
        <!-- DHW Feed Pipe (HP -> DHW, upwards from y=110 to y=90) -->
        <path d="M 390 110 L 390 90" class="flow-pipe-bg" />
        <path d="M 390 110 L 390 90" class="flow-pipe" stroke="${data.dhwColorTop}" />
        <path d="M 390 110 L 390 90" class="${data.dhwRequest && animEnabled ? 'flow-particles' : ''}" stroke="#ffffff" />
        ${data.dhwRequest
          ? svg`<polygon points="386,100 390,92 394,100" fill="${data.dhwColorTop}" />`
          : ''}

        <!-- Pump M73 (Charge Pump) -->
        ${config.show_pump_m73 !== false && data.entityIds.pumpChargeM73 ? svg`<g
          id="pump-m73"
          class="svg-clickable"
          transform="translate(390, 100)"
          @click="${() => onEntityClick(data.entityIds.pumpChargeM73)}"
        >
          <circle cx="0" cy="0" r="8" fill="#1e293b" stroke="${pumpChargeActive ? '#ffa500' : 'rgba(255, 255, 255, 0.2)'}" stroke-width="1.5" class="${pumpChargeActive ? 'pump-glow' : ''}" />
          <g class="${pumpChargeActive && animEnabled ? 'rotating-pump' : ''}">
            <path d="M-4,0 L4,0 M0,-4 L0,4" stroke="${pumpChargeActive ? '#ffa500' : '#94a3b8'}" stroke-width="2" stroke-linecap="round" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
          <text x="12" y="3" fill="${pumpChargeActive ? '#ffa500' : 'rgba(255, 255, 255, 0.6)'}" font-size="8" font-weight="600">M73</text>
        </g>` : ''}
        ${config.show_pump_m64 !== false && data.entityIds.pumpCirculationM64 ? svg`<g
          id="pump-m64" class="svg-clickable" transform="translate(480, 52)"
          @click="${() => onEntityClick(data.entityIds.pumpCirculationM64)}">
          <circle cx="0" cy="0" r="12" fill="#1e293b" stroke="${pumpCircActive ? '#00c8ff' : 'rgba(255, 255, 255, 0.2)'}" stroke-width="1.5" />
          <g class="${pumpCircActive && animEnabled ? 'rotating-pump' : ''}">
            <path d="M-5,0 L5,0 M0,-5 L0,5" stroke="${pumpCircActive ? '#00c8ff' : '#94a3b8'}" stroke-width="1.8" stroke-linecap="round" />
          </g>
          <text x="18" y="4" fill="rgba(255, 255, 255, 0.7)" font-size="8" font-weight="600">Zirkulation M64</text>
        </g>` : ''}` : ''}


        <!-- ========================================== -->
        <!-- 4. BOTTOM: ELECTRICAL & SOLAR / HEATING ROD-->
        <!-- ========================================== -->
        <!-- Electric Immersion Heater (E-Heizstab) -->
        <g
          id="heating-rod"
          class="svg-clickable"
          transform="translate(320, 365)"
          @click="${() => onEntityClick(data.entityIds.electricHeater)}"
        >
          <rect x="0" y="0" width="140" height="50" rx="8" fill="rgba(0, 0, 0, 0.35)" stroke="${heaterActive ? '#ff4d4d' : 'rgba(255, 255, 255, 0.1)'}" stroke-width="1.5" class="${heaterActive && animEnabled ? 'heater-glow' : ''}" />
          <text x="70" y="16" text-anchor="middle" fill="${heaterActive ? '#ff4d4d' : 'rgba(255, 255, 255, 0.7)'}" font-size="9" font-weight="700">
            E-HEIZSTAB ${heaterActive ? 'AKTIV' : ''}
          </text>
          <!-- Heating element zigzag -->
          <path d="M 20 32 L 35 25 L 50 35 L 65 25 L 80 35 L 95 25 L 110 32" fill="none" stroke="${heaterActive ? '#ff4d4d' : '#64748b'}" stroke-width="2.5" stroke-linecap="round" />
          <text x="70" y="44" text-anchor="middle" fill="${heaterActive ? '#ffa500' : 'rgba(255, 255, 255, 0.5)'}" font-size="8" font-weight="600">${heaterPowerStr}</text>
        </g>

        <!-- PV & Battery Badges -->
        ${config.show_pv !== false && data.pvSurplus !== undefined
          ? svg`
              <g
                id="pv-indicator"
                class="svg-clickable"
                transform="translate(160, 365)"
                @click="${() => onEntityClick(data.entityIds.pvSurplus)}"
              >
                <rect x="0" y="0" width="140" height="50" rx="8" fill="rgba(0, 0, 0, 0.35)" stroke="rgba(245, 158, 11, 0.3)" stroke-width="1.5" />
                <text x="70" y="16" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">PV-ÜBERSCHUSS</text>
                <text x="70" y="38" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">${data.pvSurplus.toFixed(1)} kW</text>
              </g>
            `
          : ''}

        ${config.show_battery !== false && data.batterySoc !== undefined
          ? svg`
              <g
                id="battery-indicator"
                class="svg-clickable"
                transform="translate(480, 365)"
                @click="${() => onEntityClick(data.entityIds.batterySoc)}"
              >
                <rect x="0" y="0" width="120" height="50" rx="8" fill="rgba(0, 0, 0, 0.35)" stroke="rgba(16, 185, 129, 0.3)" stroke-width="1.5" />
                <text x="60" y="16" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700">BATTERIE</text>
                <text x="60" y="38" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">${data.batterySoc.toFixed(0)} %</text>
              </g>
            `
          : ''}


        <!-- ========================================== -->
        <!-- 5. RIGHT: HEATING CIRCUITS (HK A, HK B)   -->
        <!-- ========================================== -->
        <!-- Supply (Vorlauf) Main Pipe: Left -> Right into HK Station (x=520 -> x=680) -->
        ${showHeatingCircuit ? svg`<path d="M 520 160 L 680 160" class="flow-pipe-bg" />
        <path d="M 520 160 L 680 160" class="flow-pipe" stroke="${data.flowTempColor}" />
        <path d="M 520 160 L 680 160" class="${flowClass}" stroke="#ffffff" />
        <!-- Direction Arrow Left -> Right -->
        <polygon points="620,156 630,160 620,164" fill="${data.flowTempColor}" opacity="0.9" />

        <!-- Return (Rücklauf) Main Pipe: Right -> Left into HP (x=680 -> x=520) -->
        <path d="M 680 250 L 520 250" class="flow-pipe-bg" />
        <path d="M 680 250 L 520 250" class="flow-pipe" stroke="${data.returnTempColor}" />
        <path d="M 680 250 L 520 250" class="${flowClass}" stroke="#ffffff" />
        <!-- Direction Arrow Right -> Left -->
        <polygon points="580,246 570,250 580,254" fill="${data.returnTempColor}" opacity="0.9" />

        <!-- Vorlauf & Rücklauf Badges over pipes -->
        <g
          class="svg-clickable"
          transform="translate(555, 126)"
          @click="${() => onEntityClick(data.entityIds.flowTemp || data.entityIds.hkAFlow)}"
        >
          <rect x="0" y="0" width="86" height="24" rx="6" fill="rgba(0, 0, 0, 0.6)" stroke="${data.flowTempColor}" stroke-width="1" />
          <text x="43" y="16" text-anchor="middle" fill="${data.flowTempColor}" font-size="11" font-weight="700">VL ${flowStr}</text>
        </g>

        <g
          class="svg-clickable"
          transform="translate(555, 258)"
          @click="${() => onEntityClick(data.entityIds.returnTemp)}"
        >
          <rect x="0" y="0" width="86" height="24" rx="6" fill="rgba(0, 0, 0, 0.6)" stroke="${data.returnTempColor}" stroke-width="1" />
          <text x="43" y="16" text-anchor="middle" fill="${data.returnTempColor}" font-size="11" font-weight="700">RL ${returnStr}</text>
        </g>

        <!-- Heating Circuit HK A Station -->
        <g id="heating-circuit-a" transform="translate(680, 120)">
          <rect
            x="0"
            y="0"
            width="200"
            height="170"
            rx="14"
            fill="rgba(30, 41, 59, 0.7)"
            stroke="rgba(255, 255, 255, 0.15)"
            stroke-width="1.5"
            class="svg-clickable"
            @click="${() => onEntityClick(data.entityIds.hkAMode || data.entityIds.hkAFlow)}"
          />
          
          <rect
            x="0"
            y="0"
            width="200"
            height="30"
            rx="14"
            fill="rgba(255, 255, 255, 0.06)"
            class="svg-clickable"
            @click="${() => onEntityClick(data.entityIds.hkAMode)}"
          />
          <text x="100" y="20" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" letter-spacing="0.5">
            HEIZKREIS A
          </text>

          <!-- HK A Radiator / Floor Loop Icon -->
          <path d="M 30 55 L 70 55 L 70 85 L 30 85 L 30 115 L 70 115" fill="none" stroke="${data.hkA.flowColor}" stroke-width="3" stroke-linecap="round" />

          <!-- HK A Telemetry Data -->
          <g transform="translate(85, 45)">
            <g
              class="svg-clickable"
              @click="${() => onEntityClick(data.entityIds.hkAFlow)}"
            >
              <text x="0" y="14" fill="rgba(255, 255, 255, 0.6)" font-size="9">Vorlauf Ist:</text>
              <text x="105" y="14" text-anchor="end" fill="${data.hkA.flowColor}" font-size="11" font-weight="700">${hkAFlowStr}</text>
            </g>

            <g
              class="svg-clickable"
              @click="${() => onEntityClick(data.entityIds.hkATargetFlow)}"
            >
              <text x="0" y="36" fill="rgba(255, 255, 255, 0.6)" font-size="9">Vorlauf Soll:</text>
              <text x="105" y="36" text-anchor="end" fill="#ffffff" font-size="11" font-weight="700">${hkATargetStr}</text>
            </g>

            <g
              class="svg-clickable"
              @click="${() => onEntityClick(data.entityIds.hkARoomTemp)}"
            >
              <text x="0" y="58" fill="rgba(255, 255, 255, 0.6)" font-size="9">Raum Temp:</text>
              <text x="105" y="58" text-anchor="end" fill="#ffffff" font-size="11" font-weight="700">
                ${data.hkA.roomTemp !== undefined ? `${data.hkA.roomTemp.toFixed(1)}°C` : '--'}
              </text>
            </g>

            <g
              class="svg-clickable"
              @click="${() => onEntityClick(data.entityIds.hkAMode)}"
            >
              <text x="0" y="80" fill="rgba(255, 255, 255, 0.6)" font-size="9">Modus:</text>
              <text x="105" y="80" text-anchor="end" fill="#10b981" font-size="10" font-weight="700">${data.hkA.mode.toUpperCase()}</text>
            </g>
          </g>

        </g>` : ''}
      </svg>
    </div>
    <div class="scada-actions">
      <span class="scada-scroll-hint">Schematische Darstellung – tatsächliche Verrohrung nicht ermittelt. Hydraulik seitlich verschieben.</span>
      ${showDhw && data.entityIds.dhwBoost && onToggleEntity
        ? html`<button class="dhw-boost" type="button" @click="${() => onToggleEntity(data.entityIds.dhwBoost)}">
            ${data.dhwBoost ? '1× Warmwasser: aktiv' : '1× Warmwasser anfordern'}
          </button>`
        : ''}
    </div>
  `;
}
