"use client";

import Image from "next/image";
import { useState } from "react";
import type { DietPlan as DietPlanItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { SectionTitle } from "./section-title";

/**
 * Three plan cards; the chosen one is solid orange (inspo 1). Selection is a
 * single-choice group, so it uses radio semantics.
 */
export function DietPlan({
  plans,
  defaultSelected,
  showViewAll = true,
}: {
  plans: DietPlanItem[];
  defaultSelected?: string;
  showViewAll?: boolean;
}) {
  const [selected, setSelected] = useState(defaultSelected ?? plans[1]?.id);

  return (
    <section aria-labelledby="diet-title">
      <SectionTitle id="diet-title" href={showViewAll ? "/dashboard/nutrition" : undefined}>
        Diet plan
      </SectionTitle>
      <div role="radiogroup" aria-labelledby="diet-title" className="mt-3 grid gap-4 sm:grid-cols-3">
        {plans.map((p) => {
          const active = p.id === selected;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setSelected(p.id)}
              className={cn(
                "dash-card dash-card-lift group relative flex min-h-[8rem] items-stretch overflow-hidden p-4 text-left",
                active && "bg-orange shadow-orange",
              )}
            >
              <div className="relative z-10 flex max-w-[58%] flex-col">
                <h3 className={cn("font-semibold", active ? "text-paper-ink" : "text-ink")}>
                  {p.title}
                </h3>
                <p className={cn("mt-1 text-caption", active ? "text-paper-ink" : "text-ink-2")}>
                  {p.description}
                </p>
                <span
                  className={cn(
                    "mt-auto w-fit rounded-full border px-3 py-0.5 text-micro font-semibold",
                    active
                      ? "border-white/70 bg-white text-paper-ink"
                      : "border-orange/50 text-orange-ink",
                  )}
                >
                  Day {p.day}
                </span>
              </div>
              <div className="absolute -right-6 top-1/2 size-28 -translate-y-1/2 transition-transform duration-500 ease-out group-hover:rotate-6">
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
