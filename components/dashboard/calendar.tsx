"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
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

export function Calendar({ log, todayIso }: { log: TrainingLog; todayIso: string }) {
  const today = fromIsoDate(todayIso);
  const [cursor, setCursor] = useState({ y: today.getFullYear(), m: today.getMonth() });
  const cells = useMemo(() => monthGrid(cursor.y, cursor.m), [cursor]);
  const title = new Date(cursor.y, cursor.m, 1).toLocaleString("en-GB", {
    month: "long",
    year: "numeric",
  });

  const shift = (delta: number) =>
    setCursor(({ y, m }) => {
      const d = new Date(y, m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const weeks: (Date | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  return (
    <section aria-labelledby="cal-title" className="rounded-tile bg-tile p-4">
      <div className="flex items-center justify-between">
        <h2 id="cal-title" aria-live="polite" className="font-semibold text-on-panel">
          {title}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => shift(-1)}
            className="grid size-8 place-items-center rounded-full border border-white/25 text-on-panel transition-colors hover:bg-white/15"
          >
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => shift(1)}
            className="grid size-8 place-items-center rounded-full bg-white text-paper-ink transition-colors hover:bg-white/85"
          >
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      <table className="mt-3 w-full table-fixed border-collapse text-center text-sm">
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
                const full = date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
                return (
                  <td key={di} className="py-px">
                    <span
                      aria-label={marker ? `${full}, ${markerLabel[marker]}` : full}
                      aria-current={marker === "today" ? "date" : undefined}
                      className={cn(
                        "mx-auto grid size-7 place-items-center rounded-full text-[0.8125rem] tabular",
                        marker ? cn(markerClass[marker], "font-semibold") : "text-on-panel",
                      )}
                    >
                      {date.getDate()}
                    </span>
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
      </ul>
    </section>
  );
}
