"use client";

import { transformer, healthIndicators, activeAlerts } from "@/lib/mock-data";
import { AlertCircle, AlertTriangle, Activity, Shield, ArrowRight } from "lucide-react";

export function SituationStrip() {
  const h = healthIndicators;
  const critCount = activeAlerts.filter((a) => a.severity === "critical").length;
  const warnCount = activeAlerts.filter((a) => a.severity === "warning").length;

  return (
    <div className="sticky top-0 z-20 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 backdrop-blur-sm">
      <div className="flex items-stretch gap-px overflow-x-auto px-4 py-2">
        {/* Asset ID */}
        <StripBlock>
          <span className="micro-label">Asset</span>
          <span className="font-mono text-sm font-bold text-[var(--text-primary)]">{transformer.id}</span>
          <span className="text-[10px] text-[var(--text-tertiary)] truncate max-w-[140px]">{transformer.location}</span>
        </StripBlock>

        {/* Health Score */}
        <StripBlock>
          <span className="micro-label">Health</span>
          <div className="flex items-baseline gap-1">
            <Activity className="w-3.5 h-3.5 text-[var(--status-warning)]" />
            <span className="font-mono text-lg font-bold" style={{
              color: h.score >= 85 ? "var(--status-healthy)" : h.score >= 60 ? "var(--status-warning)" : "var(--status-critical)",
            }}>
              {h.score}
            </span>
            <span className="text-[10px] text-[var(--text-tertiary)]">/ 100</span>
          </div>
        </StripBlock>

        {/* Risk */}
        <StripBlock>
          <span className="micro-label">Risk</span>
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-[var(--status-warning)]" />
            <span className="text-sm font-semibold text-[var(--status-warning)]">{h.risk}</span>
          </div>
        </StripBlock>

        {/* Active Alarms */}
        <StripBlock>
          <span className="micro-label">Alarms</span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-[var(--status-critical)]" />
              <span className="font-mono text-sm font-bold text-[var(--status-critical)]">{critCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-[var(--status-warning)]" />
              <span className="font-mono text-sm font-bold text-[var(--status-warning)]">{warnCount}</span>
            </div>
          </div>
        </StripBlock>

        {/* Next Action */}
        <StripBlock className="min-w-[200px]">
          <span className="micro-label">Next Action</span>
          <div className="flex items-center gap-1.5">
            <ArrowRight className="w-3.5 h-3.5 text-[var(--rm-accent)] flex-shrink-0" />
            <span className="text-xs text-[var(--text-primary)] truncate">{h.nextAction}</span>
          </div>
        </StripBlock>
      </div>
    </div>
  );
}

function StripBlock({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-0.5 px-4 py-1.5 min-w-[120px] flex-shrink-0 ${className ?? ""}`}>
      {children}
    </div>
  );
}
