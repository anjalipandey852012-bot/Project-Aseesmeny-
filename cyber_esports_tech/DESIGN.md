---
name: Cyber Esports Tech
colors:
  surface: '#131319'
  surface-dim: '#131319'
  surface-bright: '#393840'
  surface-container-lowest: '#0e0e14'
  surface-container-low: '#1b1b21'
  surface-container: '#1f1f25'
  surface-container-high: '#2a2930'
  surface-container-highest: '#35343b'
  on-surface: '#e4e1ea'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e4e1ea'
  inverse-on-surface: '#303037'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#ddb7ff'
  on-secondary: '#490080'
  secondary-container: '#6f00be'
  on-secondary-container: '#d6a9ff'
  tertiary: '#fff3f3'
  on-tertiary: '#67001d'
  tertiary-container: '#ffcdd0'
  on-tertiary-container: '#be003d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#ffdadb'
  tertiary-fixed-dim: '#ffb2b8'
  on-tertiary-fixed: '#40000f'
  on-tertiary-fixed-variant: '#91002d'
  background: '#131319'
  on-background: '#e4e1ea'
  surface-variant: '#35343b'
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Manrope
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.01em
  body-sm:
    fontFamily: Manrope
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.06em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 0.75rem
  margin: 2.5rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system channels an adrenaline-charged, hyper-engineered cyberpunk aesthetic tailored for high-stakes esports tournaments, streaming broadcasts, and competitive player hubs. The interface merges precision telemetry with aggressive neon energy, delivering the tension and thrill of an illuminated arena.

### Target Audience & Emotional Intent
- **Audience:** Competitive gamers, esports athletes, tournament organizers, and broadcast viewers operating in low-light environments.
- **Tone:** Authoritative, razor-sharp, kinetic, and unapologetically high-tech.
- **Atmosphere:** Deep void blacks contrasted by focused bursts of photonic energy (electric cyan, hyper-red, and ionized violet), invoking sensory focus without causing eye fatigue during long sessions.

### Aesthetic Influences
- **Cyberpunk Modernism:** Monolithic dark chassis accented by localized neon glow and sub-pixel wireframes.
- **Esports HUDs & Telemetry:** Segmented data readouts, micro-angular notches, and hexagonal or chamfered badge geometry.
- **Frosted Glassmorphism:** Translucent slate panels that preserve structural context over dynamic game art and animated backdrop grids.

## Colors

The palette is engineered around dark room ergonomics, prioritizing high-luminance chromatic accents over ink-dense base strata.

### Core Architecture
- **Primary (`#00f0ff` - Electric Cyan):** Tactical telemetry, primary callouts, live match highlights, active states, and dominant illuminated edges.
- **Secondary (`#a855f7` - Ion Violet):** Tier progression, VIP status, team syndicates, power-ups, and secondary interface chrome.
- **Tertiary (`#ff0055` - Hyper Magenta/Red):** Elimination feeds, critical alerts, urgent match timers, and kill-streak indicators.
- **Neutral Chassis (`#0a0a10` Base, `#0d0e15` Layer 1, `#161824` Layer 2):** Pure void foundation absorbing background noise while giving neon elements maximum luminous contrast.

### Surface Hierarchy
1. **Background Foundation (`#0a0a10`):** System backdrop featuring subtle 32px digital square grid overlays at 4% opacity.
2. **Surface Low (`#0d0e15`):** Side nav rails, telemetry backplanes, and collapsed modules.
3. **Surface Glass (`rgba(16, 18, 28, 0.72)`): Dynamic frosted scrims utilizing `backdrop-filter: blur(16px)`.
4. **Surface High (`#1a1d2e`):** Active popovers, context menus, and elevated battle-log items.

## Typography

Typography acts as instrumentation. The typographic trio balances structural display forms with rapid-scanning data channels:

- **Headlines (`Space Grotesk`):** Angular, synthetic, and structural. Used for tournament titles, team monikers, and heroic billboard statements. Transform major titles to uppercase when paired with accent borders.
- **Body (`Manrope`):** Humanist geometric rendering delivering uncompromised legibility for game descriptions, bracket notes, and chat feeds across dense layouts.
- **Data & Telemetry Labels (`JetBrains Mono`):** Fixed-width precision for latency numbers, match clocks, seed tags, Kill-Death-Assist ratios, and cryptographic wallet balances. Always style in uppercase for tactical authenticity.

## Layout & Spacing

The structural layout relies on an esports broadcast grid model: rigorous horizontal modularity with rigid horizontal divisions.

### Screen Adaptations & Grid
- **Desktop (1200px+):** 12-column layout with fixed 24px (`1.5rem`) gutters and 40px (`2.5rem`) canvas margins. Sidebars lock to 280px or 360px modules to sustain live video windows alongside interactive stat telemetry.
- **Tablet (768px - 1199px):** 8-column layout. Stats and live streams shift from side-by-side to vertical stacked docking.
- **Mobile (<768px):** 4-column compact flow. Gutters tighten to 12px (`0.75rem`), and outer margins reduce to 16px (`1rem`). Dense tournament trees switch to horizontally swipeable bracket cards with sticky player seed anchors.

