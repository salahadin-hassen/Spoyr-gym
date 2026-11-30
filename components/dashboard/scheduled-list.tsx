import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatDayRange } from "@/lib/date";
import type { ScheduledSession } from "@/lib/types";
import { SectionTitle } from "./section-title";

export function ScheduledList({
  sessions,
  showViewAll = true,
}: {
  sessions: ScheduledSession[];
  showViewAll?: boolean;
}) {
  return (
    <section aria-labelledby="scheduled-title">
      <SectionTitle
        id="scheduled-title"
        tone="panel"
        href={showViewAll ? "/dashboard/schedule" : undefined}
      >
        Scheduled
      </SectionTitle>
      <ul className="mt-3 grid gap-2.5">
        {sessions.map((s) => (
          <li key={s.id}>
            <Link
              href={`/dashboard/schedule?session=${s.id}`}
              className="press group flex items-center gap-3 rounded-tile bg-tile p-2 pr-3 transition-colors duration-200 hover:bg-white/15"
            >
              <Image
                src={s.image}
                alt={s.imageAlt}
                width={68}
                height={52}
                className="h-[3.25rem] w-[4.25rem] shrink-0 rounded-chip object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-white px-2 py-px text-micro font-semibold text-fill-red">
                  {s.tag}
                </span>
                <p className="mt-1 truncate text-sm font-semibold text-on-panel">
                  {s.title}
                </p>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-caption text-on-panel-2">
                    {s.subtitle}
                  </p>
                  <p className="shrink-0 text-caption font-medium tabular text-on-panel">
                    <time dateTime={s.start}>
                      {formatDayRange(s.start, s.end)}
                    </time>
                  </p>
                </div>
              </div>
              <ChevronRight
                aria-hidden
                className="size-4 shrink-0 -translate-x-1 text-on-panel-2 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
