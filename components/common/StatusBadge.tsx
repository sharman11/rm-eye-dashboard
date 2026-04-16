"use client";

import { cn } from "@/lib/utils";
import type { Status, Severity } from "@/lib/types";
import { AlertTriangle, AlertCircle, CheckCircle2, HelpCircle } from "lucide-react";

const statusConfig: Record<Status | Severity | "info", { bg: string; text: string; icon: typeof CheckCircle2 }> = {
  healthy: { bg: "bg-[var(--status-healthy)]/10", text: "text-[var(--status-healthy)]", icon: CheckCircle2 },
  warning: { bg: "bg-[var(--status-warning)]/10", text: "text-[var(--status-warning)]", icon: AlertTriangle },
  critical: { bg: "bg-[var(--status-critical)]/10", text: "text-[var(--status-critical)]", icon: AlertCircle },
  unknown: { bg: "bg-[var(--status-unknown)]/10", text: "text-[var(--status-unknown)]", icon: HelpCircle },
  info: { bg: "bg-[var(--rm-accent)]/10", text: "text-[var(--rm-accent)]", icon: CheckCircle2 },
};

interface StatusBadgeProps {
  status: Status | Severity | "info";
  label?: string;
  className?: string;
  showIcon?: boolean;
  pulse?: boolean;
}

export function StatusBadge({ status, label, className, showIcon = true, pulse = false }: StatusBadgeProps) {
  const config = statusConfig[status] ?? statusConfig.unknown;
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        config.bg,
        config.text,
        pulse && status === "critical" && "animate-critical-pulse",
        className,
      )}
    >
      {showIcon && <Icon className="w-3 h-3" />}
      {label ?? status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
