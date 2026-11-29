import { CountUp } from "@/components/ui/count-up";
import { cn } from "@/lib/utils";

/**
 * Decorative sparklines that sit beside a hero number (inspo 1, KPI row).
 * The number carries the information, so these are aria-hidden.
 * Animation is plain CSS (keyframes in globals.css) so the dashboard ships
 * no animation library; prefers-reduced-motion disables it globally.
 */

const BAR_STAGGER_MS = 30;

/** Vertical "barcode" bars centred on a midline: Calories and Sleep. */
export function BarcodeViz({ samples, className }: { samples: number[]; className?: string }) {
  const max = Math.max(...samples);
  return (
    <div aria-hidden className={cn("flex h-14 items-center justify-between px-1", className)}>
      {samples.map((s, i) => (
        <span
          key={i}
          className={cn("viz-bar w-[3px] rounded-full bg-current", i % 3 === 1 ? "opacity-40" : "opacity-100")}
          style={{ height: `${(s / max) * 100}%`, animationDelay: `${200 + i * BAR_STAGGER_MS}ms` }}
        />
      ))}
    </div>
  );
}

const ECG_W = 200;
const ECG_H = 64;

function ecgPath(samples: number[]) {
  const mid = ECG_H / 2;
  const step = ECG_W / samples.length;
  let d = `M0 ${mid}`;
  samples.forEach((s, i) => {
    const x = i * step;
    if (s > 90) {
      // QRS complex: small dip, tall spike, deep trough, back to baseline
      d += ` L${x + step * 0.2} ${mid} L${x + step * 0.3} ${mid + 4} L${x + step * 0.45} ${4} L${x + step * 0.6} ${ECG_H - 6} L${x + step * 0.75} ${mid} L${x + step} ${mid}`;
    } else {
      const bump = (s - 70) * 0.6;
      d += ` L${x + step * 0.4} ${mid} Q${x + step * 0.6} ${mid - 6 - bump} ${x + step * 0.8} ${mid} L${x + step} ${mid}`;
    }
  });
  return d;
}

/** ECG trace: Heart rate. */
export function EcgViz({ samples, className }: { samples: number[]; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${ECG_W} ${ECG_H}`}
      preserveAspectRatio="none"
      className={cn("h-14 w-full overflow-visible", className)}
    >
      <path
        d={ecgPath(samples)}
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="viz-draw"
      />
    </svg>
  );
}

const RING_R = 40;
const RING_C = 2 * Math.PI * RING_R;

/** Progress ring with the value inside: Steps. */
export function RingViz({
  value,
  goal,
  label,
  className,
}: {
  value: number;
  goal: number;
  label: string;
  className?: string;
}) {
  const offset = RING_C * (1 - Math.min(value / goal, 1));
  return (
    <div className={cn("relative grid size-[6rem] place-items-center", className)}>
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r={RING_R} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={9} />
        <circle
          cx="50"
          cy="50"
          r={RING_R}
          fill="none"
          stroke="currentColor"
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={RING_C}
          strokeDashoffset={offset}
          className="viz-ring"
          style={{ ["--ring-from" as string]: RING_C }}
        />
      </svg>
      <div className="text-center">
        <CountUp value={value} className="block font-display text-xl font-bold text-ink" />
        <span className="text-micro text-ink-2">{label}</span>
      </div>
    </div>
  );
}
