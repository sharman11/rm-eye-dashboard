"use client";

import { dgaData } from "@/lib/mock-data";
import { StatusBadge } from "@/components/common/StatusBadge";
import { ThresholdBar } from "@/components/common/ThresholdBar";
import { FlaskConical, TrendingUp, Minus } from "lucide-react";

export function DGASummaryCard() {
  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-[var(--text-tertiary)]" />
          <h3 className="micro-label font-semibold text-[var(--text-secondary)]">DGA Analysis</h3>
        </div>
        <StatusBadge status="healthy" label={dgaData.status} showIcon={false} />
      </div>

      <div className="space-y-2.5">
        {dgaData.gases.map((gas) => (
          <div key={gas.gas} className="flex items-center gap-3">
            <span className="w-10 text-xs font-mono text-[var(--text-secondary)] flex-shrink-0">{gas.gas}</span>
            <div className="flex-1 min-w-0">
              <ThresholdBar value={gas.value} max={gas.limit} />
            </div>
            <span
              className="w-12 text-right font-mono text-xs font-semibold"
              style={{
                color: gas.status === "warning" ? "var(--status-warning)" : "var(--text-primary)",
              }}
            >
              {gas.value}
            </span>
            <span className="text-[10px] text-[var(--text-tertiary)] w-8">/ {gas.limit}</span>
            {gas.trend === "up" ? (
              <TrendingUp className="w-3 h-3 text-[var(--status-warning)]" />
            ) : (
              <Minus className="w-3 h-3 text-[var(--text-tertiary)]" />
            )}
          </div>
        ))}
      </div>

      <p className="text-[10px] text-[var(--text-tertiary)] mt-3">
        Last sample: {dgaData.lastSample}
      </p>
    </div>
  );
}
