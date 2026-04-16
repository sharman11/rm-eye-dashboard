"use client";

import { cn } from "@/lib/utils";

interface ThresholdBarProps {
  value: number;
  max: number;
  threshold?: number;
  className?: string;
}

export function ThresholdBar({ value, max, threshold, className }: ThresholdBarProps) {
  const percent = Math.min((value / max) * 100, 100);
  const thresholdPercent = threshold ? Math.min((threshold / max) * 100, 100) : null;

  const getBarColor = () => {
    if (percent >= 90) return "var(--status-critical)";
    if (percent >= 70) return "var(--status-warning)";
    return "var(--status-healthy)";
  };

  return (
    <div className={cn("relative w-full h-1 rounded-full bg-[var(--bg-surface-3)]", className)}>
      <div
        className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
        style={{
          width: `${percent}%`,
          background: `linear-gradient(90deg, var(--status-healthy), ${getBarColor()})`,
        }}
      />
      {thresholdPercent && (
        <div
          className="absolute top-[-2px] w-[2px] h-[calc(100%+4px)] bg-[var(--text-tertiary)]"
          style={{ left: `${thresholdPercent}%` }}
        />
      )}
    </div>
  );
}
