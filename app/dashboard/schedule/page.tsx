import type { Metadata } from "next";
import { Calendar } from "@/components/dashboard/calendar";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { ScheduledList } from "@/components/dashboard/scheduled-list";
import { toIsoDate } from "@/lib/date";
import { getDashboardData } from "@/lib/services/health";

export const metadata: Metadata = { title: "Schedule" };
export const dynamic = "force-dynamic";

export default async function SchedulePage() {
  const now = new Date();
  const data = await getDashboardData(now);
  const done = Object.values(data.trainingLog).filter((s) => s === "completed").length;
  const missed = Object.values(data.trainingLog).filter((s) => s === "missed").length;
  return (
    <div className="flex flex-col">
      <div className="p-4 sm:p-window">
        <PageHeader
          title="Schedule"
          subtitle={`${done} sessions completed and ${missed} missed in the last two weeks.`}
        />
      </div>
      <Panel label="Calendar and classes" className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <Calendar log={data.trainingLog} todayIso={toIsoDate(now)} />
        <ScheduledList sessions={data.scheduled} showViewAll={false} />
      </Panel>
    </div>
  );
}
