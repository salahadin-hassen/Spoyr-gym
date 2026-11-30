"use client";

import { Moon, Sun } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";
const STORAGE_KEY = "pulse-theme";

function subscribe(cb: () => void) {
  const observer = new MutationObserver(cb);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const getSnapshot = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "light" as Theme);
  const setTheme = useCallback((next: Theme) => {
    const apply = () => document.documentElement.classList.toggle("dark", next === "dark");
    const reduce =
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.motion === "off";
    // Crossfade the whole page where the View Transitions API exists.
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !reduce) doc.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }, []);
  return { theme, setTheme };
}

/** The sun/moon switch at the foot of the dashboard rail (inspo 1). */
export function ThemeSwitch({
  orientation = "vertical",
  className,
}: {
  orientation?: "vertical" | "horizontal";
  className?: string;
}) {
  const { theme, setTheme } = useTheme();
  const options: { value: Theme; label: string; Icon: typeof Sun }[] = [
    { value: "light", label: "Light theme", Icon: Sun },
    { value: "dark", label: "Dark theme", Icon: Moon },
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={cn(
        "flex gap-1 rounded-full bg-hairline p-1",
        orientation === "vertical" ? "flex-col" : "flex-row",
        className,
      )}
    >
      {options.map(({ value, label, Icon }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              "grid size-9 place-items-center rounded-full transition-colors duration-200",
              active ? "bg-orange-strong text-white shadow-orange" : "text-ink-2 hover:text-ink",
            )}
          >
            <Icon aria-hidden className="size-4" strokeWidth={2.25} />
          </button>
        );
      })}
    </div>
  );
}
