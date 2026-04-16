import type {
  Transformer,
  HealthIndicators,
  LiveParameter,
  DGAData,
  Alert,
  RecentEvent,
  RecommendedAction,
  TwinComponent,
  HealthHistoryPoint,
  LoadTempPoint,
  DGAHistoryPoint,
} from "./types";

export const transformer: Transformer = {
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

export const healthIndicators: HealthIndicators = {
  score: 78,
  previousScore: 82,
  risk: "Medium",
  criticality: "High",
  alarmStatus: { critical: 1, warning: 1, info: 0 },
  subFactors: [
    { name: "DGA Health", score: 92, status: "healthy" },
    { name: "Thermal", score: 71, status: "warning" },
    { name: "Mechanical", score: 85, status: "healthy" },
    { name: "Insulation", score: 88, status: "healthy" },
    { name: "Age Factor", score: 76, status: "healthy" },
  ],
  nextAction: "Inspect Cooling Bank 2 within 24h",
};

export const liveParameters: LiveParameter[] = [
  { id: "oil-temp", label: "Oil Temperature", value: 68, unit: "\u00B0C", max: 85, trend: "up", status: "healthy", history: [62,63,63,64,65,66,67,68,68,68] },
  { id: "winding-temp", label: "Winding Temperature", value: 82, unit: "\u00B0C", max: 110, trend: "up", status: "warning", history: [72,73,74,76,78,79,80,81,82,82] },
  { id: "ambient", label: "Ambient Temperature", value: 32, unit: "\u00B0C", max: null, trend: "flat", status: "healthy", history: [31,31,31,32,32,32,32,32,32,32] },
  { id: "load", label: "Load", value: 78, unit: "%", max: 100, trend: "flat", status: "healthy", history: [75,76,77,78,78,78,78,78,78,78] },
  { id: "voltage-hv", label: "Voltage (HV)", value: 131.2, unit: "kV", max: 138, trend: "flat", status: "healthy", history: [131,131.1,131.2,131.2,131.2,131.2,131.2,131.2,131.2,131.2] },
  { id: "moisture", label: "Oil Moisture", value: 12, unit: "ppm", max: 30, trend: "down", status: "healthy", history: [15,14,14,13,13,12,12,12,12,12] },
];

export const dgaData: DGAData = {
  status: "Normal",
  lastSample: "2026-04-15 03:00",
  gases: [
    { gas: "H\u2082", name: "Hydrogen", value: 42, unit: "ppm", limit: 100, status: "healthy", trend: "flat" },
    { gas: "CH\u2084", name: "Methane", value: 18, unit: "ppm", limit: 120, status: "healthy", trend: "flat" },
    { gas: "C\u2082H\u2086", name: "Ethane", value: 8, unit: "ppm", limit: 65, status: "healthy", trend: "flat" },
    { gas: "C\u2082H\u2084", name: "Ethylene", value: 4, unit: "ppm", limit: 50, status: "healthy", trend: "flat" },
    { gas: "C\u2082H\u2082", name: "Acetylene", value: 0.8, unit: "ppm", limit: 1, status: "warning", trend: "up" },
    { gas: "CO", name: "Carbon Monoxide", value: 180, unit: "ppm", limit: 350, status: "healthy", trend: "flat" },
    { gas: "CO\u2082", name: "Carbon Dioxide", value: 1240, unit: "ppm", limit: 2500, status: "healthy", trend: "flat" },
  ],
};

export const activeAlerts: Alert[] = [
  {
    id: "ALT-2026-0416-0142",
    severity: "critical",
    title: "Cooling Bank 2 \u2014 Fan RPM below threshold",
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

export const recentEvents: RecentEvent[] = [
  { time: "16:08", type: "warning", text: "Winding temp warning raised" },
  { time: "15:10", type: "info", text: "Work order WO-8834 created by S. Nair" },
  { time: "14:45", type: "info", text: "Critical alert acknowledged by S. Nair" },
  { time: "14:23", type: "critical", text: "Cooling Bank 2 fan RPM alert raised" },
  { time: "14:22", type: "info", text: "Threshold breach detected \u2014 Bank 2" },
  { time: "13:55", type: "info", text: "First deviation observed on Bank 2 fan RPM" },
  { time: "08:00", type: "info", text: "Daily DGA reading \u2014 all gases normal" },
];

export const recommendedActions: RecommendedAction[] = [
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
    detail: "If temp exceeds 95\u00B0C, reduce load to 60% and escalate.",
    dueWindow: "Next 48 hours",
    linkedAlert: "ALT-2026-0416-0148",
  },
  {
    priority: 3,
    title: "Schedule DGA lab test",
    detail: "Routine 6-month DGA oil sample due. C\u2082H\u2082 showing early uptick \u2014 worth validating offline.",
    dueWindow: "Within 14 days",
    linkedAlert: null,
  },
];

export const componentsOnTwin: TwinComponent[] = [
  { id: "hv-bushing-a", label: "HV Bushing A", status: "healthy", type: "bushing" },
  { id: "hv-bushing-b", label: "HV Bushing B", status: "healthy", type: "bushing" },
  { id: "hv-bushing-c", label: "HV Bushing C", status: "healthy", type: "bushing" },
  { id: "lv-bushing-a", label: "LV Bushing a", status: "healthy", type: "bushing" },
  { id: "lv-bushing-b", label: "LV Bushing b", status: "healthy", type: "bushing" },
  { id: "lv-bushing-c", label: "LV Bushing c", status: "healthy", type: "bushing" },
  { id: "lv-bushing-n", label: "LV Neutral", status: "healthy", type: "bushing" },
  { id: "oltc", label: "OLTC", status: "healthy", type: "oltc", tapPosition: "11 of 17" },
  { id: "tank", label: "Main Tank", status: "healthy", type: "tank" },
  { id: "windings", label: "Core & Windings", status: "warning", type: "winding" },
  { id: "cooling-bank-1", label: "Cooling Bank 1", status: "healthy", type: "cooling" },
  { id: "cooling-bank-2", label: "Cooling Bank 2", status: "critical", type: "cooling" },
  { id: "cooling-bank-3", label: "Cooling Bank 3", status: "healthy", type: "cooling" },
  { id: "cooling-bank-4", label: "Cooling Bank 4", status: "healthy", type: "cooling" },
  { id: "conservator", label: "Conservator", status: "healthy", type: "conservator" },
];

// Seeded pseudo-random to avoid hydration mismatches
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

const FIXED_NOW = new Date("2026-04-16T16:30:00+05:30").getTime();

export const healthHistory: HealthHistoryPoint[] = Array.from({ length: 90 }, (_, i) => ({
  day: i,
  date: new Date(FIXED_NOW - (89 - i) * 86400000).toISOString().split("T")[0],
  score: Math.round(85 - (i / 90) * 7 + Math.sin(i / 8) * 3),
}));

export const loadTempCorrelation: LoadTempPoint[] = Array.from({ length: 48 }, (_, i) => ({
  time: i,
  load: 65 + Math.sin(i / 3) * 10 + seededRandom(i * 3 + 1) * 3,
  oilTemp: 60 + Math.sin(i / 3) * 7 + seededRandom(i * 3 + 2) * 2 + (i > 30 ? (i - 30) * 0.3 : 0),
}));

export const dgaHistory: DGAHistoryPoint[] = Array.from({ length: 30 }, (_, i) => ({
  day: i,
  H2: 38 + Math.sin(i / 5) * 4 + seededRandom(i * 5 + 100) * 2,
  CH4: 16 + Math.cos(i / 6) * 2 + seededRandom(i * 5 + 200) * 1.5,
  C2H2: 0.5 + (i > 20 ? (i - 20) * 0.04 : 0),
}));
