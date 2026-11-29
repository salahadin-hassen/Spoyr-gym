import { Flame, Footprints, HeartPulse, Moon, type LucideIcon } from "lucide-react";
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

export function KpiCard({ metric }: { metric: KpiMetric }) {
  const a = accent[metric.key];
  const isRing = metric.key === "steps" && metric.goal;

  return (
    <article
      aria-label={`${metric.label}: ${formatNumber(metric.value, metric.decimals)} ${unitLabel[metric.key]}${
        metric.goal ? ` of ${formatNumber(metric.goal)} goal` : ""
      }`}
      className="dash-card dash-card-lift flex min-h-[9rem] flex-col p-4"
    >
      <header className="flex items-center justify-between">
        <h2 className="text-[0.9375rem] font-semibold text-ink">{metric.label}</h2>
        <span className={cn("grid size-7 place-items-center rounded-full text-white", a.bg)}>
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
    </article>
  );
}
