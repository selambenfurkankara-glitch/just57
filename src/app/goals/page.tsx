import { AppShell } from "@/components/AppShell";
import { CustomGoalForm } from "@/components/CustomGoalForm";
import { GoalCard } from "@/components/GoalCard";
import { MotionPage } from "@/components/MotionPage";
import { goals } from "@/lib/data";

export default function GoalsPage() {
  return (
    <AppShell eyebrow="Your goal">
      <MotionPage>
        <section className="flex flex-1 flex-col pt-8">
          <div>
            <h1 className="text-[40px] font-semibold leading-[1.02] tracking-normal text-ink">
              What will you begin?
            </h1>
            <p className="mt-4 max-w-[310px] text-[17px] leading-7 text-ink/54">
              Write your own goal, then keep one tiny promise to it for 57 seconds.
            </p>
          </div>

          <div className="mt-8">
            <CustomGoalForm />
          </div>

          <div className="mt-8">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink/38">
              Or start with a preset
            </p>
          </div>

          <div className="mt-4 grid gap-4">
            {goals.map((goal) => (
              <GoalCard key={goal.slug} goal={goal} />
            ))}
          </div>
        </section>
      </MotionPage>
    </AppShell>
  );
}
