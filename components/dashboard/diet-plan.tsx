"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/components/ui/toast";
import { usePreference } from "@/lib/use-preference";
import type { DietPlan as DietPlanItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SectionTitle } from "./section-title";

/** Today's chosen plan, shared by the overview and Nutrition pages. */
export function useSelectedPlan(plans: DietPlanItem[]) {
  const [stored, setStored] = usePreference<string>("diet-plan", plans[1]?.id ?? plans[0]?.id);
  const selected = plans.some((p) => p.id === stored) ? stored : plans[0]?.id;
  return [selected, setStored] as const;
}

/**
 * Three plan cards; the chosen one is solid orange (inspo 1). Single choice,
 * so radio semantics with arrow-key support.
 */
export function DietPlan({
  plans,
  showViewAll = true,
  title = "Diet plan",
}: {
  plans: DietPlanItem[];
  showViewAll?: boolean;
  title?: string;
}) {
  const [selected, setSelected] = useSelectedPlan(plans);
  const toast = useToast();

  function choose(p: DietPlanItem) {
    if (p.id === selected) return;
    setSelected(p.id);
    toast(`${p.title} is today's plan`);
  }

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = plans[(i + delta + plans.length) % plans.length];
    choose(next);
    document.getElementById(`plan-${next.id}`)?.focus();
  }

  return (
    <section aria-labelledby="diet-title">
      <SectionTitle id="diet-title" href={showViewAll ? "/dashboard/nutrition" : undefined}>
        {title}
      </SectionTitle>
      <div role="radiogroup" aria-labelledby="diet-title" className="mt-3 grid gap-4 sm:grid-cols-3">
        {plans.map((p, i) => {
          const active = p.id === selected;
          return (
            <button
              key={p.id}
              id={`plan-${p.id}`}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => choose(p)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "dash-card dash-card-lift press group relative flex min-h-[8rem] items-stretch overflow-hidden p-4 text-left",
                active && "bg-orange shadow-orange",
              )}
            >
              <div className="relative z-10 flex max-w-[58%] flex-col">
                <h3
                  className={cn(
                    "flex items-center gap-1.5 font-semibold transition-colors duration-300",
                    active ? "text-paper-ink" : "text-ink",
                  )}
                >
                  {p.title}
                </h3>
                <p
                  className={cn(
                    "mt-1 text-caption transition-colors duration-300",
                    active ? "text-paper-ink" : "text-ink-2",
                  )}
                >
                  {p.description}
                </p>
                <span
                  className={cn(
                    "mt-auto flex w-fit items-center gap-1 rounded-full border px-3 py-0.5 text-micro font-semibold transition-colors duration-300",
                    active
                      ? "border-white/70 bg-white text-paper-ink"
                      : "border-orange/50 text-orange-ink",
                  )}
                >
                  {active && <Check aria-hidden className="size-3 animate-pop" strokeWidth={3} />}
                  Day {p.day}
                </span>
              </div>
              <div
                className={cn(
                  "absolute -right-6 top-1/2 size-28 -translate-y-1/2 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:rotate-6",
                  active && "scale-110",
                )}
              >
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="8rem"
                  priority
                  className="object-contain drop-shadow-[0_10px_14px_rgb(0_0_0/0.25)]"
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
