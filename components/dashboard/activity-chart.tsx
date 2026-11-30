"use client";

import { useId, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import { Segmented } from "@/components/ui/segmented";
import { SelectMenu } from "@/components/ui/select-menu";
import type { ActivityPoint, ActivityRange } from "@/lib/types";
import { cn } from "@/lib/utils";

const Y_TICKS = [20, 40, 60, 80, 100];
const CHART_MARGIN = { top: 34, right: 12, bottom: 0, left: -12 };
const DRAW_MS = 1400;

const rangeOptions: { value: ActivityRange; label: string }[] = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

interface PeakLabelProps {
  viewBox?: { x?: number; y?: number };
  text: string;
}

/** The pill callout on the peak point (inspo: "24 kmph"). */
function PeakLabel({ viewBox, text }: PeakLabelProps) {
  const x = viewBox?.x ?? 0;
  const y = viewBox?.y ?? 0;
  const w = text.length * 7 + 22;
  return (
    <g transform={`translate(${x - w / 2}, ${y - 40})`}>
      <rect width={w} height={24} rx={12} className="fill-orange-soft stroke-orange" strokeWidth={1} />
      <text x={w / 2} y={16} textAnchor="middle" className="fill-orange-ink text-[11px] font-semibold">
        {text}
      </text>
    </g>
  );
}

function ChartTooltip({ active, payload }: Partial<TooltipContentProps<number, string>>) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload as ActivityPoint;
  return (
    <div className="rounded-tile bg-card px-3 py-2 text-caption shadow-card-hover ring-1 ring-hairline">
      <p className="font-semibold text-ink">{p.label}</p>
      <p className="mt-1 flex items-center gap-2 text-ink-2">
        <span aria-hidden className="h-0.5 w-3 rounded-full bg-orange" />
        <span className="tabular font-semibold text-ink">{p.percent}%</span> of activity goal
      </p>
      <p className="mt-0.5 pl-5 text-ink-2">
        Top speed <span className="tabular font-semibold text-ink">{p.peakSpeedKmh} km/h</span>
      </p>
    </div>
  );
}

function Tick({ x, y, payload, axis }: { x?: number; y?: number; payload?: { value: string | number }; axis: "x" | "y" }) {
  return (
    <text
      x={x}
      y={y}
      dy={axis === "x" ? 16 : 4}
      textAnchor={axis === "x" ? "middle" : "end"}
      className="fill-ink-2 text-[11px]"
    >
      {axis === "y" ? `${payload?.value}%` : payload?.value}
    </text>
  );
}

export function ActivityChart({
  data,
  defaultRange = "monthly",
  className,
  height = 196,
  control = "menu",
  title = "Activity tracking",
}: {
  data: Record<ActivityRange, ActivityPoint[]>;
  defaultRange?: ActivityRange;
  className?: string;
  height?: number;
  /** "menu" = compact dropdown (overview); "segmented" = sliding toggle (Activity page). */
  control?: "menu" | "segmented";
  title?: string;
}) {
  const [range, setRange] = useState<ActivityRange>(defaultRange);
  const gradientId = useId();
  const series = data[range];
  const peak = useMemo(
    () => series.reduce((best, p) => (p.percent > best.percent ? p : best), series[0]),
    [series],
  );
  const avg = Math.round(series.reduce((s, p) => s + p.percent, 0) / series.length);

  return (
    <section
      aria-labelledby="activity-title"
      className={cn("dash-card dash-card-lift flex flex-col p-5", className)}
    >
      <header className="flex items-center justify-between">
        <h2 id="activity-title" className="text-lg font-semibold text-ink">
          {title}
        </h2>
        {control === "segmented" ? (
          <Segmented label="Range" size="sm" value={range} options={rangeOptions} onChange={setRange} />
        ) : (
          <SelectMenu label="Range" value={range} options={rangeOptions} onChange={setRange} />
        )}
      </header>
      <p className="sr-only">
        {`Share of your activity goal met per ${range === "monthly" ? "month" : "day"}. Average ${avg}%. Peak ${peak.percent}% in ${peak.label}, top speed ${peak.peakSpeedKmh} km/h.`}
      </p>

      <div aria-hidden className="activity-chart mt-2 text-orange" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart key={range} data={series} margin={CHART_MARGIN} accessibilityLayer={false}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity={0.22} />
                <stop offset="100%" stopColor="currentColor" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 5" className="activity-grid" />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={<Tick axis="x" />}
              interval="preserveStartEnd"
              minTickGap={10}
              padding={{ left: 8, right: 8 }}
            />
            <YAxis
              domain={[0, 100]}
              ticks={Y_TICKS}
              axisLine={false}
              tickLine={false}
              tick={<Tick axis="y" />}
              interval={0}
              width={48}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: "currentColor", strokeOpacity: 0.45, strokeDasharray: "4 4" }}
            />
            <Area
              type="monotone"
              dataKey="percent"
              stroke="currentColor"
              strokeWidth={2.5}
              fill={`url(#${gradientId})`}
              animationDuration={DRAW_MS}
              animationEasing="ease-out"
              activeDot={{ r: 6, fill: "currentColor", stroke: "white", strokeWidth: 3 }}
              className="activity-line"
            />
            <ReferenceDot
              x={peak.label}
              y={peak.percent}
              r={6}
              fill="currentColor"
              stroke="white"
              strokeWidth={3}
              label={<PeakLabel text={`${peak.peakSpeedKmh} km/h`} />}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
