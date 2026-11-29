"use client";

import { useEffect, useRef, useState } from "react";
import { formatNumber } from "@/lib/utils";

const DURATION_MS = 1400;
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

/**
 * Counts from 0 to `value` once the number scrolls into view. Dependency-free
 * (requestAnimationFrame + IntersectionObserver) so it adds no bundle weight.
 */
export function CountUp({
  value,
  decimals = 0,
  className,
}: {
  value: number;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION_MS, 1);
          setDisplay(value * easeOutExpo(t));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "-40px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {/* Screen readers get the final value straight away. */}
      <span className="sr-only">{formatNumber(value, decimals)}</span>
      <span aria-hidden className="tabular">
        {formatNumber(display, decimals)}
      </span>
    </span>
  );
}
