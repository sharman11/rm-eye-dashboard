"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { TimeSeriesChart } from "@/components/charts/TimeSeriesChart";
import { CorrelationChart } from "@/components/charts/CorrelationChart";
import {
  healthHistory,
  loadTempCorrelation,
  dgaHistory,
  liveParameters,
  activeAlerts,
} from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { AlertCircle, TrendingUp, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const ranges = ["24h", "7d", "30d", "90d"] as const;

const paramChips = [
  { id: "all", label: "All Parameters" },
  { id: "oil-temp", label: "Oil Temp" },
  { id: "winding-temp", label: "Winding Temp" },
  { id: "load", label: "Load" },
  { id: "moisture", label: "Moisture" },
  { id: "dga", label: "DGA" },
];

function TrendsContent() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("param") ?? "all";
  const [selectedRange, setSelectedRange] = useState<(typeof ranges)[number]>("30d");
  const [selectedParam, setSelectedParam] = useState(initialParam);

  // Build trend data based on range
  const trendDataLength =
    selectedRange === "24h" ? 24 :
    selectedRange === "7d" ? 7 * 24 :
    selectedRange === "30d" ? 30 :
    90;

  const trendData = Array.from({ length: Math.min(trendDataLength, 90) }, (_, i) => ({
    time: selectedRange === "24h" ? `${i}:00` :
          selectedRange === "7d" ? `Day ${Math.floor(i / 24) + 1}` :
          `Day ${i + 1}`,
    oilTemp: 60 + Math.sin(i / 5) * 7 + Math.random() * 3 + (i > trendDataLength * 0.7 ? (i - trendDataLength * 0.7) * 0.2 : 0),
    windingTemp: 72 + Math.sin(i / 4) * 6 + Math.random() * 2 + (i > trendDataLength * 0.6 ? (i - trendDataLength * 0.6) * 0.3 : 0),
    load: 65 + Math.sin(i / 3) * 12 + Math.random() * 3,
    moisture: 14 - (i / trendDataLength) * 3 + Math.random() * 1,
  }));

  const lines = selectedParam === "all" || selectedParam === "oil-temp" || selectedParam === "winding-temp"
    ? [
        ...(selectedParam !== "winding-temp" ? [{ dataKey: "oilTemp", color: "var(--rm-accent)", name: "Oil Temp (\u00B0C)" }] : []),
        ...(selectedParam !== "oil-temp" ? [{ dataKey: "windingTemp", color: "var(--status-warning)", name: "Winding Temp (\u00B0C)" }] : []),
        ...(selectedParam === "all" ? [{ dataKey: "load", color: "var(--status-healthy)", name: "Load (%)", strokeDasharray: "4 2" }] : []),
      ]
    : selectedParam === "load"
    ? [{ dataKey: "load", color: "var(--status-healthy)", name: "Load (%)" }]
    : selectedParam === "moisture"
    ? [{ dataKey: "moisture", color: "var(--rm-accent)", name: "Moisture (ppm)" }]
    : [
        { dataKey: "oilTemp", color: "var(--rm-accent)", name: "Oil Temp" },
        { dataKey: "windingTemp", color: "var(--status-warning)", name: "Winding Temp" },
      ];

  const anomalies = [
    { time: "14:22 today", param: "Fan RPM", description: "Sudden drop below 1000 RPM threshold", severity: "critical" as const },
    { time: "16:08 today", param: "Winding Temp", description: "Decoupling from load curve pattern", severity: "warning" as const },
    { time: "3 days ago", param: "C\u2082H\u2082", description: "Acetylene trending up, approaching limit", severity: "warning" as const },
  ];

  const correlations = [
    { params: "Load vs Oil Temp", coefficient: 0.92, strength: "Strong" },
    { params: "Oil Temp vs Winding Temp", coefficient: 0.88, strength: "Strong" },
    { params: "Ambient vs Oil Temp", coefficient: 0.65, strength: "Moderate" },
    { params: "Fan RPM vs Winding Temp", coefficient: -0.78, strength: "Strong (inverse)" },
  ];

  return (
    <div className="p-4 md:p-6 max-w-[1400px] mx-auto space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">Trend Analysis</h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">TR-404 parameter trends and correlations</p>
        </div>
        <div className="flex gap-1 rounded-md bg-[var(--bg-surface-2)] p-1">
          {ranges.map((r) => (
            <Button
              key={r}
              variant="ghost"
              size="sm"
              onClick={() => setSelectedRange(r)}
              className={cn(
                "h-7 px-3 text-xs",
                selectedRange === r
                  ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                  : "text-[var(--text-tertiary)]",
              )}
            >
              {r}
            </Button>
          ))}
        </div>
      </div>

      {/* Param chips */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {paramChips.map((chip) => (
          <Button
            key={chip.id}
            variant="outline"
            size="sm"
            onClick={() => setSelectedParam(chip.id)}
            className={cn(
              "h-7 px-3 text-xs whitespace-nowrap flex-shrink-0",
              selectedParam === chip.id
                ? "bg-[var(--rm-accent)]/10 border-[var(--rm-accent)] text-[var(--rm-accent)]"
                : "border-[var(--border-default)] text-[var(--text-secondary)]",
            )}
          >
            {chip.label}
          </Button>
        ))}
      </div>

      {/* Main chart */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-[var(--text-tertiary)]" />
          <h3 className="micro-label font-semibold text-[var(--text-secondary)]">
            {selectedParam === "dga" ? "DGA Gas Trends" : "Parameter Trends"}
          </h3>
        </div>
        {selectedParam === "dga" ? (
          <TimeSeriesChart
            data={dgaHistory.map((d, i) => ({ ...d, time: `Day ${i + 1}` }))}
            xDataKey="time"
            lines={[
              { dataKey: "H2", color: "var(--rm-accent)", name: "H\u2082 (ppm)" },
              { dataKey: "CH4", color: "var(--status-healthy)", name: "CH\u2084 (ppm)" },
              { dataKey: "C2H2", color: "var(--status-warning)", name: "C\u2082H\u2082 (ppm)" },
            ]}
            thresholds={[
              { value: 1, color: "var(--status-critical)", label: "C\u2082H\u2082 Limit" },
            ]}
            height={400}
          />
        ) : (
          <TimeSeriesChart
            data={trendData}
            xDataKey="time"
            lines={lines}
            thresholds={[
              { value: 85, color: "var(--status-warning)", label: "Oil Temp Limit" },
              { value: 110, color: "var(--status-critical)", label: "Winding Limit" },
            ]}
            height={400}
          />
        )}
      </div>

      {/* Two column: Correlations + Anomalies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Correlations */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-[var(--text-tertiary)]" />
            <h3 className="micro-label font-semibold text-[var(--text-secondary)]">Correlations</h3>
          </div>
          <CorrelationChart
            data={loadTempCorrelation}
            xDataKey="load"
            yDataKey="oilTemp"
            xLabel="Load (%)"
            yLabel="Oil Temp (\u00B0C)"
            height={240}
          />
          <div className="mt-4 space-y-2">
            {correlations.map((c) => (
              <div key={c.params} className="flex items-center justify-between py-1.5 text-xs">
                <span className="text-[var(--text-secondary)]">{c.params}</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[var(--text-primary)] font-semibold">{c.coefficient.toFixed(2)}</span>
                  <span className="text-[var(--text-tertiary)]">{c.strength}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Anomalies */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 text-[var(--text-tertiary)]" />
            <h3 className="micro-label font-semibold text-[var(--text-secondary)]">Anomalies Detected</h3>
          </div>
          <div className="space-y-3">
            {anomalies.map((a, i) => (
              <div
                key={i}
                className={cn(
                  "p-3 rounded-md border",
                  a.severity === "critical"
                    ? "border-[var(--status-critical)]/30 bg-[var(--status-critical)]/5"
                    : "border-[var(--status-warning)]/30 bg-[var(--status-warning)]/5",
                )}
              >
                <div className="flex items-start gap-2">
                  <AlertCircle
                    className={cn(
                      "w-3.5 h-3.5 flex-shrink-0 mt-0.5",
                      a.severity === "critical" ? "text-[var(--status-critical)]" : "text-[var(--status-warning)]",
                    )}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[var(--text-primary)]">{a.param}</span>
                      <span className="text-[10px] text-[var(--text-tertiary)] font-mono">{a.time}</span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{a.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TrendsPage() {
  return (
    <AppShell>
      <Suspense fallback={<div className="p-6 text-[var(--text-tertiary)]">Loading...</div>}>
        <TrendsContent />
      </Suspense>
    </AppShell>
  );
}
