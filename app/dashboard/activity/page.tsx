import type { Metadata } from "next";
import { ActivityChart } from "@/components/dashboard/activity-chart-lazy";
import { ActivitySummary } from "@/components/dashboard/activity-summary";
import { HeartZones } from "@/components/dashboard/heart-zones";
import { PageHeader } from "@/components/dashboard/page-header";
import { WorkoutCard } from "@/components/dashboard/workout-card";
import { WorkoutLog } from "@/components/dashboard/workout-log";
import { toIsoDate } from "@/lib/date";
import { getDashboardData } from "@/lib/services/health";

export const metadata: Metadata = { title: "Activity" };
export const dynamic = "force-dynamic";

export default async function ActivityPage({
  searchParams,
}: {
  searchParams: Promise<{ workout?: string }>;
}) {
  const { workout } = await searchParams;
  const now = new Date();
  const data = await getDashboardData(now);
  const todayIso = toIsoDate(now);

  return (
    <div className="stagger flex flex-col gap-5">
      <PageHeader
        title="Activity"
        subtitle="How close you came to your goal, how hard you worked, and what you did."
        notifications={data.notifications}
      />
      <ActivitySummary workouts={data.workouts} weekly={data.activity.weekly} todayIso={todayIso} />
      <div className="grid gap-4 lg:grid-cols-dash-row2">
        <ActivityChart data={data.activity} defaultRange="weekly" control="segmented" height={260} title="Goal progress" />
        <WorkoutCard workout={data.workout} />
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <WorkoutLog workouts={data.workouts} todayIso={todayIso} initialOpen={workout} />
        <HeartZones zones={data.heartZones} />
      </div>
    </div>
  );
}
