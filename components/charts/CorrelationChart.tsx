"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface CorrelationChartProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  xDataKey: string;
  yDataKey: string;
  xLabel: string;
  yLabel: string;
  color?: string;
  height?: number;
}

export function CorrelationChart({
  data,
  xDataKey,
  yDataKey,
  xLabel,
  yLabel,
  color = "var(--rm-accent)",
  height = 300,
}: CorrelationChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--border-subtle)"
        />
        <XAxis
          dataKey={xDataKey}
          name={xLabel}
          tick={{ fontSize: 10, fill: "var(--text-tertiary)", fontFamily: "var(--font-jetbrains)" }}
          tickLine={false}
          axisLine={{ stroke: "var(--border-subtle)" }}
          label={{ value: xLabel, position: "bottom", fill: "var(--text-tertiary)", fontSize: 10, offset: 0 }}
        />
        <YAxis
          dataKey={yDataKey}
          name={yLabel}
          tick={{ fontSize: 10, fill: "var(--text-tertiary)", fontFamily: "var(--font-jetbrains)" }}
          tickLine={false}
          axisLine={false}
          width={45}
          label={{ value: yLabel, angle: -90, position: "insideLeft", fill: "var(--text-tertiary)", fontSize: 10 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-default)",
            borderRadius: "6px",
            fontSize: "12px",
          }}
          cursor={{ strokeDasharray: "3 3" }}
        />
        <Scatter data={data} fill={color} fillOpacity={0.6} r={3} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
