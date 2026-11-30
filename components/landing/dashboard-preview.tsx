import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PillButton } from "@/components/ui/button";
import { SectionHeading } from "./section-heading";

const points = [
  "Calories, heart rate, steps and sleep at a glance",
  "Activity trends by week or month",
  "Meal plans that match your training load",
  "Every scheduled class in one calendar",
];

export function DashboardPreview() {
  return (
    <section id="app" aria-labelledby="app-title" className="overflow-x-clip bg-surface py-24 lg:py-32">
      <div className="mx-auto grid max-w-shell items-center gap-14 px-gutter lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <div>
          <SectionHeading
            id="app-title"
            title="Your whole week on one screen"
            intro="The PULSE+ dashboard pulls in data from your devices and your coach, so you never have to open four apps to know how you're doing."
          />
          <ul className="mt-8 grid gap-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-ink">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-blue-500 text-white">
                  <Check aria-hidden className="size-3" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <PillButton asChild className="mt-10">
            <Link href="/dashboard">
              Open the dashboard
              <span aria-hidden>↗</span>
            </Link>
          </PillButton>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(70%_70%_at_50%_50%,rgb(var(--blue-500)/0.35),transparent_70%)] blur-2xl"
          />
          <figure className="relative overflow-hidden rounded-window shadow-window ring-1 ring-hairline">
            <Image
              src="/images/dashboard-preview.webp"
              alt="The PULSE+ dashboard: KPI cards, an activity chart, diet plan, calendar and scheduled classes"
              width={1440}
              height={900}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="h-auto w-full"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
