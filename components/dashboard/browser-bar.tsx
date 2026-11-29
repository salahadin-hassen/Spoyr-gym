"use client";

import { ChevronLeft, ChevronRight, Copy, Lock, PanelLeft, Plus, RotateCw, Share } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

const btn =
  "grid size-9 place-items-center rounded-full bg-white/40 text-ink transition-colors hover:bg-white/70 dark:bg-white/10 dark:hover:bg-white/20";

/**
 * The floating visionOS-style browser chrome from inspo 1. Back, forward,
 * reload and share work; the tab controls are decorative and hidden from AT.
 */
export function BrowserBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: "PULSE+", url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }
    } catch {
      /* user dismissed the share sheet */
    }
  }

  return (
    <div className="glass-rail mx-auto hidden h-browser w-full max-w-[38rem] items-center gap-2 rounded-full px-2 md:flex">
      <span aria-hidden className={cn(btn, "pointer-events-none")}>
        <PanelLeft className="size-4" />
      </span>
      <button type="button" aria-label="Back" className={btn} onClick={() => router.back()}>
        <ChevronLeft aria-hidden className="size-4" />
      </button>
      <button type="button" aria-label="Forward" className={btn} onClick={() => router.forward()}>
        <ChevronRight aria-hidden className="size-4" />
      </button>

      <div className="flex h-9 flex-1 items-center gap-2 rounded-full bg-white/40 px-4 text-caption text-ink-2 dark:bg-white/10">
        <span aria-hidden className="text-micro font-semibold">
          aA
        </span>
        <span className="mx-auto flex items-center gap-1.5 truncate text-ink">
          <Lock aria-hidden className="size-3" />
          <span className="sr-only">Address: </span>
          pulseplus.app{pathname}
        </span>
        <button type="button" aria-label="Reload" onClick={() => router.refresh()}>
          <RotateCw aria-hidden className="size-3.5" />
        </button>
      </div>

      <button type="button" aria-label={copied ? "Link copied" : "Share"} className={btn} onClick={share}>
        <Share aria-hidden className="size-4" />
      </button>
      <span aria-hidden className={cn(btn, "pointer-events-none")}>
        <Plus className="size-4" />
      </span>
      <span aria-hidden className={cn(btn, "pointer-events-none")}>
        <Copy className="size-4" />
      </span>
      <span role="status" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
