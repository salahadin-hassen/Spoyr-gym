"use client";

import { ChevronDown, Dumbbell, Footprints, StretchHorizontal, type LucideIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Segmented } from "@/components/ui/segmented";
import { fromIsoDate } from "@/lib/date";
import type { WorkoutLogEntry, WorkoutType } from "@/lib/types";
import { cn } from "@/lib/utils";

type Filter = "all" | WorkoutType;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "run", label: "Runs" },
  { value: "strength", label: "Strength" },
  { value: "mobility", label: "Mobility" },
];

const typeMeta: Record<WorkoutType, { label: string; Icon: LucideIcon }> = {
  run: { label: "Run", Icon: Footprints },
  strength: { label: "Strength", Icon: Dumbbell },
  mobility: { label: "Mobility", Icon: StretchHorizontal },
};

function pace(w: WorkoutLogEntry) {
  if (!w.distanceKm) return null;
  const secPerKm = (w.durationMin * 60) / w.distanceKm;
  return `${Math.floor(secPerKm / 60)}:${String(Math.round(secPerKm % 60)).padStart(2, "0")} /km`;
}

function relativeDay(iso: string, todayIso: string) {
  const diff = Math.round((fromIsoDate(todayIso).getTime() - fromIsoDate(iso).getTime()) / 86_400_000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return fromIsoDate(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

/** Filterable list of recent sessions; each row expands to show details. */
export function WorkoutLog({
  workouts,
  todayIso,
  initialOpen,
}: {
  workouts: WorkoutLogEntry[];
  todayIso: string;
  initialOpen?: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(initialOpen ?? null);
  const shown = useMemo(
    () => (filter === "all" ? workouts : workouts.filter((w) => w.type === filter)),
    [filter, workouts],
  );

  // Arriving from search or a notification: bring that workout into view.
  useEffect(() => {
    if (!initialOpen) return;
    document.getElementById(`workout-${initialOpen}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [initialOpen]);

  return (
    <section aria-labelledby="log-title" className="dash-card flex flex-col p-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="log-title" className="text-lg font-semibold text-ink">
          Recent workouts
        </h2>
        <Segmented label="Filter workouts" size="sm" value={filter} options={filters} onChange={setFilter} />
      </header>

      {/* key on the filter so the new list animates in */}
      <ul key={filter} className="stagger mt-4 grid gap-2" aria-live="polite">
        {shown.map((w) => {
          const isOpen = open === w.id;
          const { label, Icon } = typeMeta[w.type];
          const details = [
            { k: "Duration", v: `${w.durationMin} min` },
            w.distanceKm ? { k: "Distance", v: `${w.distanceKm} km` } : null,
            pace(w) ? { k: "Pace", v: pace(w)! } : null,
            { k: "Avg heart rate", v: `${w.avgHr} bpm` },
            { k: "Energy", v: `${w.kcal} kcal` },
          ].filter((d): d is { k: string; v: string } => d !== null);

          return (
            <li
              key={w.id}
              id={`workout-${w.id}`}
              className={cn(
                "rounded-tile border border-hairline transition-[background-color,box-shadow] duration-300",
                isOpen ? "bg-surface/60 shadow-card" : "hover:bg-hairline",
                initialOpen === w.id && "animate-pulse-ring",
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`workout-${w.id}-panel`}
                onClick={() => setOpen(isOpen ? null : w.id)}
                className="flex w-full items-center gap-3 rounded-tile px-3 py-3 text-left"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange-soft text-orange-ink">
                  <Icon aria-hidden className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-ink">{w.title}</span>
                  <span className="block text-caption text-ink-2">
                    {label}, {relativeDay(w.date, todayIso)}
                  </span>
                </span>
                <span className="hidden text-right sm:block">
                  <span className="block font-semibold tabular text-ink">
                    {w.distanceKm ? `${w.distanceKm} km` : `${w.durationMin} min`}
                  </span>
                  <span className="block text-caption text-ink-2">{w.kcal} kcal</span>
                </span>
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "size-4 shrink-0 text-ink-2 transition-transform duration-300 ease-[var(--ease-spring)]",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              <div id={`workout-${w.id}-panel`} className="collapsible" data-open={isOpen}>
                <div>
                  <dl className="grid grid-cols-2 gap-3 px-3 pb-2 pt-1 sm:grid-cols-5">
                    {details.map((d) => (
                      <div key={d.k} className="flex flex-col-reverse">
                        <dt className="text-micro text-ink-2">{d.k}</dt>
                        <dd className="font-semibold tabular text-ink">{d.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mx-3 mb-3 rounded-chip bg-orange-soft px-3 py-2 text-caption text-ink">
                    <span className="font-semibold">Note: </span>
                    {w.note}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && (
        <p className="mt-4 text-sm text-ink-2">No sessions of this type in the last two weeks.</p>
      )}
    </section>
  );
}
