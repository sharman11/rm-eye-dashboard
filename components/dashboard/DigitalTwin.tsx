"use client";

import { useState, useCallback, type MouseEvent } from "react";
import { cn } from "@/lib/utils";
import { componentsOnTwin } from "@/lib/mock-data";
import type { TwinComponent, Status } from "@/lib/types";

interface DigitalTwinProps {
  onComponentClick: (component: TwinComponent) => void;
}

const statusStroke: Record<Status, string> = {
  healthy: "var(--status-healthy)",
  warning: "var(--status-warning)",
  critical: "var(--status-critical)",
  unknown: "var(--status-unknown)",
};

function getComponent(id: string): TwinComponent | undefined {
  return componentsOnTwin.find((c) => c.id === id);
}

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  label: string;
  status: Status;
}

export function DigitalTwin({ onComponentClick }: DigitalTwinProps) {
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    label: "",
    status: "healthy",
  });

  const handleMouseEnter = useCallback(
    (e: MouseEvent<SVGGElement>, comp: TwinComponent) => {
      const svg = (e.currentTarget.closest("svg") as SVGSVGElement);
      const rect = svg.getBoundingClientRect();
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgPt = pt.matrixTransform(svg.getScreenCTM()?.inverse());
      setTooltip({
        visible: true,
        x: svgPt.x,
        y: svgPt.y - 12,
        label: comp.label,
        status: comp.status,
      });
    },
    [],
  );

  const handleMouseLeave = useCallback(() => {
    setTooltip((t) => ({ ...t, visible: false }));
  }, []);

  const handleClick = useCallback(
    (comp: TwinComponent) => {
      onComponentClick(comp);
    },
    [onComponentClick],
  );

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 520 480"
        className="w-full h-auto"
        style={{ maxHeight: "480px" }}
      >
        <defs>
          {/* Pulsing animation for critical components */}
          <filter id="critical-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodColor="var(--status-critical)" floodOpacity="0.5" />
            <feComposite in2="blur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* === CONSERVATOR TANK (top) === */}
        <TwinGroup
          id="conservator"
          onEnter={handleMouseEnter}
          onLeave={handleMouseLeave}
          onClick={handleClick}
        >
          {/* Conservator body - horizontal cylinder */}
          <rect x="170" y="18" width="160" height="30" rx="15" ry="15"
            fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="1.5" />
          {/* Silica gel breather pipe */}
          <line x1="340" y1="33" x2="370" y2="33"
            stroke="var(--border-strong)" strokeWidth="1.5" />
          {/* Breather */}
          <circle cx="380" cy="33" r="10"
            fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="383" y="28" textAnchor="middle" className="micro-label" fill="var(--text-tertiary)" fontSize="7">BRE</text>
          {/* Pipe from conservator to tank */}
          <line x1="250" y1="48" x2="250" y2="65"
            stroke="var(--border-strong)" strokeWidth="1.5" />
          {/* Status ring */}
          <StatusRing x={170} y={18} w={160} h={30} rx={15} status={getComponent("conservator")?.status ?? "healthy"} />
          {/* Label */}
          <text x="250" y="12" textAnchor="middle" className="micro-label" fill="var(--text-secondary)" fontSize="9">
            CONSERVATOR
          </text>
          {/* Sensor dot */}
          <SensorDot cx={200} cy={33} status={getComponent("conservator")?.status ?? "healthy"} />
        </TwinGroup>

        {/* === HV BUSHINGS (top row) === */}
        {(["hv-bushing-a", "hv-bushing-b", "hv-bushing-c"] as const).map((id, i) => {
          const cx = 180 + i * 80;
          const comp = getComponent(id);
          return (
            <TwinGroup
              key={id}
              id={id}
              onEnter={handleMouseEnter}
              onLeave={handleMouseLeave}
              onClick={handleClick}
            >
              {/* Bushing insulator */}
              <rect x={cx - 6} y={60} width={12} height={25} rx={3}
                fill="var(--bg-surface-3)" stroke="var(--border-strong)" strokeWidth="1" />
              {/* Bushing cap */}
              <circle cx={cx} cy={58} r={10}
                fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <StatusRingCircle cx={cx} cy={58} r={10} status={comp?.status ?? "healthy"} />
              {/* Label */}
              <text x={cx} y={56} textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontWeight="600">
                {String.fromCharCode(65 + i)}
              </text>
              <SensorDot cx={cx + 10} cy={68} status={comp?.status ?? "healthy"} />
            </TwinGroup>
          );
        })}
        <text x="250" y="56" textAnchor="middle" className="micro-label" fill="var(--text-tertiary)" fontSize="8" dy="-30">
          HV 132kV
        </text>

        {/* === MAIN TANK BODY === */}
        <TwinGroup
          id="tank"
          onEnter={handleMouseEnter}
          onLeave={handleMouseLeave}
          onClick={handleClick}
        >
          <rect x="130" y="85" width="240" height="200" rx="4"
            fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <StatusRing x={130} y={85} w={240} h={200} rx={4} status={getComponent("tank")?.status ?? "healthy"} />
          {/* Tank label */}
          <text x="145" y="100" fill="var(--text-tertiary)" fontSize="8" className="micro-label">MAIN TANK</text>
          {/* Oil level indicator */}
          <rect x="135" y="90" width="3" height="190" rx="1.5"
            fill="var(--bg-surface-3)" stroke="var(--border-default)" strokeWidth="0.5" />
          <rect x="135" y="120" width="3" height="160" rx="1.5"
            fill="var(--rm-accent)" opacity="0.3" />
        </TwinGroup>

        {/* === CORE & WINDINGS (inside tank) === */}
        <TwinGroup
          id="windings"
          onEnter={handleMouseEnter}
          onLeave={handleMouseLeave}
          onClick={handleClick}
        >
          {/* Core (vertical rectangle in center) */}
          <rect x="220" y="100" width="60" height="170" rx="2"
            fill="var(--bg-surface-3)" stroke="var(--border-default)" strokeWidth="1" />
          {/* Core laminations */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={`lam-${i}`}
              x1="222" y1={108 + i * 20} x2="278" y2={108 + i * 20}
              stroke="var(--border-default)" strokeWidth="0.5" opacity="0.5" />
          ))}
          {/* Primary winding (left, larger) */}
          <rect x="165" y="110" width="45" height="155" rx="8"
            fill="none" stroke="var(--status-warning)" strokeWidth="2" opacity="0.7" />
          <rect x="170" y="115" width="35" height="145" rx="6"
            fill="none" stroke="var(--status-warning)" strokeWidth="1.5" opacity="0.5" />
          {/* Secondary winding (right, smaller) */}
          <rect x="290" y="110" width="45" height="155" rx="8"
            fill="none" stroke="var(--rm-accent)" strokeWidth="2" opacity="0.7" />
          <rect x="295" y="115" width="35" height="145" rx="6"
            fill="none" stroke="var(--rm-accent)" strokeWidth="1.5" opacity="0.5" />
          {/* Status ring on windings area */}
          <rect x="155" y="105" width="190" height="168" rx="4"
            fill="none" stroke={statusStroke[getComponent("windings")?.status ?? "healthy"]} strokeWidth="2"
            strokeDasharray="4 2" opacity="0.6" />
          {/* Label */}
          <text x="250" y="180" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" className="micro-label">
            CORE &amp; WINDINGS
          </text>
          <SensorDot cx={315} cy={130} status={getComponent("windings")?.status ?? "healthy"} />
          <SensorDot cx={185} cy={250} status={getComponent("windings")?.status ?? "healthy"} />
        </TwinGroup>

        {/* === OLTC MODULE (right side of tank) === */}
        <TwinGroup
          id="oltc"
          onEnter={handleMouseEnter}
          onLeave={handleMouseLeave}
          onClick={handleClick}
        >
          <rect x="375" y="120" width="55" height="120" rx="3"
            fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <StatusRing x={375} y={120} w={55} h={120} rx={3} status={getComponent("oltc")?.status ?? "healthy"} />
          {/* Connection to tank */}
          <line x1="370" y1="180" x2="375" y2="180"
            stroke="var(--border-strong)" strokeWidth="2" />
          {/* Tap position indicator */}
          <text x="402" y="138" textAnchor="middle" fill="var(--text-tertiary)" fontSize="7" className="micro-label">OLTC</text>
          <text x="402" y="175" textAnchor="middle" fill="var(--text-primary)" fontFamily="var(--font-jetbrains)" fontSize="14" fontWeight="700">
            11
          </text>
          <text x="402" y="190" textAnchor="middle" fill="var(--text-tertiary)" fontSize="8">of 17</text>
          {/* Tap selector visualization */}
          {Array.from({ length: 5 }, (_, i) => (
            <rect key={`tap-${i}`}
              x={385 + i * 7} y="200" width={4} height={10} rx={1}
              fill={i === 2 ? "var(--rm-accent)" : "var(--bg-surface-3)"}
              stroke="var(--border-default)" strokeWidth="0.5" />
          ))}
          <SensorDot cx={410} cy={160} status={getComponent("oltc")?.status ?? "healthy"} />
        </TwinGroup>

        {/* === LV BUSHINGS (bottom row) === */}
        {(["lv-bushing-a", "lv-bushing-b", "lv-bushing-c", "lv-bushing-n"] as const).map((id, i) => {
          const cx = 170 + i * 60;
          const comp = getComponent(id);
          const label = i < 3 ? String.fromCharCode(97 + i) : "n";
          return (
            <TwinGroup
              key={id}
              id={id}
              onEnter={handleMouseEnter}
              onLeave={handleMouseLeave}
              onClick={handleClick}
            >
              {/* Bushing insulator */}
              <rect x={cx - 5} y={285} width={10} height={20} rx={2}
                fill="var(--bg-surface-3)" stroke="var(--border-strong)" strokeWidth="1" />
              {/* Bushing cap */}
              <circle cx={cx} cy={312} r={8}
                fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <StatusRingCircle cx={cx} cy={312} r={8} status={comp?.status ?? "healthy"} />
              <text x={cx} y={315} textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontWeight="600">
                {label}
              </text>
            </TwinGroup>
          );
        })}
        <text x="235" y="335" textAnchor="middle" className="micro-label" fill="var(--text-tertiary)" fontSize="8">
          LV 33kV
        </text>

        {/* === COOLING BANKS (bottom) === */}
        {([
          { id: "cooling-bank-1", x: 80 },
          { id: "cooling-bank-2", x: 180 },
          { id: "cooling-bank-3", x: 280 },
          { id: "cooling-bank-4", x: 380 },
        ] as const).map(({ id, x }) => {
          const comp = getComponent(id);
          const isCritical = comp?.status === "critical";
          return (
            <TwinGroup
              key={id}
              id={id}
              onEnter={handleMouseEnter}
              onLeave={handleMouseLeave}
              onClick={handleClick}
            >
              <g filter={isCritical ? "url(#critical-glow)" : undefined}
                className={isCritical ? "animate-critical-glow" : ""}>
                {/* Radiator fins */}
                <rect x={x} y="350" width="60" height="50" rx="3"
                  fill="var(--bg-surface-2)" stroke="var(--border-strong)" strokeWidth="1.5" />
                {/* Radiator fin lines */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line key={`fin-${id}-${i}`}
                    x1={x + 8 + i * 10} y1="355" x2={x + 8 + i * 10} y2="395"
                    stroke="var(--border-default)" strokeWidth="1" />
                ))}
                {/* Fan symbol */}
                <circle cx={x + 30} cy="415" r="10"
                  fill="var(--bg-surface-3)" stroke={isCritical ? "var(--status-critical)" : "var(--border-strong)"} strokeWidth="1.5" />
                {/* Fan blades */}
                <line x1={x + 24} y1="415" x2={x + 36} y2="415"
                  stroke={isCritical ? "var(--status-critical)" : "var(--border-default)"} strokeWidth="1.5" />
                <line x1={x + 30} y1="409" x2={x + 30} y2="421"
                  stroke={isCritical ? "var(--status-critical)" : "var(--border-default)"} strokeWidth="1.5" />
                {/* Pipe from tank to radiator */}
                <line x1={x + 30} y1="345" x2={x + 30} y2="350"
                  stroke="var(--border-strong)" strokeWidth="1.5" />
                <StatusRing x={x} y={350} w={60} h={50} rx={3} status={comp?.status ?? "healthy"} />
              </g>
              {/* Label */}
              <text x={x + 30} y="440" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" className="micro-label">
                B{id.slice(-1)}
              </text>
              <SensorDot cx={x + 50} cy={365} status={comp?.status ?? "healthy"} />
            </TwinGroup>
          );
        })}

        {/* Connection pipes from tank to cooling banks */}
        <line x1="130" y1="280" x2="110" y2="350" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="200" y1="285" x2="210" y2="350" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="300" y1="285" x2="310" y2="350" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="370" y1="280" x2="410" y2="350" stroke="var(--border-strong)" strokeWidth="1.5" />

        {/* === TOOLTIP === */}
        {tooltip.visible && (
          <g transform={`translate(${tooltip.x}, ${tooltip.y})`} pointerEvents="none">
            <rect
              x={-60} y={-24} width={120} height={22} rx={4}
              fill="var(--bg-surface)" stroke="var(--border-default)" strokeWidth="1"
            />
            <circle cx={-48} cy={-13} r={3} fill={statusStroke[tooltip.status]} />
            <text x={-40} y={-9} fill="var(--text-primary)" fontSize="9" fontWeight="500">
              {tooltip.label}
            </text>
          </g>
        )}
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 justify-center flex-wrap">
        {(["healthy", "warning", "critical"] as const).map((s) => (
          <div key={s} className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: statusStroke[s] }}
            />
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </div>
        ))}
        <span className="text-xs text-[var(--text-tertiary)]">Click any component for details &rarr;</span>
      </div>
    </div>
  );
}

