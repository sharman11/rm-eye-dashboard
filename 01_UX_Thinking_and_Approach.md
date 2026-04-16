# Transformer Digital Twin Dashboard — RM EYE
## UX Thinking & Approach

---

## 1. Understanding the Problem

RM EYE is an industrial monitoring platform. The users are not consumers — they are engineers responsible for multi-million-dollar assets whose failure can cause grid outages, fires, or extended downtime costing lakhs per hour.

The assignment asks for a "Digital Twin" dashboard. It's tempting to read that as "make a cool 3D transformer." But a Digital Twin, from a UX perspective, isn't a 3D render. It's a **decision surface** — a single screen where the physical asset, its live state, and the recommended action collapse into one view.

The real problem this dashboard solves is compressing the cognitive distance between "something is happening inside the transformer" and "I know what to do next." Today, that distance is bridged by jumping between SCADA screens, DGA reports, maintenance logs, and Excel trends. The dashboard's job is to replace that scavenger hunt with a single glance.

**The one-line reframe:** The dashboard is not a dashboard. It is a triage surface.

---

## 2. Users & What They Actually Need

Five user types were specified. They cluster into two real jobs-to-be-done:

| Job | Users | What they need in <5 seconds |
|---|---|---|
| **"Is it OK right now?"** | Plant operators, maintenance engineers, service teams | Health status, active alarms, recommended action |
| **"Is it getting worse?"** | Asset managers, reliability engineers | Trend direction, risk trajectory, parameter degradation over weeks/months |

A single dashboard must serve both without forcing either to dig. This drove the top-to-bottom hierarchy: **status first, then trend, then detail.**

### Pain points observed in industrial monitoring tools (from domain research)
- **Data dumps, not decisions.** Most tools show every parameter at once. Users have to be the analyst.
- **Alarm fatigue.** When everything yellow-flashes, nothing matters. Severity and actionability must be explicit.
- **Disconnected views.** The transformer schematic, the temperature graph, and the alarm list live in different tabs. The user re-assembles them mentally.
- **No "so what."** A number without a threshold, trend, or recommendation is a question, not an answer.

---

## 3. How I Structured the Dashboard

The screen is organised in **four descending altitudes of information**, matching how an engineer actually reads a situation:

### Altitude 1 — Situation strip (top bar)
Health score, risk level, active alarm count, criticality tier, next recommended action. Five numbers. If a user reads nothing else, they get a correct mental model. Think of it as the flight deck above the windshield.

### Altitude 2 — The Digital Twin (hero, left-center)
A clean, schematic SVG of the transformer with **component-level health hotspots**. Bushings, OLTC, tank, cooling bank, windings, neutral CT — each rendered as a clickable region with a colored status ring. This is the creative centerpiece of the assignment. It turns the abstract asset into a spatial object users can point at.

Clicking a component doesn't navigate away — it opens a contextual drawer on the right showing that component's parameters, trends, and alerts. The main context is never lost.

### Altitude 3 — Live parameters & alerts (right column + below twin)
Live parameter tiles (oil temp, winding temp, load, voltage, DGA summary) shown as sparkline cards — value + trend direction + threshold band. Active alerts and recent events as a scannable timeline. These are the "what's moving right now" signals.

### Altitude 4 — Trends & recommended actions (below the fold)
Historical trend charts, load-vs-temperature correlation, health score trajectory over 90 days, and the recommended actions panel. This is where reliability engineers live. For operators, it's reference material.

### Navigation shell
Left rail with the standard RM EYE global nav (Assets, Alerts, Analytics, Reports, Settings). Top bar with breadcrumb (Fleet > Substation > Transformer TR-404). Asset switcher dropdown so engineers managing a fleet can jump between transformers without back-clicks.

---

## 4. Why I Prioritised Certain Information

**Health score gets the biggest number on the screen.** It's the "vitals" of the transformer. Every user, regardless of role, anchors on this first. It's computed (not measured), so it's shown with the sub-factors that drive it on hover — never a black box.

**Recommended action is surfaced at the top, not buried at the bottom.** The most valuable question the dashboard can answer is "what do I do?" Hiding the answer is a design failure.

