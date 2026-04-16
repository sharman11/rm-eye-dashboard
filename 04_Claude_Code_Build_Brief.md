# Claude Code Build Brief
## Transformer Digital Twin Dashboard — RM EYE

**Paste this entire file as your prompt to Claude Code.** The UX thinking, IA, and design system docs (01, 02, 03) should also be in the project folder for reference.

---

## Project Goal

Build a **clickable high-fidelity prototype** of a Transformer Digital Twin Dashboard for RM EYE (an industrial monitoring platform). This is a UX assignment submission — the prototype must demonstrate professional-grade industrial dashboard design with real interactions.

Tech stack: **Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Recharts + Lucide icons**. No backend, no database — all data is hardcoded in `lib/mock-data.ts`.

---

## Deliverables (4 screens + responsive)

1. **Main Dashboard** (`/`) — the hero screen. Must include all four tiers: situation strip, digital twin + live vitals, alerts + recommended actions, trends.
2. **Alert Detail** (`/alerts/[id]`) — full alert context, timeline, parameter trace, recommended response.
3. **Trend Analysis** (`/trends`) — multi-parameter time series with correlations and anomaly detection.
4. **Component Drill-down** — right-side drawer (NOT a separate route) that opens when any digital twin component is clicked.

Plus:
- **Mobile responsive** — all screens must work at 375px width.
- **Light/dark mode toggle** — dark is default.
- **Smooth transitions** between routes.

---

## Design System (hard requirements)

Read `/03_Visual_Design_System.md` for the full spec. The essentials:

**Colours (CSS variables, set in `app/globals.css`):**
```css
:root[data-theme="dark"] {
  --bg-base: #0A0E14;
  --bg-surface: #121821;
  --bg-surface-2: #1A2230;
  --bg-surface-3: #232E3F;
  --border-subtle: #1F2937;
  --border-default: #2D3748;
  --border-strong: #3D4A5F;
  --text-primary: #E8EEF5;
  --text-secondary: #9CA8B8;
  --text-tertiary: #6B7A8F;
  --status-healthy: #22C55E;
  --status-warning: #F59E0B;
  --status-critical: #EF4444;
  --status-unknown: #64748B;
  --accent: #00D4FF;
}
```

**Typography:**
- Inter for UI (load via `next/font`)
- JetBrains Mono for ALL numeric values (load via `next/font`)
- Health score hero number: 56px JetBrains Mono Bold
- Parameter values: 36px JetBrains Mono Bold
- Micro labels: 11px uppercase Inter, letter-spacing 0.04em

**Spacing:** 8-point grid. Card padding 20px. Section gap 32px.
**Radius:** 8px cards, 6px inputs, 12px panels, 16px drawer.
**Shadows:** Use sparingly. Pulsing red glow only for active critical alerts.

---

## Layout Structure

```
app/
  layout.tsx              # root: dark bg, Inter + JetBrains Mono fonts
  globals.css             # CSS variables, base styles
  page.tsx                # main dashboard (/)
  alerts/[id]/page.tsx    # alert detail
  trends/page.tsx         # trend analysis
  
components/
  layout/
    AppShell.tsx          # left nav + top bar wrapper
    LeftNav.tsx           # collapsible 64/224px rail with Lucide icons
    TopBar.tsx            # breadcrumb + asset switcher + notifications + user
  
  dashboard/
    SituationStrip.tsx    # tier 1 — 5 key metrics in a horizontal strip
    HealthScoreCard.tsx   # semicircle gauge + sub-factors
    DigitalTwin.tsx       # the SVG schematic (THIS IS THE CENTERPIECE)
    ParameterTile.tsx     # reusable live parameter card with sparkline
    ParameterGrid.tsx     # grid of ParameterTiles
    AlertsPanel.tsx       # active alerts list
    RecommendedActions.tsx
    TrendsRow.tsx         # three mini trend cards
    ComponentDrawer.tsx   # slide-in drawer for drill-down
  
  common/
    StatusBadge.tsx       # coloured pill with icon + text
    Sparkline.tsx         # tiny SVG line chart (no library, hand-rolled)
    ThresholdBar.tsx      # horizontal bar showing value vs limit
    ThemeToggle.tsx
  
  charts/
    TimeSeriesChart.tsx   # Recharts line chart with threshold bands
    CorrelationChart.tsx  # Recharts scatter
    GaugeChart.tsx        # semicircle SVG gauge (hand-rolled, not Recharts)
  
lib/
  mock-data.ts            # all the sample data
  types.ts                # TypeScript interfaces
  utils.ts                # cn() helper, formatters
```

---

