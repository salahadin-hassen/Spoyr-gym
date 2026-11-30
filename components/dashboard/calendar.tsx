"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { fromIsoDate, toIsoDate } from "@/lib/date";
import type { DayStatus, TrainingLog } from "@/lib/types";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

type Marker = DayStatus | "today";

const markerClass: Record<Marker, string> = {
  completed: "bg-fill-green text-white",
  today: "bg-orange-ink text-white",
  missed: "bg-fill-red text-white",
};

const markerLabel: Record<Marker, string> = {
  completed: "workout completed",
  today: "today",
  missed: "workout missed",
};

function monthGrid(year: number, month: number) {
  const first = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = Array(first.getDay()).fill(null);
  for (let d = 1; d <= days; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7) cells.push(null);
  return cells;
}

/**
 * Month view with status markers. Pass `onSelect` to make days choosable
 * (Schedule page); without it the grid is read-only (overview panel).
 * `classDays` adds a small dot under days with a booked class.
 */
export function Calendar({
  log,
  todayIso,
  selectedIso,
  onSelect,
  classDays,
}: {
  log: TrainingLog;
  todayIso: string;
  selectedIso?: string;
  onSelect?: (iso: string) => void;
  classDays?: Set<string>;
}) {
  const start = fromIsoDate(selectedIso ?? todayIso);
  const [cursor, setCursor] = useState({ y: start.getFullYear(), m: start.getMonth(), dir: 0 });

  // Follow the selection into another month (e.g. after booking a class next month).
  useEffect(() => {
    if (!selectedIso) return;
    const d = fromIsoDate(selectedIso);
    setCursor((c) => {
      const delta = d.getFullYear() * 12 + d.getMonth() - (c.y * 12 + c.m);
      return delta === 0 ? c : { y: d.getFullYear(), m: d.getMonth(), dir: Math.sign(delta) };
    });
  }, [selectedIso]);
  const cells = useMemo(() => monthGrid(cursor.y, cursor.m), [cursor.y, cursor.m]);
  const title = new Date(cursor.y, cursor.m, 1).toLocaleString("en-GB", {
    month: "long",
    year: "numeric",
  });

  const shift = (delta: number) =>
    setCursor(({ y, m }) => {
      const d = new Date(y, m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth(), dir: delta };
    });

  function onDayKey(e: React.KeyboardEvent, date: Date) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!step || !onSelect) return;
    e.preventDefault();
    const next = new Date(date);
    next.setDate(date.getDate() + step);
    const nextIndex = next.getFullYear() * 12 + next.getMonth();
    const curIndex = cursor.y * 12 + cursor.m;
    if (nextIndex !== curIndex) shift(nextIndex > curIndex ? 1 : -1);
    const iso = toIsoDate(next);
    onSelect(iso);
    requestAnimationFrame(() => document.getElementById(`day-${iso}`)?.focus());
  }

  // Exactly one day in the visible month is reachable with Tab (roving focus).
  const inMonth = (iso?: string) => !!iso && iso.startsWith(`${cursor.y}-${String(cursor.m + 1).padStart(2, "0")}`);
  const focusIso = inMonth(selectedIso)
    ? selectedIso
    : inMonth(todayIso)
      ? todayIso
      : toIsoDate(new Date(cursor.y, cursor.m, 1));

  const weeks: (Date | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  return (
    <section aria-labelledby="cal-title" className="overflow-hidden rounded-tile bg-tile p-4">
      <div className="flex items-center justify-between">
        <h2
          id="cal-title"
          aria-live="polite"
          key={title}
          className="font-semibold text-on-panel animate-fade"
        >
          {title}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => shift(-1)}
            className="press grid size-8 place-items-center rounded-full border border-white/25 text-on-panel transition-colors hover:bg-white/15"
          >
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => shift(1)}
            className="press grid size-8 place-items-center rounded-full bg-white text-paper-ink transition-colors hover:bg-white/85"
          >
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      <table
        key={`${cursor.y}-${cursor.m}`}
        className={cn(
          "mt-3 w-full table-fixed border-collapse text-center text-sm",
          cursor.dir > 0 && "[animation:cal-next_var(--dur-base)_var(--ease-out)]",
          cursor.dir < 0 && "[animation:cal-prev_var(--dur-base)_var(--ease-out)]",
        )}
      >
        <thead>
          <tr>
            {WEEKDAYS.map((d, i) => (
              <th key={d} scope="col" abbr={WEEKDAY_NAMES[i]} className="pb-1 text-caption font-medium text-on-panel-2">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, wi) => (
            <tr key={wi}>
              {week.map((date, di) => {
                if (!date) return <td key={di} />;
                const iso = toIsoDate(date);
                const marker: Marker | undefined = iso === todayIso ? "today" : log[iso];
                const hasClass = classDays?.has(iso);
                const selected = iso === selectedIso;
                const full = date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
                const label = [full, marker && markerLabel[marker], hasClass && "class booked"]
                  .filter(Boolean)
                  .join(", ");
                const face = cn(
                  "relative mx-auto grid size-7 place-items-center rounded-full text-[0.8125rem] tabular transition-[transform,box-shadow,background-color] duration-200",
                  marker ? cn(markerClass[marker], "font-semibold") : "text-on-panel",
                  selected && "ring-2 ring-white ring-offset-2 ring-offset-[rgb(40_42_48)] scale-110",
                );
                const dot = hasClass && (
                  <span aria-hidden className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-white" />
                );
                return (
                  <td key={di} className="py-px">
                    {onSelect ? (
                      <button
                        id={`day-${iso}`}
                        type="button"
                        aria-label={label}
                        aria-pressed={selected}
                        aria-current={marker === "today" ? "date" : undefined}
                        tabIndex={iso === focusIso ? 0 : -1}
                        onClick={() => onSelect(iso)}
                        onKeyDown={(e) => onDayKey(e, date)}
                        className={cn(face, !marker && "hover:bg-white/15", "hover:scale-110")}
                      >
                        {date.getDate()}
                        {dot}
                      </button>
                    ) : (
                      <span aria-label={label} aria-current={marker === "today" ? "date" : undefined} className={face}>
                        {date.getDate()}
                        {dot}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/10 pt-2 text-micro text-on-panel-2">
        {(["completed", "today", "missed"] as const).map((m) => (
          <li key={m} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("size-2.5 rounded-full", markerClass[m])} />
            {m === "today" ? "Today" : m === "completed" ? "Completed" : "Missed"}
          </li>
        ))}
        {classDays && (
          <li className="flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-white" />
            Class booked
          </li>
        )}
      </ul>
    </section>
  );
}
