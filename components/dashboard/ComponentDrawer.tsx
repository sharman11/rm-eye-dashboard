"use client";

import { useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import type { TwinComponent, Status } from "@/lib/types";
import { activeAlerts, liveParameters } from "@/lib/mock-data";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Sparkline } from "@/components/common/Sparkline";
import { X, AlertCircle, Wrench, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ComponentDrawerProps {
  component: TwinComponent | null;
  onClose: () => void;
}

export function ComponentDrawer({ component, onClose }: ComponentDrawerProps) {
  const isOpen = component !== null;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!component) return null;

  const relatedAlerts = activeAlerts.filter((a) => a.component === component.id);
  const isCoolingBank2 = component.id === "cooling-bank-2";

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/50 transition-opacity duration-240",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 z-50 h-full bg-[var(--bg-surface)] border-l border-[var(--border-subtle)] shadow-xl transition-transform duration-[240ms] ease-out overflow-y-auto",
          "w-full sm:w-[480px]",
          "max-sm:top-auto max-sm:bottom-0 max-sm:h-[85vh] max-sm:w-full max-sm:rounded-t-2xl max-sm:border-t",
          isOpen ? "translate-x-0 max-sm:translate-y-0" : "translate-x-full max-sm:translate-y-full",
        )}
        role="dialog"
        aria-label={`${component.label} details`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-5 flex items-center justify-between z-10">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">{component.label}</h2>
            <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{component.type.toUpperCase()} component</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-5 space-y-5">
          {/* Status */}
          <div className="flex items-center gap-3">
            <StatusBadge status={component.status} pulse={component.status === "critical"} />
            {component.tapPosition && (
              <span className="text-xs text-[var(--text-secondary)]">Tap: {component.tapPosition}</span>
            )}
          </div>

          {/* Cooling Bank 2 specific content */}
          {isCoolingBank2 && <CoolingBank2Detail />}

          {/* Generic content for other components */}
          {!isCoolingBank2 && (
            <GenericComponentDetail component={component} relatedAlerts={relatedAlerts} />
          )}

          {/* Active alerts on this component */}
          {relatedAlerts.length > 0 && !isCoolingBank2 && (
            <div>
              <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-3">Active Alerts</h3>
              {relatedAlerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-2 pt-3 border-t border-[var(--border-subtle)]">
            <Button variant="outline" size="sm" className="flex-1 gap-2 text-xs">
              <FileText className="w-3.5 h-3.5" />
              Create Work Order
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 gap-2 text-xs"
              disabled={relatedAlerts.length === 0}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              Acknowledge
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

function CoolingBank2Detail() {
  const alert = activeAlerts.find((a) => a.component === "cooling-bank-2");
  const banks = [
    { label: "Bank 1", status: "healthy" as const },
    { label: "Bank 2", status: "critical" as const },
    { label: "Bank 3", status: "healthy" as const },
    { label: "Bank 4", status: "healthy" as const },
  ];

  const params: Array<{ label: string; value: string | number; nominal?: number; unit: string; status: Status }> = [
    { label: "Fan RPM", value: 840, nominal: 1200, unit: "RPM", status: "critical" },
    { label: "Oil Pump Flow", value: "Normal", unit: "", status: "healthy" },
    { label: "Ambient Temp", value: 32, unit: "\u00B0C", status: "healthy" },
    { label: "Top-Oil Temp", value: 68, unit: "\u00B0C", status: "healthy" },
  ];

  const rpmHistory = [1200, 1195, 1190, 1180, 1150, 1100, 1050, 980, 900, 840];

  return (
    <>
      {/* Sub-banks */}
      <div>
        <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-3">Cooling Banks</h3>
        <div className="grid grid-cols-4 gap-2">
          {banks.map((bank) => (
            <div
              key={bank.label}
              className={cn(
                "p-3 rounded-md border text-center",
                bank.status === "critical"
                  ? "border-[var(--status-critical)] bg-[var(--status-critical)]/10 animate-critical-pulse"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface-2)]",
              )}
            >
              <span className="text-[10px] text-[var(--text-tertiary)]">{bank.label}</span>
              <StatusBadge status={bank.status} showIcon={false} className="mt-1 text-[10px] px-1.5 py-0.5" />
            </div>
          ))}
        </div>
      </div>

      {/* Live params */}
      <div>
        <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-3">Live Parameters</h3>
        <div className="space-y-2">
          {params.map((p) => (
            <div key={p.label} className="flex items-center justify-between p-2.5 rounded-md bg-[var(--bg-surface-2)]">
              <span className="text-xs text-[var(--text-secondary)]">{p.label}</span>
              <div className="flex items-center gap-2">
                <span
                  className="font-mono text-sm font-bold"
                  style={{
                    color: p.status === "critical" ? "var(--status-critical)" :
                           p.status === "warning" ? "var(--status-warning)" :
                           "var(--text-primary)",
                  }}
                >
                  {p.value}
                </span>
                {p.unit && <span className="text-[10px] text-[var(--text-tertiary)]">{p.unit}</span>}
                {"nominal" in p && p.nominal && (
                  <span className="text-[10px] text-[var(--text-tertiary)]">/ {p.nominal}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fan RPM sparkline */}
      <div>
        <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-2">Fan RPM (24h)</h3>
        <div className="bg-[var(--bg-surface-2)] rounded-md p-3">
          <Sparkline data={rpmHistory} status="critical" width={400} height={48} />
        </div>
      </div>

      {/* Active alert card */}
      {alert && (
        <div>
          <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-3">Active Alert</h3>
          <AlertCard alert={alert} />
        </div>
      )}

      {/* Likely cause */}
      <div>
        <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-2">Likely Cause</h3>
        <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
          <li className="flex items-start gap-2">
            <Wrench className="w-3.5 h-3.5 text-[var(--text-tertiary)] flex-shrink-0 mt-0.5" />
            Bearing wear on fan motor — elevated vibration detected
          </li>
          <li className="flex items-start gap-2">
            <Wrench className="w-3.5 h-3.5 text-[var(--text-tertiary)] flex-shrink-0 mt-0.5" />
            VFD drive fault — intermittent speed control loss
          </li>
          <li className="flex items-start gap-2">
            <Wrench className="w-3.5 h-3.5 text-[var(--text-tertiary)] flex-shrink-0 mt-0.5" />
            Debris blocking airflow through radiator fins
          </li>
        </ul>
      </div>
    </>
  );
}

function GenericComponentDetail({
  component,
  relatedAlerts,
}: {
  component: TwinComponent;
  relatedAlerts: typeof activeAlerts;
}) {
  const relatedParams = component.type === "winding"
    ? liveParameters.filter((p) => ["winding-temp", "oil-temp"].includes(p.id))
    : component.type === "bushing"
    ? liveParameters.filter((p) => ["voltage-hv", "moisture"].includes(p.id))
    : liveParameters.slice(0, 2);

  return (
    <>
      {relatedParams.length > 0 && (
        <div>
          <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-3">Parameters</h3>
          <div className="space-y-2">
            {relatedParams.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-2.5 rounded-md bg-[var(--bg-surface-2)]">
                <span className="text-xs text-[var(--text-secondary)]">{p.label}</span>
                <div className="flex items-center gap-2">
                  <Sparkline data={p.history} status={p.status} width={56} height={20} />
                  <span className="font-mono text-sm font-bold text-[var(--text-primary)]">{p.value}</span>
                  <span className="text-[10px] text-[var(--text-tertiary)]">{p.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {component.type === "winding" && relatedAlerts.length > 0 && (
        <div>
          <h3 className="micro-label font-semibold text-[var(--text-secondary)] mb-3">Active Alerts</h3>
          {relatedAlerts.map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      )}

      <div className="p-3 rounded-md bg-[var(--bg-surface-2)]">
        <p className="text-xs text-[var(--text-tertiary)]">
          Component is operating within{" "}
          {component.status === "healthy" ? "normal" : "elevated"} parameters.
          {component.type === "oltc" && ` Current tap position: ${component.tapPosition}.`}
        </p>
      </div>
    </>
  );
}

function AlertCard({ alert }: { alert: (typeof activeAlerts)[number] }) {
  return (
    <div
      className={cn(
        "p-3 rounded-md border",
        alert.severity === "critical"
          ? "border-[var(--status-critical)]/30 bg-[var(--status-critical)]/5"
          : "border-[var(--status-warning)]/30 bg-[var(--status-warning)]/5",
      )}
    >
      <div className="flex items-start gap-2">
        <AlertCircle
          className={cn(
            "w-4 h-4 flex-shrink-0 mt-0.5",
            alert.severity === "critical" ? "text-[var(--status-critical)]" : "text-[var(--status-warning)]",
          )}
        />
        <div>
          <p className="text-sm font-medium text-[var(--text-primary)]">{alert.title}</p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">{alert.description}</p>
          <div className="flex items-center gap-2 mt-2 text-[10px] text-[var(--text-tertiary)]">
            <span className="font-mono">{alert.id}</span>
            <span>|</span>
            <span>{alert.duration}</span>
            {alert.acknowledged && <span className="text-[var(--status-healthy)]">Ack</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
