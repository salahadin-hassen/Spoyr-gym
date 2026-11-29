"use client";

import * as Dropdown from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small pill dropdown ("Weekly ⌄") built on Radix, fully restyled. */
export function SelectMenu<T extends string>({
  value,
  options,
  onChange,
  label,
  className,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
  className?: string;
}) {
  const current = options.find((o) => o.value === value);
  return (
    <Dropdown.Root>
      <Dropdown.Trigger
        aria-label={`${label}: ${current?.label}`}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-card px-3 text-caption font-medium text-ink shadow-card transition-colors hover:border-orange/40 data-[state=open]:border-orange/60",
          className,
        )}
      >
        {current?.label}
        <ChevronDown aria-hidden className="size-3.5 text-ink-2" />
      </Dropdown.Trigger>
      <Dropdown.Portal>
        <Dropdown.Content
          align="end"
          sideOffset={6}
          className="theme-dash z-50 min-w-[9rem] rounded-tile border border-hairline bg-card p-1 text-sm text-ink shadow-card-hover backdrop-blur-window"
        >
          <Dropdown.RadioGroup value={value} onValueChange={(v) => onChange(v as T)}>
            {options.map((o) => (
              <Dropdown.RadioItem
                key={o.value}
                value={o.value}
                className="flex cursor-pointer items-center justify-between gap-4 rounded-chip px-3 py-2 outline-none data-[highlighted]:bg-orange-soft"
              >
                {o.label}
                <Dropdown.ItemIndicator>
                  <Check aria-hidden className="size-4 text-orange-ink" />
                </Dropdown.ItemIndicator>
              </Dropdown.RadioItem>
            ))}
          </Dropdown.RadioGroup>
        </Dropdown.Content>
      </Dropdown.Portal>
    </Dropdown.Root>
  );
}
