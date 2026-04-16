"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from "recharts";

interface TimeSeriesChartProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  lines: {
    dataKey: string;
    color: string;
    name: string;
    strokeDasharray?: string;
  }[];
  xDataKey: string;
  height?: number;
  thresholds?: { value: number; color: string; label: string }[];
}

export function TimeSeriesChart({
  data,
  lines,
  xDataKey,
  height = 300,
  thresholds,
}: TimeSeriesChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="var(--border-subtle)"
          vertical={false}
        />
        <XAxis
          dataKey={xDataKey}
          tick={{ fontSize: 10, fill: "var(--text-tertiary)" }}
          tickLine={false}
          axisLine={{ stroke: "var(--border-subtle)" }}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "var(--text-tertiary)", fontFamily: "var(--font-jetbrains)" }}
          tickLine={false}
          axisLine={false}
          width={40}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-default)",
            borderRadius: "6px",
            fontSize: "12px",
            color: "var(--text-primary)",
          }}
        />
        <Legend
          wrapperStyle={{ fontSize: "11px", color: "var(--text-secondary)" }}
        />
        {thresholds?.map((t) => (
          <ReferenceLine
            key={t.label}
            y={t.value}
            stroke={t.color}
            strokeDasharray="4 4"
            strokeWidth={1}
            label={{
              value: t.label,
              position: "right",
              fill: t.color,
              fontSize: 9,
            }}
          />
        ))}
        {lines.map((line) => (
          <Line
            key={line.dataKey}
            type="monotone"
            dataKey={line.dataKey}
            stroke={line.color}
            name={line.name}
            strokeWidth={2}
            dot={false}
            strokeDasharray={line.strokeDasharray}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
