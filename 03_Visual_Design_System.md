# Visual Design System
## Transformer Digital Twin Dashboard — RM EYE

---

## 1. Design Philosophy

**Industrial. Dense. Trustworthy.**

This is not a consumer product. The aesthetic references Grafana, Datadog, Honeywell Experion, Siemens PSS, and ABB Ability — not Stripe, Linear, or Notion. Visual decoration is minimised. Information density is high but controlled. Every pixel either carries data or supports data.

**Three hard rules:**
1. Colour has semantic meaning only. Never decorative.
2. Numbers are set in monospace for scan-alignment.
3. Dark mode is primary. Light mode is secondary.

---

## 2. Colour System

### Base surfaces (dark mode, primary)
```
--bg-base:         #0A0E14      /* app background */
--bg-surface:      #121821      /* cards, panels */
--bg-surface-2:    #1A2230      /* elevated / hover */
--bg-surface-3:    #232E3F      /* drawers, modals */
--border-subtle:   #1F2937
--border-default:  #2D3748
--border-strong:   #3D4A5F
```

### Text
```
--text-primary:    #E8EEF5      /* headings, key values */
--text-secondary:  #9CA8B8      /* labels, descriptions */
--text-tertiary:   #6B7A8F      /* metadata, timestamps */
--text-disabled:   #475569
```

### Semantic (status) — THE ONLY PLACE COLOUR IS USED
```
--status-healthy:  #22C55E      /* green - operational, within limits */
--status-warning:  #F59E0B      /* amber - attention needed */
--status-critical: #EF4444      /* red - active alarm, threshold breached */
--status-unknown:  #64748B      /* gray - sensor offline, stale data */
--status-info:     #3B82F6      /* blue - informational events only */
```

### Semantic with backgrounds (for badges, tiles)
```
--status-healthy-bg:  rgba(34, 197, 94, 0.12)
--status-warning-bg:  rgba(245, 158, 11, 0.12)
--status-critical-bg: rgba(239, 68, 68, 0.12)
--status-healthy-border:  rgba(34, 197, 94, 0.35)
--status-warning-border:  rgba(245, 158, 11, 0.35)
--status-critical-border: rgba(239, 68, 68, 0.35)
```

### Brand accent (used sparingly)
```
--accent:          #00D4FF      /* RM EYE cyan — nav active state, focus rings, primary CTA */
--accent-muted:    rgba(0, 212, 255, 0.15)
```

### Chart / data viz palette (categorical, non-semantic)
Use when plotting multiple unrelated series. NEVER use these for status.
```
--chart-1: #60A5FA    /* blue */
--chart-2: #A78BFA    /* purple */
--chart-3: #F472B6    /* pink */
--chart-4: #FBBF24    /* yellow (distinct from warning) */
--chart-5: #34D399    /* teal (distinct from healthy) */
```

---

## 3. Typography

### Font stack
```
--font-sans:  "Inter", -apple-system, "Segoe UI", sans-serif;
--font-mono:  "JetBrains Mono", "SF Mono", Consolas, monospace;
```

Use Inter for UI text. Use JetBrains Mono for ALL numeric values (temperatures, currents, ppm, timestamps, IDs).

### Scale
```
--text-xs:    11px / 16px   /* metadata, timestamps, micro-labels */
--text-sm:    13px / 20px   /* body, labels */
--text-base:  14px / 22px   /* default */
--text-md:    16px / 24px   /* card titles */
--text-lg:    20px / 28px   /* section headings */
--text-xl:    28px / 34px   /* panel headers */
--text-2xl:   36px / 42px   /* parameter values (the big numbers) */
--text-3xl:   56px / 60px   /* health score hero number */
```

Weights: 400 (body), 500 (emphasis / labels), 600 (headings), 700 (hero numbers).

Letter-spacing: `-0.01em` for all sizes ≥16px. `0.04em` uppercase on micro-labels.

---

## 4. Spacing & Layout