## The Digital Twin SVG — Critical Details

This is the visual hero of the entire submission. Spend extra care here.

**Build it as a hand-coded SVG component** (`DigitalTwin.tsx`) — do NOT use an external image. It needs to be interactive.

**Composition:** Top-down-front schematic of an oil-filled power transformer. Roughly 520×440 viewBox. Layout:

```
Top:       Conservator tank (horizontal cylinder) + Breather
Upper:     3 HV bushings (large circles labelled A, B, C)
Middle:    Tank body (main rectangle) with cut-away showing core + windings inside
Right:     OLTC module (rectangle attached to tank side) with tap position indicator
Bottom:    4 LV bushings (smaller circles labelled a, b, c, n)
Below:     4 cooling fan banks (radiator pattern rectangles) labelled B1 B2 B3 B4
Scattered: Small sensor dots (●) at each monitoring point
```

**Each component is an SVG `<g>` with:**
- `data-component-id` (e.g. "cooling-bank-2")
- `data-status` ("healthy" | "warning" | "critical")
- `onClick` handler that opens `ComponentDrawer` with that component's data
- `onMouseEnter` shows a small tooltip with component name + status
- A surrounding "status ring" — a stroke in the appropriate semantic colour, OUTSIDE the component shape, 2px wide
- The ring PULSES (CSS animation) if status is critical

**Status for the sample state (match across all screens):**
- HV Bushings: all healthy (green)
- LV Bushings: all healthy
- OLTC: healthy
- Tank: healthy
- Core/Windings: warning (amber) — temperature rising faster than load
- Cooling Bank 1: healthy
- **Cooling Bank 2: CRITICAL (red, pulsing) — fan RPM low**
- Cooling Bank 3: healthy
- Cooling Bank 4: healthy
- Conservator: healthy

**Legend** below the SVG: `● Healthy  ● Warning  ● Critical  Click any component for details →`

**Styling:** All components use `fill: var(--bg-surface-2); stroke: var(--border-strong); stroke-width: 1.5`. Labels in 10px uppercase, `var(--text-secondary)`.

**IMAGE PLACEHOLDER NOTE:** The digital twin is 100% SVG — no external images needed for it. However, for the "real transformer reference photo" shown in the Asset Overview expandable panel, use a placeholder: `<div className="bg-[var(--bg-surface-2)] border border-[var(--border-default)] aspect-video rounded-md flex items-center justify-center text-[var(--text-tertiary)] text-sm">[Transformer photo — TR-404 at Pune-West substation]</div>`

---

## Mock Data (copy this into `lib/mock-data.ts`)

