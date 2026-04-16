"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Zap } from "lucide-react";

export default function TransformersPage() {
  return (
    <AppShell>
      <div className="flex flex-col items-center justify-center min-h-[70vh] p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[var(--rm-accent)]/10 flex items-center justify-center mb-6">
          <Zap className="w-8 h-8 text-[var(--rm-accent)]" />
        </div>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)] mb-2">
          Transformer Fleet
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-md mb-6">
          View and manage all transformers across substations. Monitor fleet-wide health scores, compare assets, and prioritise maintenance.
        </p>
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-tertiary)]">
          Coming soon
        </span>
      </div>
    </AppShell>
  );
}
