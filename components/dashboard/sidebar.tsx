"use client";

import { Dumbbell } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "@/components/ui/theme";
import { cn } from "@/lib/utils";
import { isActive, navItems } from "./nav-items";

/** Rail item size (size-11) + gap (gap-3), used to slide the active marker. */
const RAIL_STEP_REM = 2.75 + 0.75;

function activeIndex(pathname: string) {
  return navItems.findIndex((n) => isActive(pathname, n.href));
}

/** Floating glass rail on the left (inspo 1). Hidden below md, where MobileNav takes over. */
export function Sidebar() {
  const pathname = usePathname();
  const current = activeIndex(pathname);

  return (
    <nav
      aria-label="Dashboard"
      className="glass-rail sticky top-6 z-30 hidden h-[calc(100svh-3rem)] w-rail shrink-0 flex-col items-center gap-2 self-start rounded-rail py-6 md:flex"
    >
      <Link
        href="/"
        aria-label="PULSE+ home"
        className="press mb-6 grid size-11 place-items-center text-orange transition-transform hover:-rotate-12"
      >
        <Dumbbell aria-hidden className="size-7" strokeWidth={2.25} />
      </Link>

      <ul className="relative flex flex-col gap-3">
        {/* The orange square glides to the active item instead of jumping. */}
        <span
          aria-hidden
          className={cn(
            "absolute left-0 top-0 size-11 rounded-tile bg-orange-strong shadow-orange transition-[transform,opacity] duration-500 ease-[var(--ease-spring)]",
            current < 0 && "opacity-0",
          )}
          style={{ transform: `translateY(${Math.max(current, 0) * RAIL_STEP_REM}rem)` }}
        />
        {navItems.map(({ href, label, Icon }, i) => {
          const active = i === current;
          return (
            <li key={href} className="group relative">
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "press relative grid size-11 place-items-center rounded-tile transition-colors duration-300",
                  active ? "text-white" : "text-ink-2 hover:bg-hairline hover:text-ink",
                )}
              >
                <Icon
                  aria-hidden
                  className="size-5 transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-110"
                  strokeWidth={2}
                />
              </Link>
              {/* Hover/focus label */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-full top-1/2 ml-4 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-chip bg-card px-2.5 py-1 text-caption font-medium text-ink opacity-0 shadow-card transition-[opacity,transform] duration-200 ease-out group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100"
              >
                {label}
              </span>
            </li>
          );
        })}
      </ul>

      <ThemeSwitch className="mt-auto" />
    </nav>
  );
}

/** Bottom tab bar for phones, with the same gliding marker. */
export function MobileNav() {
  const pathname = usePathname();
  const current = activeIndex(pathname);
  return (
    <nav
      aria-label="Dashboard"
      className="glass-rail fixed inset-x-3 bottom-3 z-40 rounded-rail px-2 py-2 md:hidden"
    >
      <ul className="relative grid grid-cols-6">
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-0 left-0 flex w-[calc(100%/6)] justify-center transition-[transform,opacity] duration-500 ease-[var(--ease-spring)]",
            current < 0 && "opacity-0",
          )}
          style={{ transform: `translateX(${Math.max(current, 0) * 100}%)` }}
        >
          <span className="size-11 rounded-full bg-orange-strong shadow-orange" />
        </span>
        {navItems.map(({ href, label, Icon }, i) => {
          const active = i === current;
          return (
            <li key={href} className="relative flex justify-center">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                aria-label={label}
                className={cn(
                  "press grid size-11 place-items-center rounded-full transition-colors duration-300",
                  active ? "text-white" : "text-ink-2",
                )}
              >
                <Icon aria-hidden className="size-5" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
