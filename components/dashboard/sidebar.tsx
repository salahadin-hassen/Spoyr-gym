"use client";

import { Dumbbell } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "@/components/ui/theme";
import { cn } from "@/lib/utils";
import { isActive, navItems } from "./nav-items";

/** Floating glass rail on the left (inspo 1). Hidden below md, where MobileNav takes over. */
export function Sidebar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Dashboard"
      className="glass-rail hidden w-rail shrink-0 flex-col items-center gap-2 rounded-rail py-6 md:flex"
    >
      <Link
        href="/"
        aria-label="PULSE+ home"
        className="mb-6 grid size-11 place-items-center text-orange"
      >
        <Dumbbell aria-hidden className="size-7" strokeWidth={2.25} />
      </Link>

      <ul className="flex flex-col gap-3">
        {navItems.map(({ href, label, Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-label={label}
                title={label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "grid size-11 place-items-center rounded-tile transition-colors duration-200",
                  active
                    ? "bg-orange-strong text-white shadow-orange"
                    : "text-ink-2 hover:bg-hairline hover:text-ink",
                )}
              >
                <Icon aria-hidden className="size-5" strokeWidth={2} />
              </Link>
            </li>
          );
        })}
      </ul>

      <ThemeSwitch className="mt-auto" />
    </nav>
  );
}

/** Bottom tab bar for phones. */
export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Dashboard"
      className="glass-rail fixed inset-x-3 bottom-3 z-40 rounded-rail px-2 py-2 md:hidden"
    >
      <ul className="grid grid-cols-6">
        {navItems.map(({ href, label, Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href} className="flex justify-center">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                aria-label={label}
                className={cn(
                  "grid size-11 place-items-center rounded-full transition-colors",
                  active ? "bg-orange-strong text-white shadow-orange" : "text-ink-2",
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
