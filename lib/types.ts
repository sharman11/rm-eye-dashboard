export type Status = "healthy" | "warning" | "critical" | "unknown";
export type Severity = "critical" | "warning" | "info";
export type TrendDirection = "up" | "down" | "flat";

export interface Transformer {
  id: string;
  name: string;
  location: string;
  manufacturer: string;
  type: string;
  capacity: string;
  voltage: string;
  cooling: string;
  commissioned: string;
  lastService: string;
  serialNumber: string;
  operationalStatus: string;
}

export interface HealthIndicators {
  score: number;
  previousScore: number;
  risk: string;
  criticality: string;
  alarmStatus: { critical: number; warning: number; info: number };
  subFactors: SubFactor[];
  nextAction: string;
}

export interface SubFactor {
  name: string;
  score: number;
  status: Status;
}

export interface LiveParameter {
  id: string;
  label: string;
  value: number;
  unit: string;
  max: number | null;
  trend: TrendDirection;
  status: Status;
  history: number[];
}

export interface DGAGas {
  gas: string;
  name: string;
  value: number;
  unit: string;
  limit: number;
  status: Status;
  trend: TrendDirection;
}

export interface DGAData {
  status: string;
  lastSample: string;
  gases: DGAGas[];
}

export interface Alert {
  id: string;
  severity: Severity;
  title: string;
  component: string;
  openedAt: string;
  duration: string;
  acknowledged: boolean;
  acknowledgedBy?: string;
  description: string;
  correlatedParams: string[];
}

export interface RecentEvent {
  time: string;
  type: Severity | "info";
  text: string;
}

export interface RecommendedAction {
  priority: number;
  title: string;
  detail: string;
  dueWindow: string;
  linkedAlert: string | null;
}

export interface TwinComponent {
  id: string;
  label: string;
  status: Status;
  type: string;
  tapPosition?: string;
}

export interface HealthHistoryPoint {
  day: number;
  date: string;
  score: number;
}

export interface LoadTempPoint {
  time: number;
  load: number;
  oilTemp: number;
}

export interface DGAHistoryPoint {
  day: number;
  H2: number;
  CH4: number;
  C2H2: number;
}

export interface ElectricalReading {
  id: string;
  label: string;
  value: number;
  unit: string;
  nominal: number | null;
  status: Status;
}