8-point grid.
```
--space-1: 4px     --space-5: 20px
--space-2: 8px     --space-6: 24px
--space-3: 12px    --space-8: 32px
--space-4: 16px    --space-10: 40px
                   --space-12: 48px
```

Main dashboard: max-width 1440px, centered. Left nav: 64px collapsed / 224px expanded. Content padding: 24px.

Card padding: 20px. Card gap: 16px. Section gap: 32px.

---

## 5. Border Radius

```
--radius-sm: 4px    /* badges, chips */
--radius:    6px    /* inputs, small buttons */
--radius-md: 8px    /* cards, tiles */
--radius-lg: 12px   /* panels, modals */
--radius-xl: 16px   /* drawer */
```

Deliberately conservative. Industrial software uses minimal rounding — 16px+ radii feel "consumer."

---

## 6. Shadows

```
--shadow-sm:  0 1px 2px rgba(0,0,0,0.3)
--shadow:     0 4px 12px rgba(0,0,0,0.4)
--shadow-lg:  0 12px 32px rgba(0,0,0,0.5)

--glow-critical: 0 0 24px rgba(239, 68, 68, 0.4)    /* pulsing alert cards */
--glow-accent:   0 0 16px rgba(0, 212, 255, 0.3)    /* active nav, focus */
```

---

## 7. Component Specifications

### 7.1 Status ring (on digital twin components)
- 2px stroke
- Colour per status token
- Pulsing animation on `critical` (2s ease-in-out, opacity 0.6 → 1.0)
- Hover: 4px stroke + glow shadow
- Click: brief 120ms scale-down feedback

### 7.2 Parameter tile
```
┌────────────────────────────────┐
│ OIL TEMPERATURE         ↗      │  ← label (uppercase micro, 11px, text-secondary)
│                                │
│ 68 °C                           │  ← value (2xl, mono, text-primary) + unit (md, secondary)
│                                │
│ ▓▓▓▓▓▓▓▓▓░░░  85° max          │  ← threshold bar (4px, status colour) + limit
│                                │
│ Updated 3s ago                  │  ← freshness (xs, text-tertiary)
└────────────────────────────────┘
```
- Height: 140px fixed
- Border: 1px solid var(--border-subtle)
- Hover: border becomes var(--border-default), cursor pointer
- Trend arrow: ↗ rising, → stable, ↘ falling — coloured by whether the trend is good or bad for that parameter

### 7.3 Health score card
- Hero number: 56px JetBrains Mono Bold
- Semicircle gauge above (SVG arc, 0–100 scale)
- Sub-factors listed below with individual progress bars:
  - DGA Health · 92
  - Thermal · 71
  - Mechanical · 85
  - Insulation · 88
  - Age Factor · 76

### 7.4 Alert row
```
┌────────────────────────────────────────────────────┐
│ ● CRITICAL    Cooling Bank 2 — Fan RPM low     >  │
│               Since 14:22 · 2h 14m · Ack'd by SN   │
└────────────────────────────────────────────────────┘
```
- Left border: 3px solid status colour
- Dot: 8px, status colour, pulsing if active+unacked
- Hover background: var(--bg-surface-2)

### 7.5 Digital twin component states
Each component (SVG group):
- **Default:** 1px stroke var(--border-default), fill var(--bg-surface-2)
- **Status ring:** 2px stroke in status colour, outside the component shape
- **Label:** 11px uppercase, positioned outside the ring
- **Hover:** background brightens by ~8%, cursor pointer, small tooltip with component name + status

### 7.6 Buttons
```
Primary:    bg var(--accent), text black, 8px radius, 13px medium
Secondary:  bg transparent, 1px border var(--border-strong), text primary
Danger:     bg var(--status-critical), text white
Ghost:      bg transparent, text secondary, hover bg var(--bg-surface-2)
```

---

## 8. Iconography

Use **Lucide icons** exclusively. 16px default, 20px for nav, 14px for inline.
Stroke width: 1.75. Never filled.