/* --- Sub-components --- */

function TwinGroup({
  id,
  children,
  onEnter,
  onLeave,
  onClick,
}: {
  id: string;
  children: React.ReactNode;
  onEnter: (e: MouseEvent<SVGGElement>, comp: TwinComponent) => void;
  onLeave: () => void;
  onClick: (comp: TwinComponent) => void;
}) {
  const comp = getComponent(id);
  if (!comp) return <g>{children}</g>;

  return (
    <g
      data-component-id={id}
      data-status={comp.status}
      className="cursor-pointer transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--rm-accent)]"
      tabIndex={0}
      role="button"
      aria-label={`${comp.label} - ${comp.status}`}
      onMouseEnter={(e) => onEnter(e, comp)}
      onMouseLeave={onLeave}
      onClick={() => onClick(comp)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(comp);
        }
      }}
    >
      {children}
    </g>
  );
}

function StatusRing({
  x,
  y,
  w,
  h,
  rx,
  status,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rx: number;
  status: Status;
}) {
  const isCritical = status === "critical";
  return (
    <rect
      x={x - 3}
      y={y - 3}
      width={w + 6}
      height={h + 6}
      rx={rx + 2}
      fill="none"
      stroke={statusStroke[status]}
      strokeWidth="2"
      opacity={status === "healthy" ? 0.3 : 0.7}
      className={isCritical ? "animate-critical-pulse" : ""}
    />
  );
}

function StatusRingCircle({
  cx,
  cy,
  r,
  status,
}: {
  cx: number;
  cy: number;
  r: number;
  status: Status;
}) {
  const isCritical = status === "critical";
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r + 3}
      fill="none"
      stroke={statusStroke[status]}
      strokeWidth="2"
      opacity={status === "healthy" ? 0.3 : 0.7}
      className={isCritical ? "animate-critical-pulse" : ""}
    />
  );
}

function SensorDot({ cx, cy, status }: { cx: number; cy: number; status: Status }) {
  return (
    <circle cx={cx} cy={cy} r="2.5" fill={statusStroke[status]} opacity="0.8" />
  );
}
