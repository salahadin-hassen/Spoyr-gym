import { diet, scheduledTemplates, workoutTemplates } from "@/lib/mock-data";

export interface SearchEntry {
  id: string;
  label: string;
  group: "Pages" | "Workouts" | "Classes" | "Meal plans" | "Settings";
  href: string;
  keywords: string;
}

/**
 * What the dashboard search can find. Built from the same demo data the pages
 * render; swap for a server search endpoint when real data arrives.
 */
export const searchIndex: SearchEntry[] = [
  { id: "p-overview", label: "Overview", group: "Pages", href: "/dashboard", keywords: "home summary today" },
  { id: "p-activity", label: "Activity", group: "Pages", href: "/dashboard/activity", keywords: "runs heart rate zones km speed trends" },
  { id: "p-schedule", label: "Schedule", group: "Pages", href: "/dashboard/schedule", keywords: "calendar classes book sessions" },
  { id: "p-nutrition", label: "Nutrition", group: "Pages", href: "/dashboard/nutrition", keywords: "diet meals food calories water macros" },
  { id: "p-profile", label: "Profile", group: "Pages", href: "/dashboard/profile", keywords: "weight height age bmi goal records" },
  ...workoutTemplates.map((w) => ({
    id: `w-${w.id}`,
    label: w.title,
    group: "Workouts" as const,
    href: `/dashboard/activity?workout=${w.id}`,
    keywords: `${w.type} workout ${w.distanceKm ?? ""} km`,
  })),
  ...scheduledTemplates.map((s) => ({
    id: `c-${s.id}`,
    label: s.title,
    group: "Classes" as const,
    href: `/dashboard/schedule?session=${s.id}`,
    keywords: `${s.tag} class ${s.subtitle}`,
  })),
  ...diet.map((d) => ({
    id: `d-${d.id}`,
    label: d.title,
    group: "Meal plans" as const,
    href: `/dashboard/nutrition?plan=${d.id}`,
    keywords: `diet plan meals ${d.description}`,
  })),
  { id: "s-theme", label: "Dark mode", group: "Settings", href: "/dashboard/settings", keywords: "theme light appearance" },
  { id: "s-units", label: "Units", group: "Settings", href: "/dashboard/settings", keywords: "metric imperial kg lb" },
  { id: "s-devices", label: "Connected devices", group: "Settings", href: "/dashboard/settings", keywords: "watch scale phone sync" },
  { id: "s-motion", label: "Animations", group: "Settings", href: "/dashboard/settings", keywords: "motion reduce" },
];

export function searchEntries(query: string, limit = 7): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return searchIndex
    .map((e) => {
      const hay = `${e.label} ${e.keywords}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return null;
      const score = e.label.toLowerCase().startsWith(q) ? 0 : e.label.toLowerCase().includes(q) ? 1 : 2;
      return { e, score };
    })
    .filter((x): x is { e: SearchEntry; score: number } => x !== null)
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map((x) => x.e);
}
