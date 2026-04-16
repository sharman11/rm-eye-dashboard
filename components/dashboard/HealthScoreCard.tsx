"use client";

import { healthIndicators } from "@/lib/mock-data";
import { GaugeChart } from "@/components/charts/GaugeChart";
import { StatusBadge } from "@/components/common/StatusBadge";
import { TrendingDown, AlertTriangle, AlertCircle, ArrowRight } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function HealthScoreCard() {
  const h = healthIndicators;
  const scoreDelta = h.score - h.previousScore;

  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="micro-label font-semibold text-[var(--text-secondary)]">Health Score</h3>
        <div className="flex items-center gap-2">
          <StatusBadge status={h.risk === "Medium" ? "warning" : "healthy"} label={`${h.risk} Risk`} showIcon={false} />
          <StatusBadge status="critical" label={h.criticality} showIcon={false} />
        </div>
      </div>

      <div className="flex flex-col items-center">
        <Tooltip>
          <TooltipTrigger className="cursor-default">
            <GaugeChart value={h.score} />
          </TooltipTrigger>
          <TooltipContent className="p-3">
            <div className="space-y-1.5">
              {h.subFactors.map((sf) => (
                <div key={sf.name} className="flex items-center justify-between gap-4 text-xs">
                  <span className="text-[var(--text-secondary)]">{sf.name}</span>
                  <span className="font-mono font-semibold" style={{
                    color: sf.status === "healthy" ? "var(--status-healthy)" : "var(--status-warning)",
                  }}>
                    {sf.score}
                  </span>
                </div>
              ))}
            </div>
          </TooltipContent>
        </Tooltip>

        <div className="flex items-center gap-1.5 mt-2">
          <TrendingDown className="w-3.5 h-3.5 text-[var(--status-warning)]" />
          <span className="text-xs text-[var(--text-secondary)]">
            <span className="font-mono text-[var(--status-warning)] font-semibold">{scoreDelta}</span> from previous
          </span>
        </div>
      </div>

      {/* Alarm counts */}
      <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-[var(--border-subtle)]">
        <div className="flex items-center gap-1.5 text-xs">
          <AlertCircle className="w-3.5 h-3.5 text-[var(--status-critical)]" />
          <span className="font-mono font-semibold text-[var(--text-primary)]">{h.alarmStatus.critical}</span>
          <span className="text-[var(--text-tertiary)]">Critical</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <AlertTriangle className="w-3.5 h-3.5 text-[var(--status-warning)]" />
          <span className="font-mono font-semibold text-[var(--text-primary)]">{h.alarmStatus.warning}</span>
          <span className="text-[var(--text-tertiary)]">Warning</span>
        </div>
      </div>

      {/* Next action */}
      <div className="mt-3 p-2.5 rounded-md bg-[var(--status-warning)]/10 flex items-center gap-2">
        <ArrowRight className="w-3.5 h-3.5 text-[var(--status-warning)] flex-shrink-0" />
        <span className="text-xs text-[var(--status-warning)]">{h.nextAction}</span>
      </div>

      <p className="text-[10px] text-[var(--text-tertiary)] mt-3 text-center">Updated 3s ago</p>
    </div>
  );
}
