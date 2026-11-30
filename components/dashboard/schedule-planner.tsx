"use client";

import { CalendarCheck2, CalendarClock, Check, Dumbbell, Footprints, StretchHorizontal, Users, XCircle } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Segmented } from "@/components/ui/segmented";
import { useToast } from "@/components/ui/toast";
import { addDays, formatDayRange, fromIsoDate, toIsoDate } from "@/lib/date";
import { usePreference } from "@/lib/use-preference";
import type { ScheduledSession, TrainingLog, WorkoutLogEntry } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Calendar } from "./calendar";

const typeIcon = { run: Footprints, strength: Dumbbell, mobility: StretchHorizontal };

function daysBetween(startIso: string, endIso: string) {
  const out: string[] = [];
  for (let d = fromIsoDate(startIso); d <= fromIsoDate(endIso); d = addDays(d, 1)) out.push(toIsoDate(d));
  return out;
}

/**
 * Calendar + agenda for the selected day + bookable classes. Bookings are
 * kept on this device until a real booking API exists.
 */
export function SchedulePlanner({
  log,
  workouts,
  sessions,
  todayIso,
  focusSession,
}: {
  log: TrainingLog;
  workouts: WorkoutLogEntry[];
  sessions: ScheduledSession[];
  todayIso: string;
  focusSession?: string;
}) {
  const toast = useToast();
  const focused = sessions.find((s) => s.id === focusSession);
  const [selected, setSelected] = useState(focused?.start ?? todayIso);
  const [booked, setBooked] = usePreference<string[]>("booked-classes", [sessions[0]?.id].filter(Boolean));
  const [moved, setMoved] = useState<Record<string, string>>({});
  const [tag, setTag] = useState("all");

  const classDays = useMemo(() => {
    const set = new Set<string>();
    sessions.filter((s) => booked.includes(s.id)).forEach((s) => daysBetween(s.start, s.end).forEach((d) => set.add(d)));
    return set;
  }, [sessions, booked]);

  useEffect(() => {
    if (!focusSession) return;
    document.getElementById(`class-${focusSession}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focusSession]);

  function toggleBooking(s: ScheduledSession) {
    const isBooked = booked.includes(s.id);
    setBooked((ids) => (isBooked ? ids.filter((id) => id !== s.id) : [...ids, s.id]));
    toast(isBooked ? `Cancelled ${s.title}` : `Booked ${s.title}, ${formatDayRange(s.start, s.end)}`, isBooked ? "info" : "success");
    if (!isBooked) setSelected(s.start);
  }

  function reschedule(iso: string) {
    const target = toIsoDate(addDays(fromIsoDate(todayIso), 1));
    setMoved((m) => ({ ...m, [iso]: target }));
    toast(`Session moved to ${fromIsoDate(target).toLocaleDateString("en-GB", { weekday: "long" })}`);
  }

  const dayWorkouts = workouts.filter((w) => w.date === selected);
  const dayClasses = sessions.filter((s) => booked.includes(s.id) && s.start <= selected && selected <= s.end);
  const status = log[selected];
  const selectedDate = fromIsoDate(selected);
  const heading =
    selected === todayIso
      ? "Today"
      : selectedDate.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  const tags = ["all", ...Array.from(new Set(sessions.map((s) => s.tag)))];
  const shownClasses = tag === "all" ? sessions : sessions.filter((s) => s.tag === tag);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <div className="stagger flex flex-col gap-4">
        <Calendar log={log} todayIso={todayIso} selectedIso={selected} onSelect={setSelected} classDays={classDays} />

        {/* Agenda for the chosen day; keyed so it animates when the day changes */}
        <section aria-labelledby="agenda-title" aria-live="polite" className="rounded-tile bg-tile p-4">
          <h2 id="agenda-title" className="font-semibold text-on-panel">
            {heading}
          </h2>
          <ul key={selected} className="stagger mt-3 grid gap-2">
            {dayWorkouts.map((w) => {
              const Icon = typeIcon[w.type];
              return (
                <li key={w.id} className="flex items-center gap-3 rounded-chip bg-black/25 p-2.5">
                  <span className="grid size-8 place-items-center rounded-full bg-fill-green text-white">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-on-panel">{w.title}</span>
                    <span className="block text-caption text-on-panel-2">
                      Completed, {w.durationMin} min{w.distanceKm ? `, ${w.distanceKm} km` : ""}
                    </span>
                  </span>
                </li>
              );
            })}
            {status === "missed" && (
              <li className="flex items-center gap-3 rounded-chip bg-black/25 p-2.5">
                <span className="grid size-8 place-items-center rounded-full bg-fill-red text-white">
                  <XCircle aria-hidden className="size-4" />
                </span>
                <span className="min-w-0 flex-1 text-sm text-on-panel">
                  Planned session missed
                  <span className="block text-caption text-on-panel-2">
                    {moved[selected]
                      ? `Moved to ${fromIsoDate(moved[selected]).toLocaleDateString("en-GB", { weekday: "long" })}`
                      : "Your coach can fit it into this week."}
                  </span>
                </span>
                {!moved[selected] && (
                  <button
                    type="button"
                    onClick={() => reschedule(selected)}
                    className="press shrink-0 rounded-full bg-white px-3 py-1 text-caption font-semibold text-paper-ink hover:bg-white/85"
                  >
                    Move to tomorrow
                  </button>
                )}
              </li>
            )}
            {dayClasses.map((s) => (
              <li key={s.id} className="flex items-center gap-3 rounded-chip bg-black/25 p-2.5">
                <span className="grid size-8 place-items-center rounded-full bg-fill-blue text-white">
                  <CalendarClock aria-hidden className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-on-panel">{s.title}</span>
                  <span className="block text-caption text-on-panel-2">Booked class with {s.coach}</span>
                </span>
              </li>
            ))}
            {!dayWorkouts.length && status !== "missed" && !dayClasses.length && (
              <li className="rounded-chip border border-dashed border-white/25 p-3 text-caption text-on-panel-2">
                Nothing planned. Book one of the classes to fill this day.
              </li>
            )}
          </ul>
        </section>
      </div>

      <section aria-labelledby="classes-title" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="classes-title" className="flex items-center gap-3 text-xl font-semibold text-on-panel">
            <span aria-hidden className="h-6 w-1 rounded-full bg-orange" />
            Classes
          </h2>
          <Segmented
            label="Filter classes"
            size="sm"
            tone="panel"
            value={tag}
            onChange={setTag}
            options={tags.map((t) => ({ value: t, label: t === "all" ? "All" : t }))}
          />
        </div>
        <ul key={tag} className="stagger grid gap-3 xl:grid-cols-2">
          {shownClasses.map((s, i) => {
            const isBooked = booked.includes(s.id);
            const spots = s.spotsLeft - (isBooked ? 1 : 0);
            return (
              <li
                key={s.id}
                id={`class-${s.id}`}
                className={cn(
                  "group overflow-hidden rounded-tile bg-tile transition-[background-color,box-shadow] duration-300 hover:bg-white/15",
                  isBooked && "ring-1 ring-white/30",
                  focusSession === s.id && "animate-pulse-ring",
                )}
              >
                <div className="relative h-32 overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 1280px) 22rem, 90vw"
                    priority={i === 0}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white px-2 py-px text-micro font-semibold text-fill-red">
                    {s.tag}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-on-panel">{s.title}</h3>
                  <p className="text-caption text-on-panel-2">
                    {s.subtitle}. With {s.coach}.
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="text-caption text-on-panel">
                      <time dateTime={s.start} className="font-semibold">
                        {formatDayRange(s.start, s.end)}
                      </time>
                      <span className="mt-0.5 flex items-center gap-1 text-on-panel-2">
                        <Users aria-hidden className="size-3" />
                        {spots === 1 ? "Only 1 place left" : spots <= 2 ? `Only ${spots} places left` : `${spots} places left`}
                      </span>
                    </p>
                    <button
                      type="button"
                      aria-pressed={isBooked}
                      onClick={() => toggleBooking(s)}
                      className={cn(
                        "press flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300",
                        isBooked
                          ? "bg-fill-green text-white hover:brightness-110"
                          : "bg-white text-paper-ink hover:bg-white/85",
                      )}
                    >
                      {isBooked ? (
                        <>
                          <Check aria-hidden className="size-4 animate-pop" strokeWidth={3} /> Booked
                        </>
                      ) : (
                        <>
                          <CalendarCheck2 aria-hidden className="size-4" /> Book
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
