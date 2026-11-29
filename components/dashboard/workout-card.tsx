import Image from "next/image";
import { CountUp } from "@/components/ui/count-up";
import type { WorkoutHighlight } from "@/lib/types";
import { cn } from "@/lib/utils";

export function WorkoutCard({ workout, className }: { workout: WorkoutHighlight; className?: string }) {
  const stats = [
    { value: workout.todayKm, label: "Today's distance", bar: "border-steps" },
    { value: workout.totalKm, label: "Total distance covered", bar: "border-orange" },
  ];
  return (
    <section
      aria-labelledby="workout-title"
      className={cn(
        "dash-card dash-card-lift relative isolate flex min-h-[15.5rem] overflow-hidden p-5",
        className,
      )}
    >
      {/* soft studio wash behind the runner, like the inspo photo backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_75%_30%,rgb(var(--orange)/0.12),transparent_70%)]"
      />
      <svg aria-hidden className="absolute right-0 top-1/3 -z-10 h-20 w-1/2 text-steps" viewBox="0 0 200 80" preserveAspectRatio="none">
        <path d="M0 40 C60 34 120 30 200 22" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M0 46 C60 42 120 40 200 36" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
      </svg>

      <div className="relative z-10 mt-auto max-w-[55%]">
        <h2 id="workout-title" className="text-lg font-semibold leading-snug text-ink">
          {workout.title}
        </h2>
        <dl className="mt-4 grid gap-3">
          {stats.map((s) => (
            <div key={s.label} className={cn("flex flex-col-reverse border-l-4 pl-3", s.bar)}>
              <dt className="text-caption text-ink-2">{s.label}</dt>
              <dd className="font-display text-xl font-bold text-ink">
                <CountUp value={s.value} /> <span className="text-caption font-medium text-ink-2">km</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="absolute -right-2 bottom-0 top-3 w-[58%]">
        <Image
          src={workout.image}
          alt={workout.imageAlt}
          fill
          sizes="(min-width: 1280px) 16rem, 40vw"
          priority
          className="object-contain object-right-bottom"
        />
      </div>
    </section>
  );
}