```typescript
export const transformer = {
  id: "TR-404",
  name: "Transformer TR-404",
  location: "Pune-West 220kV Substation, Bay 3",
  manufacturer: "Crompton Greaves",
  type: "Power Transformer · Oil-immersed",
  capacity: "40 MVA",
  voltage: "132 / 33 kV",
  cooling: "ONAN / ONAF",
  commissioned: "2016-08-14",
  lastService: "2025-11-03",
  serialNumber: "CG-2016-40M-7842",
  operationalStatus: "In Service",
};

export const healthIndicators = {
  score: 78,
  previousScore: 82,
  risk: "Medium",
  criticality: "High",
  alarmStatus: { critical: 1, warning: 1, info: 0 },
  subFactors: [
    { name: "DGA Health",   score: 92, status: "healthy" },
    { name: "Thermal",      score: 71, status: "warning" },
    { name: "Mechanical",   score: 85, status: "healthy" },
    { name: "Insulation",   score: 88, status: "healthy" },
    { name: "Age Factor",   score: 76, status: "healthy" },
  ],
  nextAction: "Inspect Cooling Bank 2 within 24h",
};

export const liveParameters = [
  { id: "oil-temp",     label: "Oil Temperature",     value: 68,  unit: "°C",  max: 85,   trend: "up",   status: "healthy", history: [62,63,63,64,65,66,67,68,68,68] },
  { id: "winding-temp", label: "Winding Temperature", value: 82,  unit: "°C",  max: 110,  trend: "up",   status: "warning", history: [72,73,74,76,78,79,80,81,82,82] },
  { id: "ambient",      label: "Ambient Temperature", value: 32,  unit: "°C",  max: null, trend: "flat", status: "healthy", history: [31,31,31,32,32,32,32,32,32,32] },
  { id: "load",         label: "Load",                value: 78,  unit: "%",   max: 100,  trend: "flat", status: "healthy", history: [75,76,77,78,78,78,78,78,78,78] },
  { id: "voltage-hv",   label: "Voltage (HV)",        value: 131.2, unit: "kV", max: 138, trend: "flat", status: "healthy", history: [131,131.1,131.2,131.2,131.2,131.2,131.2,131.2,131.2,131.2] },
  { id: "moisture",     label: "Oil Moisture",        value: 12,  unit: "ppm", max: 30,   trend: "down", status: "healthy", history: [15,14,14,13,13,12,12,12,12,12] },
];

export const dgaData = {
  status: "Normal",
  lastSample: "2026-04-15 03:00",
  gases: [
    { gas: "H₂",   name: "Hydrogen",        value: 42,   unit: "ppm", limit: 100, status: "healthy", trend: "flat" },
    { gas: "CH₄",  name: "Methane",         value: 18,   unit: "ppm", limit: 120, status: "healthy", trend: "flat" },
    { gas: "C₂H₆", name: "Ethane",          value: 8,    unit: "ppm", limit: 65,  status: "healthy", trend: "flat" },
    { gas: "C₂H₄", name: "Ethylene",        value: 4,    unit: "ppm", limit: 50,  status: "healthy", trend: "flat" },
    { gas: "C₂H₂", name: "Acetylene",       value: 0.8,  unit: "ppm", limit: 1,   status: "warning", trend: "up" },
    { gas: "CO",   name: "Carbon Monoxide", value: 180,  unit: "ppm", limit: 350, status: "healthy", trend: "flat" },
    { gas: "CO₂",  name: "Carbon Dioxide",  value: 1240, unit: "ppm", limit: 2500, status: "healthy", trend: "flat" },
  ],
};

export const activeAlerts = [
  {
    id: "ALT-2026-0416-0142",
    severity: "critical",
    title: "Cooling Bank 2 — Fan RPM below threshold",
    component: "cooling-bank-2",
    openedAt: "2026-04-16T14:22:00+05:30",
    duration: "2h 14m",
    acknowledged: true,
    acknowledgedBy: "S. Nair",
    description: "Fan RPM dropped to 840 (nominal 1200). Likely bearing wear or VFD drive issue.",
    correlatedParams: ["winding-temp"],
  },
  {
    id: "ALT-2026-0416-0148",
    severity: "warning",
    title: "Winding temperature rising faster than load",
    component: "windings",
    openedAt: "2026-04-16T16:08:00+05:30",
    duration: "18m",
    acknowledged: false,
    description: "Winding temp decoupling from load curve. Likely driven by reduced cooling capacity.",
    correlatedParams: ["cooling-bank-2"],
  },
];

export const recentEvents = [
  { time: "16:08", type: "warning",  text: "Winding temp warning raised" },
  { time: "15:10", type: "info",     text: "Work order WO-8834 created by S. Nair" },
  { time: "14:45", type: "info",     text: "Critical alert acknowledged by S. Nair" },
  { time: "14:23", type: "critical", text: "Cooling Bank 2 fan RPM alert raised" },
  { time: "14:22", type: "info",     text: "Threshold breach detected — Bank 2" },
  { time: "13:55", type: "info",     text: "First deviation observed on Bank 2 fan RPM" },
  { time: "08:00", type: "info",     text: "Daily DGA reading — all gases normal" },
];

export const recommendedActions = [
  {
    priority: 1,
    title: "Inspect Cooling Bank 2",
    detail: "Physical inspection of fan bearings and VFD drive. Check for debris blocking airflow.",
    dueWindow: "Within 24 hours",
    linkedAlert: "ALT-2026-0416-0142",
  },
  {
    priority: 2,
    title: "Observe winding temperature trend",
    detail: "If temp exceeds 95°C, reduce load to 60% and escalate.",
    dueWindow: "Next 48 hours",
    linkedAlert: "ALT-2026-0416-0148",
  },
  {
    priority: 3,
    title: "Schedule DGA lab test",
    detail: "Routine 6-month DGA oil sample due. C₂H₂ showing early uptick — worth validating offline.",
    dueWindow: "Within 14 days",
    linkedAlert: null,
  },
];

export const componentsOnTwin = [
  { id: "hv-bushing-a",    label: "HV Bushing A",   status: "healthy",  type: "bushing" },
  { id: "hv-bushing-b",    label: "HV Bushing B",   status: "healthy",  type: "bushing" },
  { id: "hv-bushing-c",    label: "HV Bushing C",   status: "healthy",  type: "bushing" },
  { id: "lv-bushing-a",    label: "LV Bushing a",   status: "healthy",  type: "bushing" },
  { id: "lv-bushing-b",    label: "LV Bushing b",   status: "healthy",  type: "bushing" },
  { id: "lv-bushing-c",    label: "LV Bushing c",   status: "healthy",  type: "bushing" },
  { id: "lv-bushing-n",    label: "LV Neutral",     status: "healthy",  type: "bushing" },
  { id: "oltc",            label: "OLTC",           status: "healthy",  type: "oltc", tapPosition: "11 of 17" },
  { id: "tank",            label: "Main Tank",      status: "healthy",  type: "tank" },
  { id: "windings",        label: "Core & Windings", status: "warning", type: "winding" },
  { id: "cooling-bank-1",  label: "Cooling Bank 1", status: "healthy",  type: "cooling" },
  { id: "cooling-bank-2",  label: "Cooling Bank 2", status: "critical", type: "cooling" },
  { id: "cooling-bank-3",  label: "Cooling Bank 3", status: "healthy",  type: "cooling" },
  { id: "cooling-bank-4",  label: "Cooling Bank 4", status: "healthy",  type: "cooling" },
  { id: "conservator",     label: "Conservator",    status: "healthy",  type: "conservator" },
];

// Generate 90 days of health score data
export const healthHistory = Array.from({ length: 90 }, (_, i) => ({
  day: i,
  date: new Date(Date.now() - (89 - i) * 86400000).toISOString().split('T')[0],
  score: Math.round(85 - (i / 90) * 7 + Math.sin(i / 8) * 3),
}));

// Generate 24h load vs oil temp
export const loadTempCorrelation = Array.from({ length: 48 }, (_, i) => ({
  time: i,
  load: 65 + Math.sin(i / 3) * 10 + Math.random() * 3,
  oilTemp: 60 + Math.sin(i / 3) * 7 + Math.random() * 2 + (i > 30 ? (i - 30) * 0.3 : 0),
}));

// 30-day DGA trend (H2)
export const dgaHistory = Array.from({ length: 30 }, (_, i) => ({
  day: i,
  H2: 38 + Math.sin(i / 5) * 4 + Math.random() * 2,
  CH4: 16 + Math.cos(i / 6) * 2 + Math.random() * 1.5,
  C2H2: 0.5 + (i > 20 ? (i - 20) * 0.04 : 0),
}));
```

