"use client";

import { useId, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Single-choice pill control with a thumb that slides to the chosen option.
 * Radio semantics with roving arrow-key focus.
 */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
  size = "md",
  tone = "card",
  className,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
  size?: "sm" | "md";
  tone?: "card" | "panel";
  className?: string;
}) {
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const index = Math.max(0, options.findIndex((o) => o.value === value));

  function onKeyDown(e: React.KeyboardEvent) {
    const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        "relative inline-grid rounded-full p-1",
        tone === "panel" ? "bg-white/10" : "bg-hairline",
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 left-1 rounded-full shadow-card transition-transform duration-300 ease-[var(--ease-spring)]",
          tone === "panel" ? "bg-white" : "bg-card",
        )}
        style={{
          width: `calc((100% - 0.5rem) / ${options.length})`,
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {options.map((o, i) => {
        const active = i === index;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={`${id}-${o.value}`}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              "relative z-10 whitespace-nowrap rounded-full font-medium transition-colors duration-200",
              size === "sm" ? "px-3 py-1 text-caption" : "px-4 py-1.5 text-sm",
              active
                ? tone === "panel"
                  ? "text-paper-ink"
                  : "text-ink"
                : tone === "panel"
                  ? "text-on-panel-2 hover:text-on-panel"
                  : "text-ink-2 hover:text-ink",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
