import type { Metadata } from "next";
import { PageHeader } from "@/components/dashboard/page-header";
import { Panel } from "@/components/dashboard/panel";
import { BodyStats, ProfileHeader } from "@/components/dashboard/profile-panel";
import { getDashboardData } from "@/lib/services/health";

export const metadata: Metadata = { title: "Profile" };
export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const { profile } = await getDashboardData();
  return (
    <div className="flex flex-col">
      <div className="p-4 sm:p-window">
        <PageHeader title="Profile" subtitle="Body measurements are used to set your heart-rate zones and calorie targets." />
      </div>
      <Panel label="Profile details" className="max-w-xl rounded-br-window">
        <ProfileHeader profile={profile} />
        <BodyStats profile={profile} />
      </Panel>
    </div>
  );
}
