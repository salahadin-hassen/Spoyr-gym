import type { Metadata } from "next";
import { PageHeader } from "@/components/dashboard/page-header";
import { SettingsPanel } from "@/components/dashboard/settings-panel";
import { getDashboardData } from "@/lib/services/health";

export const metadata: Metadata = { title: "Settings" };
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const data = await getDashboardData();
  return (
    <div className="stagger flex flex-col gap-5">
      <PageHeader
        title="Settings"
        subtitle="Appearance, units, notifications and connected devices."
        notifications={data.notifications}
      />
      <SettingsPanel devices={data.devices} />
    </div>
  );
}
