"use client";

import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { activeAlerts } from "@/lib/mock-data";
import { AlertTriangle, ChevronRight, CircleAlert, TriangleAlert, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const severityConfig = {
  critical: {
    icon: CircleAlert,
    bg: "bg-red-500/10",
    text: "text-red-400",
    border: "border-red-500/20",
    pill: "bg-red-500/15 text-red-400",
  },
  warning: {
    icon: TriangleAlert,
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    border: "border-amber-500/20",
    pill: "bg-amber-500/15 text-amber-400",
  },
  info: {
    icon: Info,
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    border: "border-blue-500/20",
    pill: "bg-blue-500/15 text-blue-400",
  },
};

export default function AlertsPage() {
  return (
    <AppShell>
      <div className="p-4 md:p-6 max-w-[1200px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-[var(--text-primary)]">Alerts</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              {activeAlerts.length} active alert{activeAlerts.length !== 1 ? "s" : ""} for TR-404
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 text-xs font-medium">
              <CircleAlert className="w-3 h-3" />
              {activeAlerts.filter((a) => a.severity === "critical").length} Critical
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400 text-xs font-medium">
              <TriangleAlert className="w-3 h-3" />
              {activeAlerts.filter((a) => a.severity === "warning").length} Warning
            </span>
          </div>
        </div>

        {/* Alert list */}
        <div className="space-y-3">
          {activeAlerts.map((alert) => {
            const config = severityConfig[alert.severity];
            const SevIcon = config.icon;

            return (
              <Link
                key={alert.id}
                href={`/alerts/${alert.id}`}
                className={cn(
                  "block rounded-lg border p-4 transition-colors hover:bg-[var(--bg-surface-2)]",
                  config.border,
                  config.bg,
                )}
              >
                <div className="flex items-start gap-3">
                  <SevIcon className={cn("w-5 h-5 mt-0.5 flex-shrink-0", config.text)} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn("text-[10px] font-medium uppercase px-1.5 py-0.5 rounded", config.pill)}>
                        {alert.severity}
                      </span>
                      <span className="text-[10px] text-[var(--text-tertiary)] font-mono">
                        {alert.id}
                      </span>
                    </div>
                    <h3 className="text-sm font-medium text-[var(--text-primary)] mb-1">
                      {alert.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-1">
                      {alert.description}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-[10px] text-[var(--text-tertiary)]">
                      <span>Component: {alert.component}</span>
                      <span>Duration: {alert.duration}</span>
                      {alert.acknowledged && (
                        <span className="text-green-400">Ack by {alert.acknowledgedBy}</span>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[var(--text-tertiary)] flex-shrink-0 mt-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
