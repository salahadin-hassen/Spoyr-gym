import type { Metadata } from "next";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { SchedulePlanner } from "@/components/dashboard/schedule-planner";
import { toIsoDate } from "@/lib/date";
import { getDashboardData } from "@/lib/services/health";

export const metadata: Metadata = { title: "Schedule" };
export const dynamic = "force-dynamic";

export default async function SchedulePage({
  searchParams,
}: {
  searchParams: Promise<{ session?: string }>;
}) {
  const { session } = await searchParams;
  const now = new Date();
  const data = await getDashboardData(now);
  const done = Object.values(data.trainingLog).filter((s) => s === "completed").length;
  const missed = Object.values(data.trainingLog).filter((s) => s === "missed").length;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <PageHeader
          title="Schedule"
          subtitle={`${done} sessions completed and ${missed} missed in the last two weeks. Pick a day to see what happened.`}
          notifications={data.notifications}
        />
      </div>
      <Panel label="Calendar and classes" className="animate-rise">
        <SchedulePlanner
          log={data.trainingLog}
          workouts={data.workouts}
          sessions={data.scheduled}
          todayIso={toIsoDate(now)}
          focusSession={session}
        />
      </Panel>
    </div>
  );
}