### Spacing Rhythm
- **Internal Component Packets (`space-xs`, `space-sm`):** Snug distances between stat numbers and unit indicators (e.g., `32` and `MS`).
- **Standard Structural Gap (`space-md`, `space-lg`):** Delimiting team rosters, card internal padding, and form fields.
- **Macro Module Breaks (`space-xl`):** Segmenting distinct arena arenas, match streams, and bracket phases.

## Elevation & Depth

Rather than conventional drop-shadows that mimic daylight, this design system uses photonic luminance and back-lit proximity to establish depth.

### Photonic Hierarchy
- **Base Surface:** Flat `#0a0a10` with no elevation.
- **Layer 1 (Card Default):** `#0d0e15` backdrop with a 1px perimeter border of `rgba(255, 255, 255, 0.08)`.
- **Layer 2 (Interactive Hover):** Border transitions to `rgba(0, 240, 255, 0.6)`. Glow layer emits an ambient footprint: `box-shadow: 0 0 20px rgba(0, 240, 255, 0.2), inset 0 0 12px rgba(0, 240, 255, 0.08)`.
- **Layer 3 (Modal / Live Highlight):** Deep backplate `rgba(13, 14, 21, 0.92)` over `backdrop-filter: blur(24px)` with high-energy edge accents: `box-shadow: 0 16px 40px rgba(0, 0, 0, 0.8), 0 0 24px rgba(168, 85, 247, 0.3)`.

### Tactical Cutlines & Edges
Containers may leverage subtle linear gradients along their 1px borders—fading from glowing neon primary at the top-left to transparent dark purple at the bottom-right—signifying directional overhead terminal lighting.

## Shapes

The design system employs a geometric, semi-industrial silhouette system (`roundedness: 1`). Curved forms are kept tight (`0.25rem` base, `0.5rem` large) to retain a machined, ballistic feel.

### Geometric Embellishments
- **Chamfered Cuts:** Hero cards and tier badges feature 45-degree corner clips (8px notch) via CSS `clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)`.
- **Micro-Tabs:** Floating UI containers feature a small 2px × 16px neon cyan anchor mark along the upper-left boundary to emulate military HUD readouts.
- **Esports Hexagons & Shield Icons:** Badges for ranks, MVP emblems, and bracket seeds utilize 6-sided angled vectors wrapped with contrasting borders.

## Components

### Buttons
- **Primary (Electric Action):** Electric Cyan (`#00f0ff`) fill with deep obsidian text (`#0a0a10`), weight 700. Upper-case `JetBrains Mono` label. On hover: intense cyan bloom `0 0 18px rgba(0, 240, 255, 0.6)`. Active state shifts button down 1px.
- **Secondary (Ion Violet Outline):** Ghost surface with 1px border of `#a855f7`, text `#ffffff`. On hover: surface transitions to `rgba(168, 85, 247, 0.15)` with violet glow `0 0 16px rgba(168, 85, 247, 0.4)`.
- **Destructive / Elimination:** Hyper-Magenta (`#ff0055`) border and text with micro-glow, shifting to solid fill during confirmation states.

### Chips & Stat Pills
- Compact height (24px to 28px). Background `rgba(255, 255, 255, 0.04)` bordered by `rgba(255, 255, 255, 0.1)`.
- Prepend live indicators with pulsing, glowing dot markers (e.g., Live Red: `4px` circle with `box-shadow: 0 0 8px #ff0055`).
- Font: `JetBrains Mono` 11px uppercase with wide letter spacing.

### Input Fields
- Monolithic `#0d0e15` field container with 1px border `rgba(255, 255, 255, 0.12)`.
- Focus State: Border transitions instantly to `#00f0ff`, backed by subtle cyan glow `0 0 10px rgba(0, 240, 255, 0.25)`.
- Placeholder text in subdued steel `#64748b`. Monospace font for telemetry inputs (gamer tags, codes, numeric wagers).

### Cards & Match Frames
- Composite chassis: `rgba(13, 14, 21, 0.75)` backdrop blur with 1px hairline border.
- Match Versus Card: Split diagonally or vertically down the center. Team A backed by an ambient cyan halo; Team B backed by an ambient violet or hyper-red halo.
- Status header integrated into the top edge using a chamfered tab tag.

### Checkboxes & Radios
- Checkboxes: 16px squares with 2px corner radius. Inactive: dark chassis with 1px slate border. Checked: `#00f0ff` fill with solid black checkmark and cyan illumination.
- Radio Buttons: Diamond or sharp-edged circular housings featuring an interior concentric neon dot on active selection.

### Brackets & Ladder Telemetry
- Connecting bracket paths rendered as crisp 2px lines (`#1e2235`). Active winner lines instantly illuminate into glowing `#00f0ff` conduits (`filter: drop-shadow(0 0 4px #00f0ff)`).