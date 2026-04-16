"use client";

import { liveParameters } from "@/lib/mock-data";
import { ParameterTile } from "./ParameterTile";

export function ParameterGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {liveParameters.map((p) => (
        <ParameterTile key={p.id} param={p} />
      ))}
    </div>
  );
}
