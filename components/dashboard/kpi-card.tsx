import { ArrowUpRight, Flame, Footprints, HeartPulse, Moon, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { CountUp } from "@/components/ui/count-up";
import type { KpiMetric, MetricKey } from "@/lib/types";
import { cn, formatNumber } from "@/lib/utils";
import { BarcodeViz, EcgViz, RingViz } from "./mini-viz";

/** Static class strings so Tailwind can see them. */
const accent: Record<MetricKey, { viz: string; num: string; bg: string; Icon: LucideIcon }> = {
  calories: { viz: "text-orange", num: "text-orange-ink", bg: "bg-orange-strong", Icon: Flame },
  heartRate: { viz: "text-heart", num: "text-heart-ink", bg: "bg-fill-red", Icon: HeartPulse },
  steps: { viz: "text-steps", num: "text-steps-ink", bg: "bg-fill-green", Icon: Footprints },
  sleep: { viz: "text-sleep", num: "text-sleep-ink", bg: "bg-fill-blue", Icon: Moon },
};

const unitLabel: Record<MetricKey, string> = {
  calories: "kcal",
  heartRate: "bpm avg",
  steps: "steps",
  sleep: "hrs/night",
};

/** Where each card leads when it is clickable. */
export const kpiHref: Record<MetricKey, string> = {
  calories: "/dashboard/nutrition",
  heartRate: "/dashboard/activity",
  steps: "/dashboard/activity",
  sleep: "/dashboard/profile",
};

export function KpiCard({ metric, href }: { metric: KpiMetric; href?: string }) {
  const a = accent[metric.key];
  const isRing = metric.key === "steps" && metric.goal;
  const summary = `${metric.label}: ${formatNumber(metric.value, metric.decimals)} ${unitLabel[metric.key]}${
    metric.goal ? ` of ${formatNumber(metric.goal)} goal` : ""
  }`;
  const className = "dash-card dash-card-lift group flex min-h-[9rem] flex-col p-4";

  const body = (
    <>
      <header className="flex items-center justify-between">
        <h2 className="flex items-center gap-1 text-[0.9375rem] font-semibold text-ink">
          {metric.label}
          {href && (
            <ArrowUpRight
              aria-hidden
              className="size-4 -translate-x-1 text-ink-2 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          )}
        </h2>
        <span
          className={cn(
            "grid size-7 place-items-center rounded-full text-white transition-transform duration-300 ease-[var(--ease-spring)] group-hover:rotate-[-8deg] group-hover:scale-110",
            a.bg,
          )}
        >
          <a.Icon aria-hidden className="size-4" strokeWidth={2.25} />
        </span>
      </header>

      {isRing ? (
        <div className={cn("mt-1 flex flex-1 items-center justify-center", a.viz)}>
          <RingViz value={metric.value} goal={metric.goal!} label={metric.label} />
        </div>
      ) : (
        <>
          <div className={cn("mt-1 flex-1", a.viz)}>
            {metric.key === "heartRate" ? (
              <EcgViz samples={metric.samples} />
            ) : (
              <BarcodeViz samples={metric.samples} />
            )}
          </div>
          <p aria-hidden className="mt-2 flex items-baseline gap-1.5">
            <CountUp
              value={metric.value}
              decimals={metric.decimals}
              className={cn("font-display text-stat font-bold", a.num)}
            />
            <span className="text-caption text-ink-2">{unitLabel[metric.key]}</span>
          </p>
        </>
      )}
    </>
  );

  return href ? (
    <Link href={href} aria-label={`${summary}. Open details`} className={cn(className, "press")}>
      {body}
    </Link>
  ) : (
    <article aria-label={summary} className={className}>
      {body}
    </article>
  );
}
