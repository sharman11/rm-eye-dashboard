# Information Architecture & Wireframe
## Transformer Digital Twin Dashboard — RM EYE

---

## 1. Global Navigation Model

```
RM EYE
├── Fleet Overview
├── Assets
│   ├── Transformers   ←  this dashboard lives here
│   ├── Switchgear
│   ├── GIS
│   └── Motors
├── Alerts Center
├── Analytics
├── Reports
├── Maintenance
└── Settings
```

The dashboard is reached via: **Assets → Transformers → [Select transformer] → Digital Twin tab**

Tabs within the transformer detail view:
`Digital Twin (default)` · `Parameters` · `Events` · `Maintenance History` · `Documents` · `Settings`

---

## 2. Information Hierarchy (Top to Bottom)

```
┌─────────────────────────────────────────────────────────────┐
│ TIER 1  ·  SITUATION STRIP                                   │  ← 5-second read
│ Who is this asset · Is it healthy · What needs attention     │
├─────────────────────────────────────────────────────────────┤
│ TIER 2  ·  DIGITAL TWIN + LIVE VITALS                        │  ← 15-second read
│ Spatial view of asset · Real-time parameter tiles            │
├─────────────────────────────────────────────────────────────┤
│ TIER 3  ·  ALERTS + RECOMMENDED ACTIONS                      │  ← Decision layer
│ What's wrong · What to do about it                           │
├─────────────────────────────────────────────────────────────┤
│ TIER 4  ·  TRENDS & ANALYTICS                                │  ← Investigation layer
│ Historical context · Correlations · Predictive insights      │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Main Dashboard Wireframe (Desktop, 1440px)

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ ≡  RM EYE    Fleet › Pune-West Substation › TR-404                  🔍  🔔 3   👤 Arjun │
├──────┬─────────────────────────────────────────────────────────────────────────────────┤
│      │                                                                                  │
│ 🏠   │  TIER 1  —  SITUATION STRIP                                                      │
│ 🔲   │  ┌──────────────────────────────────────────────────────────────────────────┐  │
│ ⚠️   │  │ TR-404  │ Health: 78 │ Risk: MEDIUM │ Alarms: 2 │ Criticality: HIGH       │  │
│ 📊   │  │ 40 MVA  │ ▓▓▓▓▓▓▓░░░│              │ 1 crit 1w│                         │  │
│ 📄   │  │ 132/33kV│            │              │          │ ▶ Inspect cooling bank 2 │  │
│ 🔧   │  └──────────────────────────────────────────────────────────────────────────┘  │
│ ⚙️   │                                                                                  │
│      │  TIER 2  —  DIGITAL TWIN  +  LIVE VITALS                                         │
│      │  ┌────────────────────────────────────────┐  ┌──────────────────────────────┐  │
│      │  │                                         │  │  OIL TEMP         68°C   ↗   │  │
│      │  │     ┌─[HV Bushings]─┐                  │  │  ────────────────── 85° max  │  │
│      │  │     │    ⬤  ⬤  ⬤    │                  │  └──────────────────────────────┘  │
│      │  │     └────────────────┘                  │  ┌──────────────────────────────┐  │
│      │  │                                         │  │  WINDING TEMP    82°C   ↗   │  │
│      │  │    ╔═══════════════════╗                │  │  ──────────────── 110° max   │  │
│      │  │    ║                   ║  [OLTC]        │  └──────────────────────────────┘  │
│      │  │    ║      TANK         ║──⬤             │  ┌──────────────────────────────┐  │
│      │  │    ║      ⬤ core       ║                │  │  LOAD            78%    →   │  │
│      │  │    ╚═══════════════════╝                │  │  ──────────────── of 40 MVA  │  │
│      │  │       │       │                          │  └──────────────────────────────┘  │
│      │  │    ┌──┴─[Cooling]──┐                    │  ┌──────────────────────────────┐  │
│      │  │    │  ║ ║ ║ ║ ║ ║  │  ← one red ring    │  │  DGA SUMMARY     NORMAL     │  │
│      │  │    └───────────────┘                    │  │  H₂ 42  CH₄ 18  C₂H₂ <1 ppm │  │
│      │  │                                         │  └──────────────────────────────┘  │
│      │  │  ● Healthy  ● Warning  ● Critical       │  ┌──────────────────────────────┐  │
│      │  │                                         │  │  MOISTURE       12 ppm  ↘   │  │
│      │  │  Click any component for details →      │  │  ──────────────── <30 ok     │  │
│      │  └────────────────────────────────────────┘  └──────────────────────────────┘  │
│      │                                                                                  │
│      │  TIER 3  —  ALERTS  +  RECOMMENDED ACTIONS                                       │
│      │  ┌──────────────────────────────────────────┐  ┌─────────────────────────────┐ │
│      │  │  ACTIVE ALERTS (2)           View all →  │  │  RECOMMENDED ACTIONS        │ │
│      │  │  ──────────────────────────────────────  │  │  ─────────────────────────  │ │
│      │  │  🔴 CRITICAL · 2h 14m                    │  │  1️⃣  Inspect cooling bank 2 │ │
│      │  │     Cooling Bank 2 — fan RPM low         │  │      Due: within 24h        │ │
│      │  │     Since 14:22 · Acknowledged           │  │                             │ │
│      │  │                                          │  │  2️⃣  Observe winding temp   │ │
│      │  │  🟡 WARNING · 18m                        │  │      Rising trend, 48h watch│ │
│      │  │     Winding temp rising faster than load │  │                             │ │
│      │  │     Since 16:08                          │  │  3️⃣  Schedule DGA lab test  │ │
│      │  │                                          │  │      Next due in 14 days    │ │
│      │  └──────────────────────────────────────────┘  └─────────────────────────────┘ │
│      │                                                                                  │
│      │  TIER 4  —  TRENDS & ANALYTICS                                                   │
│      │  ┌──────────────────────────┐ ┌───────────────────────┐ ┌────────────────────┐ │
│      │  │ HEALTH SCORE · 90 days   │ │ LOAD vs OIL TEMP     │ │ DGA TREND · 30 days│ │
│      │  │    ╱╲                    │ │      ╱╲ correlation   │ │   ▁▂▂▃▃▄▃▃▂▂▁      │ │
│      │  │  ╱╲  ╲_    ╲_            │ │   ╱   ╲               │ │                    │ │
│      │  │ 82 → 78                  │ │   stable              │ │ H₂ steady, CH₄ flat│ │
│      │  └──────────────────────────┘ └───────────────────────┘ └────────────────────┘ │
│      │                                                                                  │
└──────┴─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Component Drill-Down Drawer (opens on right, overlay)

When a user clicks a component on the digital twin, a drawer slides in from the right (width ~480px). The main dashboard dims slightly but remains visible behind it.

```
                                          ┌────────────────────────────────────┐
                                          │  COOLING SYSTEM              ✕     │
                                          │  ────────────────────────────────  │
                                          │  Status: ⚠️ Warning                 │
                                          │  4 fan banks · 2 oil pumps         │
                                          │                                     │
                                          │  ┌──────────────────────────────┐  │
                                          │  │ Bank 1   Bank 2   Bank 3  B4 │  │
                                          │  │   ●       🔴       ●       ● │  │
                                          │  │ OK     Fan RPM    OK      OK │  │
                                          │  │         Low                    │  │
                                          │  └──────────────────────────────┘  │
                                          │                                     │
                                          │  LIVE PARAMETERS                   │
                                          │  • Ambient temp:    32°C           │
                                          │  • Top-oil temp:    68°C           │
                                          │  • Bank 2 fan RPM:  840 (nom 1200) │
                                          │  • Oil pump flow:   normal         │
                                          │                                     │
                                          │  24h TREND                         │
                                          │  [small line chart of fan RPM]     │
                                          │                                     │
                                          │  ACTIVE ALERTS                     │
                                          │  🔴 Bank 2 fan RPM low · 2h 14m    │
                                          │     → Likely bearing wear or VFD   │
                                          │                                     │
                                          │  [ Create Work Order ]  [ Ack ]    │
                                          └────────────────────────────────────┘
