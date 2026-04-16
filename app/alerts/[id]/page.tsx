"use client";

import { use } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { StatusBadge } from "@/components/common/StatusBadge";
import { TimeSeriesChart } from "@/components/charts/TimeSeriesChart";
import { activeAlerts, recentEvents, recommendedActions } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  AlertCircle,
  BellOff,
  FileText,
  Wrench,
} from "lucide-react";

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

// Generate 6h fan RPM + winding temp chart data
const chartData = Array.from({ length: 72 }, (_, i) => {
  const hour = 10 + i * (6 / 72);
  const hourStr = `${Math.floor(hour)}:${String(Math.round((hour % 1) * 60)).padStart(2, "0")}`;
  const isPostEvent = i > 48;
  return {
    time: hourStr,
    fanRPM: isPostEvent
      ? 1200 - (i - 48) * 15 + seededRandom(i * 2) * 20
      : 1200 + Math.sin(i / 5) * 20 + seededRandom(i * 2 + 1) * 10,
    windingTemp: isPostEvent
      ? 76 + (i - 48) * 0.3 + seededRandom(i * 3) * 0.5
      : 74 + Math.sin(i / 8) * 2 + seededRandom(i * 3 + 1) * 1,
  };
});

export default function AlertDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const alert = activeAlerts.find((a) => a.id === id) ?? activeAlerts[0];

  const linkedAction = recommendedActions.find((a) => a.linkedAlert === alert.id);

  return (
    <AppShell>
      <div className="p-4 md:p-6 max-w-[1200px] mx-auto space-y-6">
        {/* Back link + header */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-start gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <StatusBadge
                  status={alert.severity}
                  pulse={alert.severity === "critical"}
                />
                <span className="text-xs font-mono text-[var(--text-tertiary)]">{alert.id}</span>
              </div>
              <h1 className="text-xl font-semibold text-[var(--text-primary)]">{alert.title}</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-2">{alert.description}</p>
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap gap-4 text-xs text-[var(--text-tertiary)] sm:flex-col sm:items-end">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Opened: {new Date(alert.openedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Duration: {alert.duration}</span>
              </div>
              {alert.acknowledged && (
                <div className="flex items-center gap-1.5 text-[var(--status-healthy)]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Ack by {alert.acknowledgedBy}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Two column: Timeline + Context */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Timeline */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-4">Event Timeline</h3>
            <div className="space-y-3">
              {recentEvents.map((evt, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor:
                          evt.type === "critical" ? "var(--status-critical)" :
                          evt.type === "warning" ? "var(--status-warning)" :
                          "var(--border-default)",
                      }}
                    />
                    {i < recentEvents.length - 1 && (
                      <div className="w-px h-6 bg-[var(--border-subtle)] mt-1" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-[var(--text-primary)]">{evt.text}</p>
                    <span className="text-[10px] font-mono text-[var(--text-tertiary)]">{evt.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Context */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
            <h3 className="micro-label font-semibold text-[var(--text-secondary)]">Context</h3>

            <div className="space-y-3">
              <div className="p-3 rounded-md bg-[var(--bg-surface-2)]">
                <span className="micro-label">Component</span>
                <p className="text-sm font-medium text-[var(--text-primary)] mt-1">{alert.component}</p>
              </div>
              <div className="p-3 rounded-md bg-[var(--bg-surface-2)]">
                <span className="micro-label">Correlated Parameters</span>
                <div className="flex gap-2 mt-1">
                  {alert.correlatedParams.map((p) => (
                    <span key={p} className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--bg-surface-3)] text-[var(--text-secondary)]">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
              {linkedAction && (
                <div className="p-3 rounded-md bg-[var(--status-warning)]/5 border border-[var(--status-warning)]/20">
                  <span className="micro-label text-[var(--status-warning)]">Recommended Response</span>
                  <p className="text-sm font-medium text-[var(--text-primary)] mt-1">{linkedAction.title}</p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">{linkedAction.detail}</p>
                  <p className="text-[10px] text-[var(--text-tertiary)] mt-2">{linkedAction.dueWindow}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Parameter trace chart */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-4">
            Parameter Trace (6h window)
          </h3>
          <TimeSeriesChart
            data={chartData}
            xDataKey="time"
            lines={[
              { dataKey: "fanRPM", color: "var(--status-critical)", name: "Fan RPM" },
              { dataKey: "windingTemp", color: "var(--status-warning)", name: "Winding Temp (\u00B0C)" },
            ]}
            thresholds={[
              { value: 1000, color: "var(--status-warning)", label: "RPM Warning" },
              { value: 95, color: "var(--status-critical)", label: "Temp Critical" },
            ]}
            height={320}
          />
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3">
          <Button
            className="gap-2"
            variant={alert.acknowledged ? "outline" : "default"}
            disabled={alert.acknowledged}
          >
            <CheckCircle2 className="w-4 h-4" />
            {alert.acknowledged ? "Acknowledged" : "Acknowledge"}
          </Button>
          <Button variant="outline" className="gap-2">
            <FileText className="w-4 h-4" />
            Create Work Order
          </Button>
          <Button variant="outline" className="gap-2">
            <BellOff className="w-4 h-4" />
            Silence 1h
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
