"use client";

import Link from "next/link";
import { activeAlerts, recentEvents } from "@/lib/mock-data";
import { StatusBadge } from "@/components/common/StatusBadge";
import { AlertCircle, Clock, CheckCircle2, ExternalLink } from "lucide-react";

export function AlertsPanel() {
  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="micro-label font-semibold text-[var(--text-secondary)]">Active Alerts</h3>
        <span className="text-xs text-[var(--text-tertiary)]">{activeAlerts.length} active</span>
      </div>

      <div className="space-y-3">
        {activeAlerts.map((alert) => (
          <Link
            key={alert.id}
            href={`/alerts/${alert.id}`}
            className="block p-3 rounded-md border border-[var(--border-subtle)] hover:border-[var(--border-default)] transition-colors group"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                  alert.severity === "critical"
                    ? "text-[var(--status-critical)] animate-critical-pulse"
                    : "text-[var(--status-warning)]"
                }`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <StatusBadge status={alert.severity} showIcon={false} />
                  <span className="text-[10px] text-[var(--text-tertiary)] font-mono">{alert.id}</span>
                </div>
                <p className="text-sm text-[var(--text-primary)] font-medium leading-tight">{alert.title}</p>
                <div className="flex items-center gap-3 mt-2 text-[10px] text-[var(--text-tertiary)]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {alert.duration}
                  </span>
                  {alert.acknowledged && (
                    <span className="flex items-center gap-1 text-[var(--status-healthy)]">
                      <CheckCircle2 className="w-3 h-3" />
                      Ack by {alert.acknowledgedBy}
                    </span>
                  )}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
            </div>
          </Link>
        ))}
      </div>

      {/* Recent events */}
      <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">
        <h4 className="micro-label text-[var(--text-tertiary)] mb-2">Event Log</h4>
        <div className="space-y-1.5 max-h-[160px] overflow-y-auto">
          {recentEvents.map((evt, i) => (
            <div key={i} className="flex items-start gap-2 text-[11px]">
              <span className="font-mono text-[var(--text-tertiary)] flex-shrink-0 w-10">{evt.time}</span>
              <span
                className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                style={{
                  backgroundColor:
                    evt.type === "critical" ? "var(--status-critical)" :
                    evt.type === "warning" ? "var(--status-warning)" :
                    "var(--text-tertiary)",
                }}
              />
              <span className="text-[var(--text-secondary)]">{evt.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
