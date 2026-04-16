"use client";

interface GaugeChartProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
}

export function GaugeChart({ value, max = 100, size = 160, strokeWidth = 12 }: GaugeChartProps) {
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const circumference = Math.PI * radius;
  const percent = Math.min(value / max, 1);
  const offset = circumference * (1 - percent);

  const getColor = () => {
    if (value >= 85) return "var(--status-healthy)";
    if (value >= 60) return "var(--status-warning)";
    return "var(--status-critical)";
  };

  return (
    <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
      {/* Background arc */}
      <path
        d={`M ${strokeWidth / 2} ${center} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${center}`}
        fill="none"
        stroke="var(--bg-surface-3)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Value arc */}
      <path
        d={`M ${strokeWidth / 2} ${center} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${center}`}
        fill="none"
        stroke={getColor()}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1s ease" }}
      />
      {/* Value text */}
      <text
        x={center}
        y={center - 5}
        textAnchor="middle"
        fill="var(--text-primary)"
        fontFamily="var(--font-jetbrains)"
        fontSize="56"
        fontWeight="700"
      >
        {value}
      </text>
      {/* Label */}
      <text
        x={center}
        y={center + 16}
        textAnchor="middle"
        fill="var(--text-tertiary)"
        fontSize="11"
        style={{ textTransform: "uppercase", letterSpacing: "0.04em" }}
      >
        / {max}
      </text>
    </svg>
  );
}
