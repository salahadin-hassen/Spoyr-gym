"use client";

import { useState } from "react";
import type { HeartZone } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Time in heart-rate zones as one stacked bar (part-to-whole of a single
 * total). Zones are ordered, so they use one hue from light to dark; every
 * segment is also named in the legend with minutes and share, so colour is
 * never the only cue. Hovering either a segment or a legend row highlights both.
 */
const zoneFill = [
  "bg-heart/25",
  "bg-heart/45",
  "bg-heart/65",
  "bg-heart/85",
  "bg-fill-red",
];

export function HeartZones({ zones }: { zones: HeartZone[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = zones.reduce((s, z) => s + z.minutes, 0);
  const pct = (m: number) => Math.round((m / total) * 100);

  return (
    <section aria-labelledby="zones-title" className="dash-card flex flex-col p-5">
      <header className="flex items-baseline justify-between gap-2">
        <h2 id="zones-title" className="text-lg font-semibold text-ink">
          Heart-rate zones
        </h2>
        <p className="text-caption text-ink-2">
          {Math.floor(total / 60)} h {total % 60} min this week
        </p>
      </header>

      <div aria-hidden className="mt-5 flex h-4 gap-0.5 overflow-hidden rounded-full">
        {zones.map((z, i) => (
          <span
            key={z.zone}
            onMouseEnter={() => setHover(z.zone)}
            onMouseLeave={() => setHover(null)}
            className={cn(
              "animate-grow-x h-full first:rounded-l-full last:rounded-r-full transition-opacity duration-200",
              zoneFill[i],
              hover !== null && hover !== z.zone && "opacity-30",
            )}
            style={{ width: `${(z.minutes / total) * 100}%`, animationDelay: `${i * 70}ms` }}
          />
        ))}
      </div>

      <ul className="mt-5 grid gap-1">
        {zones.map((z, i) => (
          <li
            key={z.zone}
            onMouseEnter={() => setHover(z.zone)}
            onMouseLeave={() => setHover(null)}
            className={cn(
              "flex items-center gap-3 rounded-chip px-2 py-1.5 text-sm transition-colors duration-200",
              hover === z.zone && "bg-hairline",
            )}
          >
            <span aria-hidden className={cn("size-3 shrink-0 rounded-full", zoneFill[i])} />
            <span className="w-24 font-medium text-ink">
              Zone {z.zone}
              <span className="sr-only">,</span>
            </span>
            <span className="flex-1 text-ink-2">
              {z.label} <span className="hidden text-caption sm:inline">({z.range})</span>
            </span>
            <span className="tabular font-semibold text-ink">{z.minutes} min</span>
            <span className="w-10 text-right tabular text-caption text-ink-2">{pct(z.minutes)}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