**The digital twin is visual, not decorative.** It uses position to encode meaning — users point at the bushing because they can see the bushing. This is faster than reading "Bushing HV-3 showing elevated capacitance" in a list of 40 rows.

**Trends are collapsed by default.** Not every user needs them every session. But they're one click away, not one page away.

**DGA is treated as a first-class module, not a number.** For power transformers, dissolved gas analysis is the single most predictive health signal. The dashboard shows key gases (H₂, CH₄, C₂H₂, CO, CO₂) with their individual trend arrows and a Duval triangle indicator for fault classification. This is what makes the design feel credible to actual engineers.

**Color is used functionally, not decoratively.** Green/amber/red has one meaning only: operational state. It's never used for branding, charts, or UI chrome. This is non-negotiable in industrial software — misusing red destroys trust instantly.

---

## 5. UX Decisions & Rationale (Task D)

### Why dark mode as the default
Control room operators run these screens for 8–12 hour shifts. Dark backgrounds reduce eye fatigue, make warning colours pop harder, and match the established aesthetic of industrial monitoring tools (Grafana, Honeywell Experion, GE APM, ABB Ability). A light-mode toggle is included for site visits and daylight reporting.

### Why the digital twin is 2D schematic, not 3D render
A 3D transformer looks impressive in a demo and useless in daily work. It requires rotation to find components, takes longer to parse, and adds no diagnostic value. A flat, labeled schematic is faster to scan, loads instantly, and maps 1:1 to how engineers draw transformers on whiteboards.

### Why component status uses rings, not fills
A green-filled bushing makes the bushing itself green, which is meaningless. A green ring around the bushing says "this component's status is green" — the ring is the indicator, the component is the subject. Clearer semantics.

### Why alerts are a timeline, not a table
Industrial events have temporal context — "oil temp rose 4°C over 20 minutes" means something different from "oil temp is 82°C." A vertical timeline with timestamps and duration bars shows the event shape. Tables flatten that.

### Why numbers are set in a monospace font
Load currents, temperatures, and gas ppm values are compared scan-vertically across cards. Proportional fonts make "124" and "189" different widths. Monospace (JetBrains Mono) aligns digits for fast comparison.

### Why there's a "last updated" timestamp on every data block
In industrial monitoring, stale data is worse than no data. A user acting on a 3-hour-old reading is dangerous. Every live block shows its freshness; stale blocks visually degrade.

### Why the recommended action card is yellow-bordered, not red
Recommendations are advisory, not emergencies. Red is reserved for active alarms. A yellow border says "pay attention" without triggering alarm-response muscle memory.

### Why drill-down opens as a drawer, not a new page
Context is everything. An engineer investigating a hot bushing needs to see the bushing detail without losing sight of the cooling system it might be related to. A side drawer preserves the parent view; a new page destroys it.

### Mobile adaptation logic
Field technicians check the dashboard from phones, often in a substation yard. The mobile view collapses the four altitudes into a single vertical scroll: situation strip → health card → twin (simplified, tappable components) → alerts → trends. Parameters become a swipeable carousel. Nothing is removed, just re-ranked.

---

## 6. Assumptions Made

- This is a single-asset view. The fleet-level view is a separate screen reached via the left rail.
- The user has permission to view but not necessarily to acknowledge/clear alarms (permissions are role-based in industrial software; acknowledge buttons are shown but may be disabled).
- Real-time data is pushed via WebSocket with ~5 second refresh for critical parameters, ~5 minute for DGA.
- The dashboard is the landing page after selecting a transformer from the asset tree — not the homepage of RM EYE itself.
- Threshold values shown are illustrative (based on IEEE C57.104 guidance ranges for DGA and typical oil-filled transformer temperature limits).

---

## 7. Success Metrics (if this shipped)

- **Time-to-action:** Seconds from dashboard load to user identifying the next task. Target: under 15 seconds for an abnormal state.
- **Drill-down efficiency:** Percentage of investigations completed without leaving the dashboard screen. Target: >70%.
- **Alert acknowledgment rate:** Percentage of active alerts acknowledged within their severity-defined SLA window. Target: >95% for critical.
- **Mobile usage share:** Field use on phones vs desktop. Indicates whether the responsive design is actually usable in the yard.