---

## Interaction Requirements (mandatory for the prototype)

1. **Click any component on the digital twin** → drawer slides in from right with that component's detail. Components with no interesting data (e.g. tank) show a generic info panel; cooling-bank-2 shows rich detail with the alert.
2. **Click an alert row** → navigate to `/alerts/[id]`.
3. **Click a parameter tile** → navigate to `/trends?param=[id]` with that parameter pre-selected.
4. **Click "View all trends" or any mini trend card** → navigate to `/trends`.
5. **Health score hover** → tooltip showing the 5 sub-factor scores.
6. **Theme toggle in top bar** → switches between dark and light. Persist to localStorage.
7. **Asset switcher dropdown in top bar** → shows 3 mock other transformers. Selecting them doesn't actually switch (since only one has data) but shows the menu working.
8. **Left nav items** → highlight on hover, show tooltip on collapsed state. "Assets → Transformers" is the active item.

---

## Screen-by-Screen Content

### Main Dashboard (`/`)
Structure top-to-bottom:
1. Top bar with breadcrumb `Fleet > Pune-West Substation > TR-404`, asset switcher, notifications bell (with "3" badge), theme toggle, user menu.
2. **Situation strip** (sticky, below top bar): 5 compact blocks horizontally — Asset ID+name, Health score mini, Risk level, Active alarms count, Recommended action (truncated with "→"). On narrower screens, this wraps but stays on top.
3. **Main grid** (12 columns):
   - Left 7 columns: Health Score card (top) + Digital Twin (below, larger)
   - Right 5 columns: Parameter tiles in 2-column grid + DGA summary card
4. **Alerts + Actions row** (2 columns): Active alerts panel | Recommended actions panel
5. **Trends row** (3 columns): Health Score 90d mini-chart | Load vs Oil Temp scatter | DGA Trend mini-chart
6. Footer: small metadata — "Data refreshed 3s ago · Next DGA sample in 14 days · Last service 2025-11-03"

### Alert Detail (`/alerts/[id]`)
- Top: back link, severity badge, title, opened/duration/ack metadata
- Two-column: Timeline (left) | Context panel (right)
- Full-width: Parameter trace chart (Recharts, 6h window, showing fan RPM and winding temp with event markers)
- Recommended response card (bottom)
- Action buttons: "Acknowledge", "Create work order", "Silence 1h"

### Trend Analysis (`/trends`)
- Top: date range selector (24h / 7d / 30d / 90d / Custom), parameter chip selector
- Main: large multi-axis Recharts line chart with alert event markers as dots
- Two columns below: Correlations table | Anomalies detected list

