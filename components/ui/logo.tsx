import Link from "next/link";
import { cn } from "@/lib/utils";

/** PULSE+ wordmark: heavy italic display type, matching the weight of the hero headline. */
export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      aria-label="PULSE+ home"
      className={cn(
        "font-display text-2xl font-black italic leading-none tracking-[-0.04em]",
        className,
      )}
    >
      PULSE<span className="align-top text-[0.8em]">+</span>
    </Link>
  );
}
