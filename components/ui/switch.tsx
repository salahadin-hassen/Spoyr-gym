"use client";

import { cn } from "@/lib/utils";

/** On/off switch with a springy knob. Uses role="switch" on a real button. */
export function Switch({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300",
        checked ? "bg-orange-strong" : "bg-ink-3",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute left-1 top-1 size-5 rounded-full bg-white shadow-card transition-transform duration-300 ease-[var(--ease-spring)]",
          checked && "translate-x-5",
        )}
      />
    </button>
  );
}