### Component Drawer (overlay on dashboard)
- 480px wide, slides in from right with 240ms ease
- Dim backdrop behind (click backdrop to close)
- Header: component name, close button
- Status badge
- Live parameters specific to that component
- 24h trend sparkline
- Active alerts on that component (if any)
- Action buttons: "Create Work Order", "Acknowledge" (disabled if no active alert)

For **cooling-bank-2** specifically, the drawer must show:
- Status: Critical
- 4 sub-banks displayed as small tiles with Bank 2 red
- Live params: fan RPM (840, nominal 1200), oil pump flow (normal), ambient (32°C), top-oil (68°C)
- Sparkline of fan RPM showing the drop
- The active critical alert card
- "Likely cause" analysis: 3 bullets (bearing wear, VFD drive fault, debris)

---

## Mobile Responsive Rules

Below 768px:
- Left nav becomes a hamburger menu (slides over from left when opened)
- Situation strip becomes a vertical stack of 2-row blocks
- Digital twin stays as SVG but scales to full width
- Parameter tiles become a horizontal scrollable row (snap points)
- Alerts and actions stack vertically
- Trends become a tabbed view (one chart visible at a time)
- Component drawer becomes a full-screen modal that slides up from bottom

---

## Things to Get Right

1. **The digital twin must feel real.** Don't draw a cartoon. Look at transformer schematics on Google Images for reference. Use proper industrial conventions.
2. **Numbers alignment.** Use `tabular-nums` and mono font. Decimals align vertically in columns.
3. **No gradient decoration.** Flat colour only except for threshold bars (subtle gradient from healthy-green to warning-amber to critical-red based on value position).
4. **Loading/empty states** aren't needed — data is static.
5. **Data freshness indicators matter** — every live block shows "updated Xs ago" in tertiary text.
6. **Threshold bars** on parameter tiles should be thin (4px), showing current value as a filled portion, threshold line as a tick mark.
7. **The critical alert pulse animation** should be subtle — opacity 0.6 → 1.0 over 2s, not a jarring flash.
8. **On hover, the digital twin components** should lift slightly (brightness +8%) and show a tooltip. Pointer cursor only on interactive elements.
9. **Focus rings** — keyboard navigation must show 2px accent-coloured rings.
10. **Favicon + title** — use a simple SVG favicon (a stylised "RM" in cyan) and title "TR-404 · RM EYE".

---

## Build Order (recommended)

1. Set up Next.js project with Tailwind, shadcn/ui, install Recharts + lucide-react
2. Create `app/globals.css` with all CSS variables (dark mode default) and font imports
3. Build `lib/mock-data.ts` and `lib/types.ts`
4. Build `AppShell`, `LeftNav`, `TopBar` (static visual first, interactions later)
5. Build `DigitalTwin.tsx` — spend real time on this, it's the centerpiece
6. Build the parameter tile, health score card, alerts panel, recommended actions
7. Assemble main dashboard page
8. Build ComponentDrawer and wire up click handlers on the twin
9. Build alert detail page
10. Build trend analysis page with Recharts
11. Responsive pass — test at 375, 768, 1024, 1440
12. Polish: animations, focus states, hover states, theme toggle

---

## Final Checks Before Done

- [ ] All 4 screens build without errors
- [ ] Dark mode looks industrial-premium, not "flat black"
- [ ] The digital twin has clear hotspots, pulsing red on Cooling Bank 2
- [ ] Clicking every component opens the drawer
- [ ] Clicking alert rows navigates to detail
- [ ] Clicking parameter tiles navigates to trends
- [ ] Mobile view at 375px works without horizontal scroll
- [ ] Theme toggle works and persists
- [ ] No lorem ipsum, no placeholder text visible to user
- [ ] All numbers use JetBrains Mono
- [ ] "Updated Xs ago" text visible on live blocks
- [ ] Favicon + page title set

---

## What Sharman Wants To Know About Placeholders

Only ONE image placeholder is used in the design: the **Asset Overview transformer reference photo**. It appears in an expandable/collapsed Asset Overview card. If he wants a real photo there, he can:

1. Take or source a stock photo of an oil-filled power transformer
2. Save it as `public/tr-404.jpg`
3. Replace the placeholder `<div>` with `<Image src="/tr-404.jpg" ... />`

Otherwise, NO images are required. The digital twin itself is 100% SVG. Everything else is data, charts, and UI components.

Similarly, no custom icons are needed — Lucide covers everything. No custom illustrations — the SVG transformer IS the illustration.
