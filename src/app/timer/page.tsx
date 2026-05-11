import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/MotionPage";
import { TimerExperience } from "@/components/TimerExperience";

type TimerPageProps = {
  searchParams: Promise<{
    customGoal?: string;
    goal?: string;
  }>;
};

export default async function TimerPage({ searchParams }: TimerPageProps) {
  const params = await searchParams;

  return (
    <AppShell eyebrow="57 seconds">
      <MotionPage>
        <TimerExperience customGoal={params.customGoal} goalSlug={params.goal} />
      </MotionPage>
    </AppShell>
  );
}
