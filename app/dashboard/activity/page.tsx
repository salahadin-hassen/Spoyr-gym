import type { Metadata } from "next";
import { ActivityChart } from "@/components/dashboard/activity-chart-lazy";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { WorkoutCard } from "@/components/dashboard/workout-card";
import { getDashboardData } from "@/lib/services/health";

export const metadata: Metadata = { title: "Activity" };
export const dynamic = "force-dynamic";

export default async function ActivityPage() {
  const data = await getDashboardData();
  return (
    <div className="flex flex-col gap-4 p-4 sm:p-window">
      <PageHeader title="Activity" subtitle="How close you came to your activity goal, and how fast you moved." />
      <ActivityChart data={data.activity} height={320} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <WorkoutCard workout={data.workout} />
        <div className="grid grid-cols-2 gap-4">
          {data.kpis.map((k) => (
            <KpiCard key={k.key} metric={k} />
          ))}
        </div>
      </div>
    </div>
  );
}
