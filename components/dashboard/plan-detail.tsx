"use client";

import { Check, Droplet, GlassWater, Minus, Plus } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/components/ui/toast";
import { usePreference } from "@/lib/use-preference";
import type { DietPlan, Macro } from "@/lib/types";
import { cn, formatNumber } from "@/lib/utils";
import { useSelectedPlan } from "./diet-plan";

const WATER_GOAL = 8;
const GLASS_ML = 250;

const macroBar: Record<Macro["key"], string> = {
  protein: "bg-orange",
  carbs: "bg-sleep",
  fat: "bg-steps",
};

/** Detail for today's chosen plan: calories, macros, meals and water. */
export function PlanDetail({
  plans,
  todayIso,
  initialPlan,
}: {
  plans: DietPlan[];
  todayIso: string;
  initialPlan?: string;
}) {
  const [selected, setSelected] = useSelectedPlan(plans);
  const plan = plans.find((p) => p.id === selected) ?? plans[0];
  const [eaten, setEaten] = usePreference<string[]>(`meals-${todayIso}`, []);
  const [water, setWater] = usePreference<number>(`water-${todayIso}`, 3);
  const toast = useToast();

  // Arriving from search with ?plan=…
  useEffect(() => {
    if (initialPlan && plans.some((p) => p.id === initialPlan)) setSelected(initialPlan);
  }, [initialPlan, plans, setSelected]);

  const eatenKcal = plan.meals.filter((m) => eaten.includes(m.id)).reduce((s, m) => s + m.kcal, 0);
  const pct = Math.min(100, Math.round((eatenKcal / plan.kcalTarget) * 100));

  function toggleMeal(id: string, name: string) {
    const isEaten = eaten.includes(id);
    setEaten((ids) => (isEaten ? ids.filter((x) => x !== id) : [...ids, id]));
    if (!isEaten) toast(`Logged: ${name}`);
  }

  function setGlasses(n: number) {
    const next = Math.max(0, Math.min(WATER_GOAL, n));
    setWater(next);
    if (next === WATER_GOAL && water < WATER_GOAL) toast("Water goal reached. Nice work.");
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      {/* key: the panel re-animates when the plan changes */}
      <section key={plan.id} aria-labelledby="plan-title" className="dash-card animate-rise flex flex-col gap-5 p-5">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-caption text-ink-2">Today&rsquo;s plan</p>
            <h2 id="plan-title" className="text-xl font-semibold text-ink">
              {plan.title}
            </h2>
          </div>
          <p className="text-right">
            <span className="font-display text-stat font-bold tabular text-ink">{formatNumber(eatenKcal)}</span>
            <span className="text-sm text-ink-2"> / {formatNumber(plan.kcalTarget)} kcal eaten</span>
          </p>
        </header>

        <div
          role="progressbar"
          aria-label="Calories eaten today"
          aria-valuenow={eatenKcal}
          aria-valuemin={0}
          aria-valuemax={plan.kcalTarget}
          className="h-2.5 overflow-hidden rounded-full bg-hairline"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange to-orange-strong transition-[width] duration-700 ease-[var(--ease-out)]"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Macros</h3>
          <dl className="mt-3 grid gap-3 sm:grid-cols-3">
            {plan.macros.map((m, i) => {
              const share = Math.min(100, Math.round((m.grams / m.target) * 100));
              return (
                <div key={m.key} className="flex flex-col-reverse gap-1.5">
                  <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-hairline">
                    <div
                      className={cn("animate-grow-x h-full rounded-full", macroBar[m.key])}
                      style={{ width: `${share}%`, animationDelay: `${120 + i * 80}ms` }}
                    />
                  </div>
                  <dd className="text-sm tabular text-ink">
                    <span className="font-semibold">{m.grams} g</span>
                    <span className="text-ink-2"> of {m.target} g</span>
                  </dd>
                  <dt className="text-caption text-ink-2">{m.label}</dt>
                </div>
              );
            })}
          </dl>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Meals</h3>
          <ul className="stagger mt-2 grid gap-1.5">
            {plan.meals.map((meal) => {
              const done = eaten.includes(meal.id);
              return (
                <li key={meal.id}>
                  <label
                    className={cn(
                      "press flex cursor-pointer items-center gap-3 rounded-tile border px-3 py-2.5 transition-colors duration-300",
                      done ? "border-transparent bg-orange-soft" : "border-hairline hover:bg-hairline",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleMeal(meal.id, meal.name)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full border-2 transition-[background-color,border-color] duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-orange peer-focus-visible:ring-offset-2",
                        done ? "border-orange-strong bg-orange-strong text-white" : "border-ink-3",
                      )}
                    >
                      {done && <Check className="size-3.5 animate-pop" strokeWidth={3} />}
                    </span>
                    <span className="w-12 shrink-0 tabular text-caption text-ink-2">{meal.time}</span>
                    <span className={cn("flex-1 text-sm transition-colors", done ? "text-ink-2 line-through decoration-ink-3" : "text-ink")}>
                      {meal.name}
                    </span>
                    <span className="tabular text-caption font-semibold text-ink">{meal.kcal} kcal</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="water-title" className="dash-card flex flex-col gap-4 p-5">
        <header className="flex items-center justify-between">
          <h2 id="water-title" className="flex items-center gap-2 text-lg font-semibold text-ink">
            <Droplet aria-hidden className="size-5 text-sleep" />
            Water
          </h2>
          <p className="text-sm tabular text-ink-2" aria-live="polite">
            <span className="font-semibold text-ink">{(water * GLASS_ML) / 1000} L</span> of{" "}
            {(WATER_GOAL * GLASS_ML) / 1000} L
          </p>
        </header>
        <ul className="grid grid-cols-4 gap-3" aria-label={`${water} of ${WATER_GOAL} glasses`}>
          {Array.from({ length: WATER_GOAL }, (_, i) => {
            const full = i < water;
            return (
              <li key={i}>
                <button
                  type="button"
                  aria-label={`Glass ${i + 1}${full ? ", drunk" : ""}`}
                  aria-pressed={full}
                  onClick={() => setGlasses(full && i === water - 1 ? i : i + 1)}
                  className="press group relative grid h-16 w-full place-items-center overflow-hidden rounded-tile border border-hairline bg-surface/40"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 bottom-0 bg-sleep/25 transition-[height] duration-500 ease-[var(--ease-spring)]",
                      full ? "h-full" : "h-0",
                    )}
                  />
                  <GlassWater
                    aria-hidden
                    className={cn(
                      "relative size-6 transition-[color,transform] duration-300 group-hover:-translate-y-0.5",
                      full ? "text-sleep-ink" : "text-ink-3",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between gap-3">
          <p className="text-caption text-ink-2">Tap a glass, or use the buttons.</p>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Remove a glass"
              onClick={() => setGlasses(water - 1)}
              disabled={water === 0}
              className="press grid size-9 place-items-center rounded-full border border-hairline text-ink transition-colors hover:bg-hairline disabled:opacity-40"
            >
              <Minus aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Add a glass"
              onClick={() => setGlasses(water + 1)}
              disabled={water === WATER_GOAL}
              className="press grid size-9 place-items-center rounded-full bg-fill-blue text-white transition-[filter] hover:brightness-110 disabled:opacity-40"
            >
              <Plus aria-hidden className="size-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
