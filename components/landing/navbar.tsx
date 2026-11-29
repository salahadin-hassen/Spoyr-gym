"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IconButton, PillButton } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "#programs", label: "Programs" },
  { href: "#coaching", label: "Coaching" },
  { href: "#app", label: "The app" },
  { href: "#stories", label: "Stories" },
  { href: "#about", label: "About" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative z-30">
      <nav
        aria-label="Main"
        className="mx-auto flex h-nav max-w-shell items-center justify-between px-gutter"
      >
        <Logo className="text-white" />

        <ul className="hidden items-center gap-10 text-sm text-on-blue-2 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <PillButton asChild size="sm" className="hidden h-10 sm:inline-flex">
            <a href="#contact">
              Contact us
              <span aria-hidden>↗</span>
            </a>
          </PillButton>
          <IconButton
            label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </IconButton>
        </div>
      </nav>

      <div
        id="site-menu"
        hidden={!open}
        className={cn("absolute inset-x-gutter top-nav rounded-card p-2 glass-blue backdrop-blur-window")}
      >
        <ul className="grid gap-1 text-base text-white">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-tile px-4 py-3 hover:bg-white/10"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="block rounded-tile px-4 py-3 hover:bg-white/10"
            >
              Open your dashboard
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
