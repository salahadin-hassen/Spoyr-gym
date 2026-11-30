import type { Metadata } from "next";
import { DietPlan } from "@/components/dashboard/diet-plan";
import { PageHeader } from "@/components/dashboard/page-header";
import { PlanDetail } from "@/components/dashboard/plan-detail";
import { toIsoDate } from "@/lib/date";
import { getDashboardData } from "@/lib/services/health";

export const metadata: Metadata = { title: "Nutrition" };
export const dynamic = "force-dynamic";

export default async function NutritionPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;
  const now = new Date();
  const data = await getDashboardData(now);
  return (
    <div className="stagger flex flex-col gap-5">
      <PageHeader
        title="Nutrition"
        subtitle="Pick today's plan and tick meals off as you go. Your coach sees it straight away."
        notifications={data.notifications}
      />
      <DietPlan plans={data.diet} showViewAll={false} title="Choose today's plan" />
      <PlanDetail plans={data.diet} todayIso={toIsoDate(now)} initialPlan={plan} />
    </div>
  );
}
