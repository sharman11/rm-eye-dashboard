"use client";

import { recommendedActions } from "@/lib/mock-data";
import { Wrench, Eye, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";

const priorityIcons = [Wrench, Eye, FlaskConical];

export function RecommendedActions() {
  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="micro-label font-semibold text-[var(--text-secondary)]">Recommended Actions</h3>
      </div>

      <div className="space-y-3">
        {recommendedActions.map((action) => {
          const Icon = priorityIcons[action.priority - 1] ?? Wrench;
          return (
            <div
              key={action.priority}
              className="p-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-2)]"
            >
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-7 h-7 rounded-md bg-[var(--bg-surface-3)] flex-shrink-0">
                  <span className="font-mono text-xs font-bold text-[var(--rm-accent)]">
                    {action.priority}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
                    <h4 className="text-sm font-medium text-[var(--text-primary)]">{action.title}</h4>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">{action.detail}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] text-[var(--text-tertiary)]">{action.dueWindow}</span>
                    {action.linkedAlert && (
                      <span className="text-[10px] text-[var(--rm-accent)] font-mono">{action.linkedAlert}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Button
        variant="outline"
        size="sm"
        className="w-full mt-3 text-xs border-[var(--border-default)] text-[var(--text-secondary)]"
      >
        Create Work Order
      </Button>
    </div>
  );
}
