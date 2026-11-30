import { ArrowRight, Check, Loader2, Scale, Smartphone, Watch } from "lucide-react";
import Image from "next/image";
import type { Trainer, WeeklyProgress } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * "How coaching works": the whole loop at a glance. Four steps on one
 * timeline, each with a single sentence and a small slice of the product,
 * so a visitor understands it in one scroll. No tabs, no autoplay.
 */
export function HowItWorks({ trainer, progress }: { trainer: Trainer; progress: WeeklyProgress }) {
  const coach = trainer.name.split(" ")[0];
  const steps = [
    {
      when: "Day one",
      title: "Connect your watch",
      body: "Heart rate, sleep and steps flow in within a minute.",
      demo: <ConnectDemo />,
    },
    {
      when: "Every Monday",
      title: "Get your week's plan",
      body: `${coach} plans around your calendar and moves sessions when you sleep badly.`,
      demo: <PlanDemo />,
    },
    {
      when: "Tuesday to Saturday",
      title: "Train with feedback",
      body: "Sessions record themselves. Your coach sees pace and effort as you finish.",
      demo: <TrainDemo />,
    },
    {
      when: "Sunday",
      title: "Review in ten minutes",
      body: "What worked, what didn't, and what changes next week.",
      demo: (
        <ReviewDemo
          trainer={trainer}
          percent={progress.percent}
          done={progress.workouts.done}
          planned={progress.workouts.planned}
        />
      ),
    },
  ];

  return (
    <section
      id="coaching"
      aria-labelledby="how-title"
      className="relative isolate overflow-hidden bg-blue-900 py-24 text-on-blue lg:py-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_70%_at_50%_0%,rgb(var(--blue-600))_0%,rgb(var(--blue-800))_50%,rgb(var(--blue-900))_90%)]"
      />

      <div id="how-it-works" className="mx-auto max-w-shell scroll-mt-8 px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="how-title"
            className="font-display text-display-1 font-extrabold uppercase leading-[0.92] text-white/90"
          >
            How coaching works
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-on-blue-2">
            One loop, every week. Your coach adjusts the plan from what your body actually did.
          </p>
        </div>

        <ol className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="group relative flex flex-col">
              {/* Timeline: node + segment to the next step (horizontal on large screens) */}
              <div aria-hidden className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white font-display text-sm font-bold text-blue-800 shadow-cta transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-110">
                  {i + 1}
                </span>
                {i < steps.length - 1 && (
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-white/50 to-white/10 lg:block" />
                )}
              </div>

              <p className="mt-4 text-caption text-on-blue-2">{s.when}</p>
              <h3 className="mt-0.5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-on-blue-2">{s.body}</p>

              <div className="mt-5 flex-1 rounded-card bg-white p-4 text-paper-ink shadow-glass transition-transform duration-300 ease-out group-hover:-translate-y-1">
                {s.demo}
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-12 flex items-center gap-2 text-sm text-on-blue-2">
          Then it starts again, a little stronger
          <ArrowRight aria-hidden className="size-4" />
        </p>
      </div>
    </section>
  );
}

/* Product slices ----------------------------------------------------------- */

function ConnectDemo() {
  const devices = [
    { Icon: Watch, name: "Running watch", ok: true },
    { Icon: Scale, name: "Smart scale", ok: true },
    { Icon: Smartphone, name: "Phone", ok: false },
  ];
  return (
    <ul className="grid gap-2" aria-label="Devices: running watch and scale connected, phone connecting">
      {devices.map(({ Icon, name, ok }) => (
        <li key={name} className="flex items-center gap-2.5 text-sm">
          <span
            className={cn(
              "grid size-7 place-items-center rounded-full",
              ok ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-800",
            )}
          >
            <Icon aria-hidden className="size-3.5" />
          </span>
          <span className="flex-1 font-medium">{name}</span>
          {ok ? (
            <Check aria-hidden className="size-4 text-blue-600" strokeWidth={3} />
          ) : (
            <Loader2 aria-hidden className="size-4 animate-spin text-blue-600" />
          )}
        </li>
      ))}
    </ul>
  );
}

const BAR_MAX_PX = 40;

function PlanDemo() {
  const days = [
    { d: "M", h: 60 },
    { d: "T", h: 40 },
    { d: "W", h: 0 },
    { d: "T", h: 30, moved: true },
    { d: "F", h: 75 },
    { d: "S", h: 100 },
    { d: "S", h: 20 },
  ];
  return (
    <div>
      <div
        role="img"
        aria-label="Six sessions this week. Thursday changed to light mobility, tempo moved to Friday."
        className="flex h-16 items-end gap-1.5"
      >
        {days.map((x, i) => (
          <span key={i} className="flex flex-1 flex-col items-center gap-1">
            <span
              className={cn(
                "w-full rounded-md",
                x.h === 0 ? "h-1 bg-black/10" : x.moved ? "bg-blue-600" : "bg-blue-300",
              )}
              style={x.h ? { height: `${(x.h / 100) * BAR_MAX_PX}px` } : undefined}
            />
            <span className={cn("text-micro", x.moved ? "font-bold text-blue-800" : "text-paper-ink-2")}>
              {x.d}
            </span>
          </span>
        ))}
      </div>
      <p className="mt-3 rounded-chip bg-blue-100 px-2.5 py-1.5 text-caption text-blue-800">
        Tempo moved to Friday. You slept 5 h 40.
      </p>
    </div>
  );
}

function TrainDemo() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">Tempo run</span>
        <span className="flex items-center gap-1 text-micro font-semibold text-blue-800">
          <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-blue-600" /> Live
        </span>
      </div>
      <dl className="mt-2 grid grid-cols-2 gap-2">
        <div className="flex flex-col-reverse">
          <dt className="text-micro text-paper-ink-2">Pace</dt>
          <dd className="font-display text-xl font-bold tabular">
            5:02<span className="text-caption font-medium text-paper-ink-2"> /km</span>
          </dd>
        </div>
        <div className="flex flex-col-reverse">
          <dt className="text-micro text-paper-ink-2">Heart rate</dt>
          <dd className="font-display text-xl font-bold tabular">
            158<span className="text-caption font-medium text-paper-ink-2"> bpm</span>
          </dd>
        </div>
      </dl>
      <div className="mt-3 flex items-center gap-2">
        <div aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-blue-100">
          <div className="h-full w-[80%] rounded-full bg-blue-600" />
        </div>
        <span className="text-micro text-paper-ink-2">6.4 of 8 km</span>
      </div>
    </div>
  );
}

function ReviewDemo({
  trainer,
  percent,
  done,
  planned,
}: {
  trainer: Trainer;
  percent: number;
  done: number;
  planned: number;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-semibold">This week</span>
        <span className="font-display text-xl font-bold tabular">{percent}%</span>
      </div>
      <div aria-hidden className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-blue-100">
        <div className="h-full rounded-full bg-blue-600" style={{ width: `${percent}%` }} />
      </div>
      <div className="mt-3 flex items-start gap-2">
        <Image
          src={trainer.photo}
          alt=""
          width={28}
          height={28}
          className="size-7 shrink-0 rounded-full object-cover object-[50%_20%]"
        />
        <p className="rounded-chip rounded-tl-none bg-blue-100 px-2.5 py-1.5 text-caption text-blue-800">
          {done} of {planned} done. Next week: +10% distance.
        </p>
      </div>
    </div>
  );
}
