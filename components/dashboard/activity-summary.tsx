import { Activity, Gauge, HeartPulse, Route } from "lucide-react";
import { CountUp } from "@/components/ui/count-up";
import { fromIsoDate } from "@/lib/date";
import type { ActivityPoint, WorkoutLogEntry } from "@/lib/types";

const WEEK_DAYS = 7;

/** Four headline numbers for the last seven days. */
export function ActivitySummary({
  workouts,
  weekly,
  todayIso,
}: {
  workouts: WorkoutLogEntry[];
  weekly: ActivityPoint[];
  todayIso: string;
}) {
  const today = fromIsoDate(todayIso).getTime();
  const week = workouts.filter((w) => (today - fromIsoDate(w.date).getTime()) / 86_400_000 < WEEK_DAYS);
  const km = week.reduce((s, w) => s + (w.distanceKm ?? 0), 0);
  const avgHr = Math.round(week.reduce((s, w) => s + w.avgHr, 0) / Math.max(week.length, 1));
  const topSpeed = Math.max(...weekly.map((p) => p.peakSpeedKmh));

  const tiles = [
    { label: "Distance this week", value: km, decimals: 1, unit: "km", Icon: Route },
    { label: "Sessions this week", value: week.length, decimals: 0, unit: "done", Icon: Activity },
    { label: "Average heart rate", value: avgHr, decimals: 0, unit: "bpm", Icon: HeartPulse },
    { label: "Top speed", value: topSpeed, decimals: 0, unit: "km/h", Icon: Gauge },
  ];

  return (
    <dl className="stagger grid grid-cols-2 gap-4 lg:grid-cols-4">
      {tiles.map(({ label, value, decimals, unit, Icon }) => (
        <div key={label} className="dash-card dash-card-lift group flex flex-col-reverse gap-1 p-4">
          <dt className="text-caption text-ink-2">{label}</dt>
          <dd className="flex items-center justify-between gap-2">
            <span className="flex items-baseline gap-1">
              <CountUp value={value} decimals={decimals} className="font-display text-stat font-bold text-ink" />
              <span className="text-caption text-ink-2">{unit}</span>
            </span>
            <span className="grid size-9 place-items-center rounded-full bg-orange-soft text-orange-ink transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-110">
              <Icon aria-hidden className="size-4" />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
