"use client";

import { Award, CalendarDays, Pencil } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Segmented } from "@/components/ui/segmented";
import { useToast } from "@/components/ui/toast";
import { fromIsoDate } from "@/lib/date";
import { usePreference } from "@/lib/use-preference";
import type { PersonalRecord, UserProfile } from "@/lib/types";
import { cn } from "@/lib/utils";

type Units = "metric" | "imperial";
interface Body {
  weightKg: number;
  heightCm: number;
  age: number;
}

const KG_PER_LB = 0.45359237;
const CM_PER_IN = 2.54;
const BMI_MIN = 15;
const BMI_MAX = 35;
const bmiBands = [
  { upTo: 18.5, label: "Below healthy range" },
  { upTo: 25, label: "Healthy range" },
  { upTo: 30, label: "Above healthy range" },
  { upTo: Infinity, label: "Well above healthy range" },
];

const limits = {
  weightKg: { min: 30, max: 250 },
  heightCm: { min: 120, max: 230 },
  age: { min: 13, max: 100 },
};

function fmtWeight(kg: number, u: Units) {
  return u === "metric" ? `${kg} kg` : `${Math.round(kg / KG_PER_LB)} lb`;
}
function fmtHeight(cm: number, u: Units) {
  if (u === "metric") return `${cm} cm`;
  const inches = Math.round(cm / CM_PER_IN);
  return `${Math.floor(inches / 12)} ft ${inches % 12} in`;
}

