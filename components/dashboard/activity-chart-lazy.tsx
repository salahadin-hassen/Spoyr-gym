"use client";

import dynamic from "next/dynamic";
import type { ComponentProps, JSX } from "react";
import type { ActivityChart as Chart } from "./activity-chart";

/** Recharts is the heaviest dependency; load it after first paint behind a same-size skeleton. */
export const ActivityChart = dynamic(() => import("./activity-chart").then((m) => m.ActivityChart), {
  ssr: false,
  loading: () => (
    <div aria-hidden className="dash-card flex min-h-[17rem] flex-col gap-4 p-5">
      <div className="h-6 w-40 animate-pulse rounded-full bg-hairline" />
      <div className="flex-1 animate-pulse rounded-tile bg-hairline" />
    </div>
  ),
}) as (props: ComponentProps<typeof Chart>) => JSX.Element;
