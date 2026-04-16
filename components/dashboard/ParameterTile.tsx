"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Sparkline } from "@/components/common/Sparkline";
import { ThresholdBar } from "@/components/common/ThresholdBar";
import type { LiveParameter } from "@/lib/types";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface ParameterTileProps {
  param: LiveParameter;
}

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  flat: Minus,
};

export function ParameterTile({ param }: ParameterTileProps) {
  const TrendIcon = trendIcons[param.trend];

  return (
    <Link
      href={`/trends?param=${param.id}`}
      className={cn(
        "block rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--border-default)] transition-colors",
        "focus-visible:outline-2 focus-visible:outline-[var(--rm-accent)]",
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="micro-label">{param.label}</span>
        <Sparkline data={param.history} status={param.status} width={56} height={20} />
      </div>

      <div className="flex items-baseline gap-1.5">
        <span
          className="font-mono text-[28px] font-bold leading-none"
          style={{
            color: param.status === "warning" ? "var(--status-warning)" :
                   param.status === "critical" ? "var(--status-critical)" :
                   "var(--text-primary)",
          }}
        >
          {param.value}
        </span>
        <span className="text-sm text-[var(--text-tertiary)]">{param.unit}</span>
        <TrendIcon
          className={cn(
            "w-3.5 h-3.5 ml-1",
            param.trend === "up" && "text-[var(--status-warning)]",
            param.trend === "down" && "text-[var(--status-healthy)]",
            param.trend === "flat" && "text-[var(--text-tertiary)]",
          )}
        />
      </div>

      {param.max && (
        <div className="mt-3">
          <ThresholdBar value={param.value} max={param.max} />
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-[var(--text-tertiary)]">0</span>
            <span className="text-[10px] text-[var(--text-tertiary)] font-mono">{param.max} {param.unit}</span>
          </div>
        </div>
      )}

      <p className="text-[10px] text-[var(--text-tertiary)] mt-2">Updated 3s ago</p>
    </Link>
  );
}