export function ProfileEditor({
  profile,
  records,
  sessionsThisWeek,
}: {
  profile: UserProfile;
  records: PersonalRecord[];
  sessionsThisWeek: number;
}) {
  const toast = useToast();
  const [units] = usePreference<Units>("units", "metric");
  const [body, setBody] = usePreference<Body>("body", {
    weightKg: profile.weightKg,
    heightCm: profile.heightCm,
    age: profile.age,
  });
  const [goal, setGoal] = usePreference<string>("weekly-goal", "6");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Body>(body);
  const [errors, setErrors] = useState<Partial<Record<keyof Body, string>>>({});

  const bmi = body.weightKg / (body.heightCm / 100) ** 2;
  const band = bmiBands.find((b) => bmi < b.upTo)!;
  const bmiPos = ((Math.min(Math.max(bmi, BMI_MIN), BMI_MAX) - BMI_MIN) / (BMI_MAX - BMI_MIN)) * 100;
  const goalN = Number(goal);
  const goalPct = Math.min(1, sessionsThisWeek / goalN);

  function startEdit() {
    setDraft(body);
    setErrors({});
    setEditing(true);
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    const next: Partial<Record<keyof Body, string>> = {};
    (Object.keys(limits) as (keyof Body)[]).forEach((k) => {
      const v = draft[k];
      if (!Number.isFinite(v) || v < limits[k].min || v > limits[k].max) {
        next[k] = `Enter a value between ${limits[k].min} and ${limits[k].max}.`;
      }
    });
    setErrors(next);
    if (Object.keys(next).length) return;
    setBody(draft);
    setEditing(false);
    toast("Measurements saved. Heart-rate zones will update tonight.");
  }

  const fields: { key: keyof Body; label: string; unit: string }[] = [
    { key: "weightKg", label: "Weight", unit: "kg" },
    { key: "heightCm", label: "Height", unit: "cm" },
    { key: "age", label: "Age", unit: "years" },
  ];

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="stagger flex flex-col gap-4">
        {/* Identity */}
        <section aria-label="Member" className="dash-card flex items-center gap-4 p-5">
          <Image
            src={profile.avatar}
            alt=""
            width={72}
            height={72}
            className="size-[4.5rem] rounded-full object-cover ring-4 ring-orange/40"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-semibold text-ink">{profile.fullName}</h2>
            <p className="text-sm text-ink-2">{profile.handle}</p>
            <p className="mt-1 flex items-center gap-1.5 text-caption text-ink-2">
              <CalendarDays aria-hidden className="size-3.5" />
              Member since {fromIsoDate(profile.memberSince).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
            </p>
          </div>
        </section>

        {/* Body measurements */}
        <section aria-labelledby="body-title" className="dash-card p-5">
          <header className="flex items-center justify-between">
            <h2 id="body-title" className="text-lg font-semibold text-ink">
              Body measurements
            </h2>
            {!editing && (
              <button
                type="button"
                onClick={startEdit}
                className="press flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-hairline"
              >
                <Pencil aria-hidden className="size-3.5" /> Edit
              </button>
            )}
          </header>

          {editing ? (
            <form onSubmit={save} noValidate className="animate-rise mt-4 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-3">
                {fields.map((f) => (
                  <div key={f.key}>
                    <label htmlFor={`f-${f.key}`} className="text-caption font-medium text-ink-2">
                      {f.label} ({f.unit})
                    </label>
                    <input
                      id={`f-${f.key}`}
                      type="number"
                      inputMode="decimal"
                      value={Number.isFinite(draft[f.key]) ? draft[f.key] : ""}
                      onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.valueAsNumber }))}
                      aria-invalid={!!errors[f.key]}
                      aria-describedby={errors[f.key] ? `e-${f.key}` : undefined}
                      className={cn(
                        "mt-1 h-11 w-full rounded-tile border bg-surface/60 px-3 tabular text-ink transition-[border-color,box-shadow] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange",
                        errors[f.key] ? "border-fill-red" : "border-hairline",
                      )}
                    />
                    {errors[f.key] && (
                      <p id={`e-${f.key}`} className="animate-fade mt-1 text-caption text-fill-red dark:text-heart-ink">
                        {errors[f.key]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="press rounded-full px-4 py-2 text-sm font-medium text-ink-2 hover:bg-hairline hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="press rounded-full bg-orange-ink px-5 py-2 text-sm font-semibold text-white shadow-orange hover:brightness-105"
                >
                  Save changes
                </button>
              </div>
            </form>
          ) : (
            <dl key={units} className="stagger mt-4 grid grid-cols-3 gap-3">
              {[
                { k: "Weight", v: fmtWeight(body.weightKg, units) },
                { k: "Height", v: fmtHeight(body.heightCm, units) },
                { k: "Age", v: `${body.age} yrs` },
              ].map((s) => (
                <div key={s.k} className="flex flex-col-reverse rounded-tile bg-hairline p-3">
                  <dt className="text-caption text-ink-2">{s.k}</dt>
                  <dd className="font-display text-xl font-bold text-ink">{s.v}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* BMI on a scale; band named in text so colour is not the only cue */}
          <div className="mt-6">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-semibold text-ink">Body mass index</h3>
              <p className="text-sm text-ink">
                <span className="font-display text-lg font-bold tabular">{bmi.toFixed(1)}</span>{" "}
                <span className="text-ink-2">{band.label}</span>
              </p>
            </div>
            <div aria-hidden className="relative mt-3 flex h-2 gap-0.5">
              <span className="w-[17.5%] rounded-l-full bg-sleep/50" />
              <span className="w-[32.5%] bg-steps" />
              <span className="w-[25%] bg-orange/70" />
              <span className="flex-1 rounded-r-full bg-heart/70" />
              <span
                className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-ink shadow-card transition-[left] duration-700 ease-[var(--ease-spring)]"
                style={{ left: `${bmiPos}%` }}
              />
            </div>
            <div aria-hidden className="mt-1.5 flex justify-between text-micro text-ink-2">
              <span>{BMI_MIN}</span>
              <span>18.5</span>
              <span>25</span>
              <span>30</span>
              <span>{BMI_MAX}</span>
            </div>
          </div>
        </section>
      </div>

      <div className="stagger flex flex-col gap-4">
        {/* Weekly goal */}
        <section aria-labelledby="goal-title" className="dash-card p-5">
          <h2 id="goal-title" className="text-lg font-semibold text-ink">
            Weekly goal
          </h2>
          <div className="mt-4 flex items-center gap-5">
            <div className="relative grid size-24 shrink-0 place-items-center text-orange">
              <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={10} />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={10}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - goalPct}
                  className="transition-[stroke-dashoffset] duration-700 ease-[var(--ease-spring)]"
                />
              </svg>
              <p className="text-center">
                <span className="block font-display text-xl font-bold tabular text-ink">
                  {sessionsThisWeek}/{goalN}
                </span>
                <span className="text-micro text-ink-2">sessions</span>
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-sm text-ink">
                {sessionsThisWeek >= goalN
                  ? "Goal reached this week."
                  : `${goalN - sessionsThisWeek} more ${goalN - sessionsThisWeek === 1 ? "session" : "sessions"} to reach your goal.`}
              </p>
              <Segmented
                className="mt-3"
                label="Sessions per week"
                size="sm"
                value={goal}
                onChange={(v) => {
                  setGoal(v);
                  toast(`Weekly goal set to ${v} sessions`);
                }}
                options={["3", "4", "5", "6"].map((n) => ({ value: n, label: n }))}
              />
            </div>
          </div>
        </section>

        {/* Personal records */}
        <section aria-labelledby="records-title" className="dash-card p-5">
          <h2 id="records-title" className="text-lg font-semibold text-ink">
            Personal records
          </h2>
          <ul className="stagger mt-3 grid gap-2">
            {records.map((r) => (
              <li
                key={r.id}
                className="group flex items-center gap-3 rounded-tile px-2 py-2 transition-colors hover:bg-hairline"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-orange-soft text-orange-ink transition-transform duration-300 ease-[var(--ease-spring)] group-hover:rotate-12 group-hover:scale-110">
                  <Award aria-hidden className="size-4" />
                </span>
                <span className="flex-1 text-sm text-ink">{r.label}</span>
                <span className="text-right">
                  <span className="block font-semibold tabular text-ink">{r.value}</span>
                  <span className="block text-micro text-ink-2">
                    {fromIsoDate(r.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
