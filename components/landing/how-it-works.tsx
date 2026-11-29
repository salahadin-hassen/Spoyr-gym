import { Activity, CalendarCheck, MessagesSquare, Watch } from "lucide-react";
import { SectionHeading } from "./section-heading";

const steps = [
  {
    Icon: Watch,
    title: "Connect what you already wear",
    body: "Sync your watch, ring or phone. Heart rate, sleep and steps start flowing in within a minute.",
  },
  {
    Icon: CalendarCheck,
    title: "Get this week's plan",
    body: "Your coach builds sessions around your calendar, recovery and the goal you picked.",
  },
  {
    Icon: Activity,
    title: "Train and log as you go",
    body: "Workouts record automatically. Add a note if a set felt heavy and your coach will see it.",
  },
  {
    Icon: MessagesSquare,
    title: "Review together on Sunday",
    body: "A ten-minute check-in looks at what went well and sets up the week ahead.",
  },
];

/** The steps really are a sequence, so they carry order numbers. */
export function HowItWorks() {
  return (
    <section
      id="coaching"
      aria-labelledby="how-title"
      className="relative overflow-hidden bg-blue-800 py-24 text-on-blue lg:py-32"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_0%,rgb(var(--blue-600))_0%,transparent_70%)]"
      />
      <div id="how-it-works" className="relative mx-auto max-w-shell px-gutter">
        <SectionHeading
          id="how-title"
          tone="on-blue"
          title="How coaching works"
          intro="Four steps a week. The first one takes a minute; the rest fit around your training."
        />
        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ Icon, title, body }, i) => (
            <li key={title} className="glass-blue rounded-card p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full bg-blue-500 shadow-cta">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span aria-hidden className="font-display text-stat-lg font-extrabold text-white/30">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-8 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-on-blue-2">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
