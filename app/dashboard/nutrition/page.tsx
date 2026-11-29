import type { Metadata } from "next";
import { DietPlan } from "@/components/dashboard/diet-plan";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { getDashboardData } from "@/lib/services/health";

export const metadata: Metadata = { title: "Nutrition" };
export const dynamic = "force-dynamic";

export default async function NutritionPage() {
  const data = await getDashboardData();
  const calories = data.kpis.find((k) => k.key === "calories");
  return (
    <div className="flex flex-col gap-6 p-4 sm:p-window">
      <PageHeader title="Nutrition" subtitle="Pick today's plan. Your coach sees the change straight away." />
      <DietPlan plans={data.diet} showViewAll={false} />
      {calories && (
        <div className="max-w-xs">
          <KpiCard metric={calories} />
        </div>
      )}
    </div>
  );
}
