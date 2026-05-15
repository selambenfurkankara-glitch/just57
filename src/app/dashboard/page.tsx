import { ActivityList } from "@/components/ActivityList";
import { AppShell } from "@/components/AppShell";
import { CategoryBars } from "@/components/CategoryBars";
import { CustomGoalForm } from "@/components/CustomGoalForm";
import { DashboardGoalProgress } from "@/components/DashboardGoalProgress";
import { DashboardWeek } from "@/components/DashboardWeek";
import { DemoModeBanner } from "@/components/DemoModeBanner";
import { MotionPage } from "@/components/MotionPage";
import { OnboardingSteps } from "@/components/OnboardingSteps";
import { ReminderCard } from "@/components/ReminderCard";
import { SealList } from "@/components/SealList";
import { StatCard } from "@/components/StatCard";
import { dashboardData } from "@/lib/data";

type DashboardPageProps = {
  searchParams: Promise<{
    customGoal?: string;
  }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const customGoal = params.customGoal?.trim();

  return (
    <AppShell eyebrow="Dashboard">
      <MotionPage>
        <section className="flex flex-1 flex-col pt-7">
          <div>
            <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-ink/42">
              Today
            </p>
            <h1 className="mt-3 text-[40px] font-semibold leading-[1.02] tracking-normal text-ink">
              Stay close to what matters.
            </h1>
          </div>

          <div className="mt-7">
            <DemoModeBanner />
          </div>

          <div className="mt-4">
            <OnboardingSteps />
          </div>

          <div className="mt-4">
            <DashboardGoalProgress
              fallbackCurrentGoal={dashboardData.currentGoal}
              initialGoalTitle={customGoal}
            />
          </div>

          <div className="mt-7 space-y-4">
            <DashboardWeek days={dashboardData.week} />

            <div className="grid grid-cols-2 gap-3">
              <StatCard
                label="Total kept"
                value={`${dashboardData.stats.totalPromisesKept}`}
              />
              <StatCard label="Consistency" value={`${dashboardData.stats.consistency}%`} />
              <StatCard label="Strongest" value={dashboardData.stats.strongestCategory} />
              <StatCard label="Best time" value={dashboardData.stats.bestTime} />
            </div>

            <CustomGoalForm />
            <SealList seals={dashboardData.seals} />
            <CategoryBars categories={dashboardData.categories} />
            <ActivityList activity={dashboardData.activity} />
            <ReminderCard reminder={dashboardData.reminder} />
          </div>
        </section>
      </MotionPage>
    </AppShell>
  );
}
