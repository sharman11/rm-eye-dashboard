"use client";

import Link from "next/link";
import { healthHistory, loadTempCorrelation, dgaHistory } from "@/lib/mock-data";
import { TrendingUp, Activity, FlaskConical } from "lucide-react";

export function TrendsRow() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <MiniTrendCard
        title="Health Score (90d)"
        icon={Activity}
        href="/trends"
        data={healthHistory.slice(-30).map((d) => d.score)}
        color="var(--rm-accent)"
        currentValue={healthHistory[healthHistory.length - 1].score.toString()}
      />
      <MiniTrendCard
        title="Load vs Oil Temp (24h)"
        icon={TrendingUp}
        href="/trends?param=oil-temp"
        data={loadTempCorrelation.slice(-24).map((d) => d.oilTemp)}
        color="var(--status-warning)"
        currentValue="68°C"
      />
      <MiniTrendCard
        title="DGA Trend (30d)"
        icon={FlaskConical}
        href="/trends?param=dga"
        data={dgaHistory.map((d) => d.H2)}
        color="var(--status-healthy)"
        currentValue="42 ppm"
      />
    </div>
  );
}

function MiniTrendCard({
  title,
  icon: Icon,
  href,
  data,
  color,
  currentValue,
}: {
  title: string;
  icon: typeof Activity;
  href: string;
  data: number[];
  color: string;
  currentValue: string;
}) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 200;
  const h = 40;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((val - min) / range) * h;
    return `${x},${y}`;
  }).join(" ");

  const areaPoints = `0,${h} ${points} ${w},${h}`;

  return (
    <Link
      href={href}
      className="block rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--border-default)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--rm-accent)]"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
          <span className="micro-label">{title}</span>
        </div>
        <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">{currentValue}</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-10">
        <polyline
          points={areaPoints}
          fill={color}
          fillOpacity="0.08"
          stroke="none"
        />
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <p className="text-[10px] text-[var(--rm-accent)] mt-2">View details &rarr;</p>
    </Link>
  );
}