Key icons used:
- `AlertTriangle` (warnings), `AlertOctagon` (critical), `CheckCircle2` (healthy)
- `Thermometer`, `Gauge`, `Zap`, `Activity`, `Wrench`
- `ChevronRight` (drill-down), `ExternalLink`, `Download`, `RefreshCw`

---

## 9. Motion

**Conservative. Functional. Never decorative.**

- **Page transitions:** 160ms ease-out fade
- **Drawer slide-in:** 240ms cubic-bezier(0.16, 1, 0.3, 1)
- **Critical alert pulse:** 2s ease-in-out infinite
- **Value change (number updating):** 300ms ease, brief highlight flash in accent colour
- **Hover states:** 120ms ease
- **NO:** parallax, bounces, spring physics, gradient animations, particle effects

---

## 10. The Digital Twin Visualisation (SVG spec)

A schematic, not a render. Top-down-front composite view of an oil-filled power transformer.

### Composition (approximate, for the builder to refine)
```
                    ┌──[HV Bushings ×3]──┐
                    │     ⬤    ⬤    ⬤    │
                    └────────┬───────────┘
                             │
         ┌───────────────────┴──────────────────┐
         │                                        │
         │              ⬜ TANK BODY               │  ── [OLTC side module]
         │         ⬜ CORE + WINDINGS               │
         │                                        │
         └────────────┬──────────┬────────────────┘
                      │          │
              ┌───────┴──────────┴────────┐
              │  ║║║║║║  COOLING BANKS   │
              │  B1  B2  B3  B4           │
              └───────────────────────────┘
                    ┌──[LV Bushings]──┐
                    │   ⬤  ⬤  ⬤  ⬤   │
                    └─────────────────┘
```

### Component hotspots (clickable SVG <g> elements)
Each with: `data-component-id`, `data-status`, hover/click handlers.

1. HV Bushings (3 × green circles with labels A, B, C)
2. LV Bushings (4 × circles, neutral included)
3. OLTC (rectangle on right, with tap indicator)
4. Tank body (main rectangle, shows oil level indicator)
5. Core + Windings (inside the tank, shown as cut-away)
6. Cooling banks (4 × radiator-pattern rectangles below)
7. Conservator tank (cylinder on top)
8. Sensor dots (small • marks at each monitoring location)

### Styling
- Stroke 1.5px var(--border-strong)
- Fill var(--bg-surface-2)
- Labels in 10px uppercase, text-secondary
- Status rings as described in 7.1

### The ONE critical element
In the sample state, Cooling Bank 2 has a red status ring (pulsing). This is the visual anchor that makes the design feel "alive" on first view.

---

## 11. Sample Data State (for consistent storytelling across all screens)

**Asset:** TR-404, Pune-West Substation, 40 MVA, 132/33 kV, Crompton Greaves, commissioned 2016-08-14.

**Current state:**
- Health score: 78 (Medium risk, High criticality)
- Oil temp: 68°C (rising trend, 85°C limit)
- Winding temp: 82°C (rising trend, 110°C limit)
- Load: 78% of 40 MVA
- DGA: H₂ 42 ppm, CH₄ 18 ppm, C₂H₂ <1 ppm, CO 180 ppm, CO₂ 1240 ppm — within normal
- Moisture: 12 ppm (<30 ok)
- Cooling Bank 2 fan RPM: 840 (nominal 1200) — **CRITICAL**
- Winding temp decoupling from load — **WARNING**

**Active alerts:** 2 (1 critical, 1 warning)
**Recommended actions:** 3 (inspect cooling, observe winding, schedule DGA lab test)

Keep this story consistent across all four screens so the prototype demo reads as one coherent scenario.

---

## 12. Accessibility Baseline

- All text contrast ≥4.5:1 on its background (verify `#E8EEF5` on `#121821` = 12.6:1 ✓)
- Status colour is NEVER the sole indicator — always paired with icon + text
- Focus ring: 2px var(--accent), 2px offset
- All interactive elements ≥32×32px tap target
- Keyboard navigation through the full screen, Tab order matches visual hierarchy
