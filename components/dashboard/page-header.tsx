"use client";

import { Bell, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconButton } from "@/components/ui/button";
import { ThemeSwitch } from "@/components/ui/theme";

const SEARCH_ROUTES: { match: RegExp; href: string }[] = [
  { match: /run|walk|cardio|heart|activity|km/i, href: "/dashboard/activity" },
  { match: /class|session|calendar|schedule|book/i, href: "/dashboard/schedule" },
  { match: /meal|food|diet|fruit|veg|nutrition|calorie/i, href: "/dashboard/nutrition" },
  { match: /weight|height|profile|age/i, href: "/dashboard/profile" },
  { match: /theme|dark|light|setting/i, href: "/dashboard/settings" },
];

export function PageHeader({ title, subtitle }: { title: React.ReactNode; subtitle: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [hint, setHint] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const hit = SEARCH_ROUTES.find((r) => r.match.test(query));
    if (hit) {
      setHint("");
      router.push(hit.href);
    } else {
      setHint(`No section matches "${query}". Try "runs", "meals" or "classes".`);
    }
  }

  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0">
        <h1 className="font-display text-greeting font-medium text-ink">{title}</h1>
        <p className="mt-1 text-sm text-ink-2">{subtitle}</p>
      </div>

      <div className="flex w-full items-center gap-3 sm:w-auto">
        <form role="search" onSubmit={onSubmit} className="relative flex-1 sm:w-72 sm:flex-none">
          <label htmlFor="dash-search" className="sr-only">
            Search the dashboard
          </label>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-2"
          />
          <input
            id="dash-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search runs, meals…"
            aria-describedby={hint ? "dash-search-hint" : undefined}
            className="h-11 w-full rounded-full border border-window-border bg-white/45 pl-11 pr-4 text-sm text-ink shadow-[inset_0_1px_2px_rgb(0_0_0/0.06)] backdrop-blur placeholder:text-ink-2 focus:bg-white/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange dark:bg-white/10 dark:focus:bg-white/15"
          />
          {hint && (
            <p
              id="dash-search-hint"
              role="status"
              className="absolute left-0 top-full z-10 mt-2 w-full rounded-tile bg-card p-3 text-caption text-ink shadow-card"
            >
              {hint}
            </p>
          )}
        </form>
        <IconButton tone="card" size="lg" label="Notifications, 2 unread" className="relative bg-white/45 shadow-none backdrop-blur dark:bg-white/10">
          <Bell aria-hidden className="size-5" />
          <span aria-hidden className="absolute right-3 top-3 size-2 rounded-full bg-orange ring-2 ring-white" />
        </IconButton>
        <ThemeSwitch orientation="horizontal" className="md:hidden" />
      </div>
    </header>
  );
}
