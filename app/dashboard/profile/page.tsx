import type { Metadata } from "next";
import { PageHeader } from "@/components/dashboard/page-header";
import { ProfileEditor } from "@/components/dashboard/profile-editor";
import { MS_PER_DAY, fromIsoDate } from "@/lib/date";
import { getDashboardData } from "@/lib/services/health";

export const metadata: Metadata = { title: "Profile" };
export const dynamic = "force-dynamic";

const WEEK_DAYS = 7;

export default async function ProfilePage() {
  const now = new Date();
  const data = await getDashboardData(now);
  const sessionsThisWeek = data.workouts.filter(
    (w) => (now.getTime() - fromIsoDate(w.date).getTime()) / MS_PER_DAY < WEEK_DAYS,
  ).length;

  return (
    <div className="stagger flex flex-col gap-5">
      <PageHeader
        title="Profile"
        subtitle="Your measurements set heart-rate zones and calorie targets."
        notifications={data.notifications}
      />
      <ProfileEditor profile={data.profile} records={data.records} sessionsThisWeek={sessionsThisWeek} />
    </div>
  );
}