```

---

## 5. Alert Detail Screen (full-screen route)

Reached from clicking an alert row. Replaces the dashboard, with a "← Back to Dashboard" link preserving context.

```
┌───────────────────────────────────────────────────────────────────────┐
│ ← Back to TR-404 Digital Twin                                          │
│                                                                         │
│ 🔴 CRITICAL ALERT                                                       │
│ Cooling Bank 2 — Fan RPM below threshold                                │
│ Opened: 14:22 · Duration: 2h 14m · Acknowledged by: S. Nair             │
│                                                                         │
│ ┌──────────────────────────────┐  ┌────────────────────────────────┐  │
│ │ TIMELINE                      │  │ CONTEXT                        │  │
│ │ 14:22  Threshold breach       │  │ Component: Cooling Bank 2      │  │
│ │ 14:23  Alert raised           │  │ Last service: 2024-11-12       │  │
│ │ 14:45  Acknowledged (S. Nair) │  │ Similar events: 3 in 90 days   │  │
│ │ 15:10  Work order created     │  │ Correlated params: winding temp│  │
│ │ 16:08  Winding temp warning   │  │                                │  │
│ └──────────────────────────────┘  └────────────────────────────────┘  │
│                                                                         │
│ ┌─────────────────────────────────────────────────────────────────┐   │
│ │ PARAMETER TRACE  (last 6 hours, fan RPM & winding temp)          │   │
│ │ [line chart with event markers]                                   │   │
│ └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│ ┌─ Recommended response ─────────────────────────────────────────┐    │
│ │ 1. Visual inspection of Bank 2 within 24h                       │    │
│ │ 2. Check VFD drive logs for fault codes                         │    │
│ │ 3. If winding temp exceeds 95°C, reduce load to 60%             │    │
│ └────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────┘
```

---

## 6. Trend Analysis View

Full-screen trending and correlation workspace. Reached via the "View all trends" link or clicking a trend chart on the main dashboard.

```
┌───────────────────────────────────────────────────────────────────────┐
│ Trends · TR-404              [Last 24h | 7d | 30d | 90d | Custom]     │
│                                                                         │
│ Parameters: [Oil Temp ×] [Winding Temp ×] [Load ×]  + Add              │
│                                                                         │
│ ┌─────────────────────────────────────────────────────────────────┐   │
│ │                                                                   │   │
│ │  [multi-axis time series chart]                                   │   │
│ │                                                                   │   │
│ │  markers: ⚠️ alert events · 🔧 maintenance · 🔄 load switching    │   │
│ │                                                                   │   │
│ └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│ ┌──────────────────────┐  ┌──────────────────────────────────────┐    │
│ │ CORRELATIONS         │  │ ANOMALIES DETECTED                   │    │
│ │ Oil↔Load:      0.89  │  │ • Winding temp decoupled from load   │    │
│ │ Winding↔Load:  0.72⚠ │  │   starting 14:22 today               │    │
│ │ H₂↔Winding:    0.14  │  │ • Fan RPM deviation first seen 13:55 │    │
│ └──────────────────────┘  └──────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────┘
```

---

## 7. Mobile Adaptation (≤768px)

Single-column vertical stack. Every tier remains, re-ranked for a field technician's one-handed phone use.

```
┌────────────────────────┐
│ ☰  TR-404         🔔3 │
├────────────────────────┤
│                        │
│ Health    Risk    Alm  │
│   78     MED      2    │
│ ▓▓▓▓▓▓▓░               │
│                        │
│ ▶ Inspect cooling      │
│   bank 2   within 24h  │
│                        │
├────────────────────────┤
│  [Digital Twin SVG]    │
│  (tappable components) │
│                        │
├────────────────────────┤
│ ◀ Live Parameters      ▶│
│ ┌────────┐ swipeable    │
│ │Oil Temp│ cards        │
│ │  68°C  │              │
│ │  ↗     │              │
│ └────────┘              │
├────────────────────────┤
│ ACTIVE ALERTS          │
│ 🔴 Cooling Bank 2  >  │
│ 🟡 Winding temp    >  │
├────────────────────────┤
│ TRENDS                 │
│ Health · Load · DGA    │
│ [collapsible sections] │
└────────────────────────┘
```

---

## 8. Interaction Map (for the clickable prototype)

| From | Element | Action | To |
|---|---|---|---|
| Main dashboard | Digital twin component | Click | Drill-down drawer (right) |
| Main dashboard | Alert row | Click | Alert detail screen |
| Main dashboard | Parameter tile | Click | Trend analysis view (scoped to that param) |
| Main dashboard | Trend chart | Click | Trend analysis view (full) |
| Main dashboard | Health score | Hover/click | Health breakdown tooltip |
| Drill-down drawer | Close (×) | Click | Back to main dashboard |
| Alert detail | ← Back | Click | Main dashboard |
| Any screen | Asset switcher | Click | Switch to another transformer |
| Any screen | Left nav | Click | Other RM EYE modules |

---

## 9. Responsive Breakpoints

- **≥1440px** — Full 3-column layout as wireframed
- **1024–1439px** — Parameter tiles reflow to 2 columns, trends stack vertically
- **768–1023px** — Twin and parameters stack; trends become tabs
- **≤767px** — Full mobile vertical stack
