"use client";

import { useState, useCallback } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { SituationStrip } from "@/components/dashboard/SituationStrip";
import { HealthScoreCard } from "@/components/dashboard/HealthScoreCard";
import { DigitalTwin } from "@/components/dashboard/DigitalTwin";
import { ParameterGrid } from "@/components/dashboard/ParameterGrid";
import { DGASummaryCard } from "@/components/dashboard/DGASummaryCard";
import { AlertsPanel } from "@/components/dashboard/AlertsPanel";
import { RecommendedActions } from "@/components/dashboard/RecommendedActions";
import { TrendsRow } from "@/components/dashboard/TrendsRow";
import { ComponentDrawer } from "@/components/dashboard/ComponentDrawer";
import { transformer } from "@/lib/mock-data";
import type { TwinComponent } from "@/lib/types";

export default function DashboardPage() {
  const [selectedComponent, setSelectedComponent] = useState<TwinComponent | null>(null);

  const handleComponentClick = useCallback((comp: TwinComponent) => {
    setSelectedComponent(comp);
  }, []);

  const handleDrawerClose = useCallback(() => {
    setSelectedComponent(null);
  }, []);

  return (
    <AppShell>
      <SituationStrip />

      <div className="p-4 md:p-6 space-y-6 max-w-[1600px] mx-auto">
        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left column: Health + Twin */}
          <div className="lg:col-span-7 space-y-6">
            <HealthScoreCard />
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="micro-label font-semibold text-[var(--text-secondary)]">Digital Twin</h3>
                <span className="text-[10px] text-[var(--text-tertiary)]">Updated 3s ago</span>
              </div>
              <DigitalTwin onComponentClick={handleComponentClick} />
            </div>
          </div>

          {/* Right column: Parameters + DGA */}
          <div className="lg:col-span-5 space-y-6">
            <ParameterGrid />
            <DGASummaryCard />
          </div>
        </div>

        {/* Alerts + Actions row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AlertsPanel />
          <RecommendedActions />
        </div>

        {/* Trends row */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="micro-label font-semibold text-[var(--text-secondary)]">Trends</h3>
            <a href="/trends" className="text-xs text-[var(--rm-accent)] hover:underline">
              View all trends &rarr;
            </a>
          </div>
          <TrendsRow />
        </div>

        {/* Footer metadata */}
        <footer className="flex flex-wrap items-center gap-4 py-4 text-[10px] text-[var(--text-tertiary)] border-t border-[var(--border-subtle)]">
          <span>Data refreshed 3s ago</span>
          <span className="hidden sm:inline">&middot;</span>
          <span>Next DGA sample in 14 days</span>
          <span className="hidden sm:inline">&middot;</span>
          <span>Last service {transformer.lastService}</span>
        </footer>
      </div>

      {/* Component Drawer */}
      <ComponentDrawer component={selectedComponent} onClose={handleDrawerClose} />
    </AppShell>
  );
}
