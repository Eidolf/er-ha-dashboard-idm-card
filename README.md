<p align="center">
  <img src="https://raw.githubusercontent.com/Eidolf/er-ha-dashboard-idm-card/main/images/logo.png" alt="IDM Heat Pump Card Logo" width="180">
</p>

<h1 align="center">IDM Heat Pump Lovelace Card</h1>
<p align="center"><code>custom:idm-heatpump-card</code></p>

<p align="center">
  <a href="https://github.com/hacs/default"><img src="https://img.shields.io/badge/HACS-Custom-41BDF5.svg?style=for-the-badge" alt="HACS"></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="License: MIT"></a>
</p>

A modern, SCADA-grade Home Assistant Lovelace custom card tailored specifically for **IDM Heat Pumps**. Visualizes thermodynamic cycles, hydraulic flow paths with dynamic temperature gradient animations, domestic hot water stratification, electrical & solar energy, and individual zone modules in real-time.

---

## ✨ Features

- **🚀 Zero-Configuration Auto-Discovery**:
  - Automatically identifies entities from the [Xerolux IDM Integration](https://github.com/Xerolux/idm-heatpump-hass) (`sensor.idm_warmepumpe_xero_*`, `water_heater.warmwasser_*`, `climate.zonenmodul_*`).
  - Native support for [Kodebach IDM Integration](https://github.com/kodebach/hacs-idm-heatpump) (`sensor.idm_*`).
  - Fallback manual entity override via visual editor or YAML.
  - Optionally select an IDM integration instance to discover its enabled entities across all its devices, including zone modules.
- **🎨 Glassmorphism & Modern HA Design**:
  - Translucent blur backdrops, sleek glowing accents, and vector SVG graphics.
  - Home Assistant theme plus selectable glass, dark, and light variants.
- **⚡ Animated Hydraulics**:
  - Four independently selectable graphic styles: original, realistic, technical, and futuristic glass.
  - **Dynamic Thermal Flow**: Flow lines dynamically change colors based on actual supply/return water temperature:
    - `Cold (<= 15°C)`: `#00C8FF`
    - `Cool (25°C)`: `#4DA8FF`
    - `Warm (40°C)`: `#FFA500`
    - `Hot (>= 55°C)`: `#FF4D4D`
  - **Animated Pumps**: Rotating impellers and pulsing glow when active (Quellenpumpe M15, Ladepumpe M73, Zirkulationspumpe M64).
  - The diagram is schematic, not an automatically inferred plumbing plan. Available entities determine whether the tank, heating circuit, and pumps are displayed; the tank and circuit can also be forced on or off.
  - **Compressor Visuals**: Rotating inverter symbol with electrical pulse wave effects when `verdichter_1` is active.
  - **Immersion Heater (E-Heizstab)**: Glowing thermal coil when supplementary heater is active.
  - **Domestic Hot Water Cylinder**: Stratified vertical temperature gradient (Top & Bottom) with charging wave effect.
- **🏢 Dynamic Zone / Room Modules**:
  - Automatically renders all detected rooms/zones (`climate.zonenmodul_*`).
  - Room status styles are selectable: the original orange heating treatment, or animated red/green/blue status borders for heating, ready and off.
  - Direct interaction: Clicking any room opens its Home Assistant climate dialog.
- **📊 Adaptive Multi-View**:
  - **Hydraulics (System View)**: Complete hydraulic schematic diagram with live flows, rooms, and energy KPIs.
  - **Compact View**: Compact dashboard (<300px height) for quick overview on mobile or dense dashboards.
  - **Diagnostics (Expert View)**: In-depth telemetry grid displaying ΔT spread, COP, operational percentages, and auxiliary states.
- **🛠️ Lovelace Visual Editor**:
  - Configure entity overrides, pump visibility, room labels and ordering, and tile ordering in all views.

---

## 📦 Installation

### Via HACS (Recommended)

1. Open **HACS** in your Home Assistant instance.
2. Click the three dots in the top right corner and select **Custom repositories**.
3. Add `https://github.com/Eidolf/er-ha-dashboard-idm-card` with category **Dashboard** (or **Lovelace**).
4. Search for **IDM Heat Pump Card** and click **Download**.
5. Restart Home Assistant or reload your dashboard resources.

### Manual Installation

1. Download `idm-heatpump-card.js` from the latest release.
2. Place it in `<config>/www/idm-heatpump-card.js`.
3. Add a Lovelace resource in Home Assistant (**Settings -> Dashboards -> Resources**):
   - **URL**: `/local/idm-heatpump-card.js`
   - **Type**: `JavaScript Module`

---

## ⚙️ Configuration Examples

### 1. Minimal Zero-Config (Auto-Discovery)

```yaml
type: custom:idm-heatpump-card
```

### 2. Standard Recommended Setup

```yaml
type: custom:idm-heatpump-card
title: IDM Wärmepumpe
view: system
theme: glass
show_rooms: true
show_pv: true
show_battery: true
show_animation: true
show_energy_bar: true
```

### 3. Compact Mobile View

```yaml
type: custom:idm-heatpump-card
title: Wärmepumpe
view: compact
show_animation: true
```

### 4. Manual Entity Mapping

```yaml
type: custom:idm-heatpump-card
title: IDM Wärmepumpe (Manuell)
view: system
entities:
  flow_temp: sensor.idm_warmepumpe_xero_warmepumpe_vorlauf
  return_temp: sensor.idm_warmepumpe_xero_warmepumpe_rucklauf
  thermal_power: sensor.idm_warmepumpe_xero_thermische_momentanleistung
  cop_current: sensor.idm_warmepumpe_xero_jahresarbeitszahl_cop_momentan
  compressor: binary_sensor.idm_warmepumpe_xero_verdichter_1
  outdoor_temp: sensor.idm_warmepumpe_xero_aussentemperatur
  dhw_temp_top: sensor.warmwasser_warmwasser_oben
  dhw_temp_bottom: sensor.warmwasser_warmwasser_unten
  dhw_request: binary_sensor.warmwasser_warmwasseranforderung
  pump_source_m15: sensor.idm_warmepumpe_xero_warmequellenpumpe_m15
  pump_charge_m73: sensor.idm_warmepumpe_xero_ladepumpe_m73
  pump_circulation_m64: sensor.idm_warmepumpe_xero_zirkulationspumpe_m64
  electric_heater_power: sensor.zusatzwarmeerzeuger_e_heizstab_leistung
  pv_surplus: sensor.idm_warmepumpe_xero_pv_uberschuss
  battery_soc: sensor.idm_warmepumpe_xero_batterie_soc
show_rooms: true
```

### 5. Renamed entities, rooms and display

Select **IDM-Integration** in the visual editor to restrict automatic discovery to
one `idm_heatpump` integration entry. This is especially useful with multiple
installations. The selection is stored as the Home Assistant config entry ID:

```yaml
type: custom:idm-heatpump-card
integration_entry: 0123456789abcdef0123456789abcdef
```

The card reads the Home Assistant entity registry, automatically refreshing when
entities are added, renamed, enabled or disabled. Only enabled entities belonging
to that entry are considered, across all its devices. A missing entry or registry
error is displayed rather than falling back to another installation. Entities
without a current state cannot provide values. Automatic mapping covers the
functions shown by the card, not every entity exposed by the integration: it uses
entity IDs and available original names, translation keys and unique IDs, so
unrecognized or ambiguously named functions still need manual mapping. The
climate entity represents each room; humidity can also be found on the same
device. Explicit entity and room selections may refer to other integrations.

The editor can add existing `climate` or `sensor` entities as rooms, change their
display names, and reorder them and the energy, compact and diagnostics tiles using the arrow buttons.
These settings are saved with the card; they do not rename Home Assistant entities.
Editing the room list fixes the displayed list to those selected; use **Automatische
Raumerkennung wiederherstellen** to discover new matching rooms automatically again.

For entities renamed with a common object-ID prefix, set `entity_prefix` to that
prefix (without the domain). Automatic discovery then searches only matching
entities and also tries the name with the prefix removed. When combined with an
integration selection, both restrictions apply to automatic discovery.
Map those explicitly, including entities outside the prefix, in the editor or YAML.
An explicitly configured but missing entity is not silently replaced by another.

```yaml
type: custom:idm-heatpump-card
theme: dark                   # auto, glass, dark, light
hydraulic_style: realistic    # classic (default), realistic, technical, glass
room_status_style: true       # optional red/green/blue status; false keeps original heating/ready and dims off rooms
show_animation: true          # also controls room status animations
entity_prefix: meine_anlage_
show_pump_m15: false          # optional: also hide a present but unused pump
show_pump_m73: true
show_pump_m64: false
entities:
  cop_current: sensor.meine_anlage_cop
  fan: sensor.meine_anlage_ventilator
  dhw_boost: switch.meine_anlage_einmalige_ww_anforderung
room_entities:                # explicit order; an empty list hides all rooms
  - climate.wohnzimmer_neu
  - climate.bad_neu
room_names:
  climate.wohnzimmer_neu: Wohnen
metric_order: [thermal, cop, heat_today, heating, cooling, dhw, defrost]
compact_order: [flow, return, cop, thermal, dhw, outdoor]
expert_order: [circuit, pumps, dhw, system]
```

Only pumps with a matching entity are shown; the three switches above can also
hide individual pumps whose entities exist. If no fan entity is found, the fan
animation is inferred from compressor activity and is not a measured fan state.
Automatic fan discovery requires an IDM/heat-pump entity name or a configured
entity prefix; other fan entities can be selected explicitly with `entities.fan`.
The one-time hot-water action is a separate button below the graphic and requires
a `switch` or `button` entity. The graphic scrolls horizontally in narrow cards.
Power sensors with `W` or `kW` units are converted for display; power sensors
without a unit are assumed to report kW, except the immersion heater (W).
Only actual daily energy and percentage sensors are shown as such.

### 6. Energy tiles and schematic modules

The energy section is the tile row directly below the hydraulic graphic. In the
editor, toggle and reorder its built-in tiles and add any existing entity (for
example compressor cycles or operating hours). Added tiles use the entity state,
unit and friendly name; the name is optionally editable and clicking a tile opens
its Home Assistant details. Explicitly added entities can belong to any
integration. Unavailable or missing entities display `--`.

The editor also controls visibility and order of compact and diagnostics tiles.
The hydraulic graphic style can be selected in the editor or with
`hydraulic_style`, independently of the card's `theme`. Existing cards keep
the original `classic` graphic unless another style is selected. The
realistic style is an illustrative, IDM-inspired design, not an exact model.
All styles use the same live values, actions, animation and module settings.
When no COP entity exists, COP is omitted from all views. The tank and heating
circuit in the graphic default to automatic display based on available entities,
but can be forced visible or hidden. An absent or hidden pump is omitted; the
remaining connection is schematic only. Entity presence does **not** establish
the actual installation, flow paths or whether a pump is physically absent.
The room-status style can be switched with `room_status_style`; room animations
follow the existing `show_animation` option and respect reduced-motion settings.
Numeric sensor tiles display at most two decimal places.

```yaml
type: custom:idm-heatpump-card
hidden_metrics: [cop, heating]
hidden_compact: [cop]
hidden_expert: [pumps]
energy_entities:
  - entity: sensor.idm_verdichter_schaltzyklen
    name: Verdichtertakte
  - entity: sensor.idm_verdichter_laufzeit
metric_order: [thermal, 'entity:sensor.idm_verdichter_schaltzyklen', 'entity:sensor.idm_verdichter_laufzeit']
show_dhw: true                 # omit for automatic; false hides the module
show_heating_circuit: false   # omit for automatic
```

---

## 📋 Entity Mapping Reference

| Function / Component | Default Xerolux Entity |
| :--- | :--- |
| **Vorlauftemperatur** | `sensor.idm_warmepumpe_xero_warmepumpe_vorlauf` |
| **Rücklauftemperatur** | `sensor.idm_warmepumpe_xero_warmepumpe_rucklauf` |
| **Thermische Leistung** | `sensor.idm_warmepumpe_xero_thermische_momentanleistung` |
| **Momentan-COP** | `sensor.idm_warmepumpe_xero_jahresarbeitszahl_cop_momentan` |
| **Verdichter 1** | `binary_sensor.idm_warmepumpe_xero_verdichter_1` |
| **Quellenpumpe M15** | `sensor.idm_warmepumpe_xero_warmequellenpumpe_m15` |
| **Ladepumpe M73** | `sensor.idm_warmepumpe_xero_ladepumpe_m73` |
| **Zirkulationspumpe M64** | `sensor.idm_warmepumpe_xero_zirkulationspumpe_m64` |
| **Warmwasser Oben** | `sensor.warmwasser_warmwasser_oben` |
| **Warmwasser Unten** | `sensor.warmwasser_warmwasser_unten` |
| **Warmwasseranforderung** | `binary_sensor.warmwasser_warmwasseranforderung` |
| **Heizkreis A Vorlauf** | `sensor.heizkreis_a_vorlauftemperatur_hk_a` |
| **Heizkreis A Soll** | `sensor.heizkreis_a_sollvorlauftemperatur_hk_a` |
| **E-Heizstab Leistung** | `sensor.zusatzwarmeerzeuger_e_heizstab_leistung` |
| **PV-Überschuss** | `sensor.idm_warmepumpe_xero_pv_uberschuss` |
| **Batterie-SOC** | `sensor.idm_warmepumpe_xero_batterie_soc` |
| **Zonen / Räume** | `climate.zonenmodul_*` |

---

## 🛠️ Development & Building

```bash
# Install dependencies
npm install

# Build production bundle
npm run build

# Run focused discovery tests
npm test

# Watch mode for rapid development
npm run watch
```

### Releases

Stable releases use `vX.Y.Z` tags. Bump `package.json` and `package-lock.json`
with `npm version X.Y.Z --no-git-tag-version`, rebuild `dist`, and merge the
changes into `main`. The release workflow tests and builds the merged commit,
checks the committed bundle, and creates the matching GitHub Release with the
JavaScript and source map attached. Existing published releases are left
untouched. Pull requests run the same validation without publishing. A matching
stable tag on a commit already in `main` can also trigger
the workflow; prerelease versions are not published automatically.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
