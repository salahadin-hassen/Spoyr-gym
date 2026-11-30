import { ActivityChart } from "@/components/dashboard/activity-chart-lazy";
import { Calendar } from "@/components/dashboard/calendar";
import { DietPlan } from "@/components/dashboard/diet-plan";
import { KpiCard, kpiHref } from "@/components/dashboard/kpi-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { BodyStats, ProfileHeader } from "@/components/dashboard/profile-panel";
import { ScheduledList } from "@/components/dashboard/scheduled-list";
import { WorkoutCard } from "@/components/dashboard/workout-card";
import { greetingFor, toIsoDate } from "@/lib/date";
import { getDashboardData } from "@/lib/services/health";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const now = new Date();
  const data = await getDashboardData(now);

  return (
    <div className="grid gap-6 xl:grid-cols-dash">
      <div className="stagger flex min-w-0 flex-col gap-5">
        <PageHeader
          title={
            <>
              {greetingFor(now)}, <span className="font-bold">{data.profile.firstName}</span>{" "}
              <span aria-hidden>👋</span>
            </>
          }
          subtitle="Your training week at a glance."
          notifications={data.notifications}
        />

        <div className="stagger grid grid-cols-2 gap-4 lg:grid-cols-4">
          {data.kpis.map((k) => (
            <KpiCard key={k.key} metric={k} href={kpiHref[k.key]} />
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-dash-row2">
          <ActivityChart data={data.activity} />
          <WorkoutCard workout={data.workout} />
        </div>

        <DietPlan plans={data.diet} />
      </div>

      <Panel label="Your profile and schedule" className="animate-rise md:grid md:grid-cols-2 md:items-start xl:sticky xl:top-6 xl:flex xl:self-start">
        <div className="stagger flex flex-col gap-4">
          <ProfileHeader profile={data.profile} />
          <BodyStats profile={data.profile} />
          <Calendar log={data.trainingLog} todayIso={toIsoDate(now)} />
        </div>
        <ScheduledList sessions={data.scheduled} />
      </Panel>
    </div>
  );
}
