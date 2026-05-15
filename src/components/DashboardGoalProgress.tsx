"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CurrentGoalCard } from "@/components/CurrentGoalCard";
import { GoalManager } from "@/components/GoalManager";
import { getLocalActiveGoalTitle, loadGoals, MvpGoal } from "@/lib/mvpStore";

type DashboardGoalProgressProps = {
  initialGoalTitle?: string;
  fallbackCurrentGoal: {
    title: string;
    intention: string;
    streak: number;
    promisesKept: number;
    milestoneTarget: number;
    consistency: number;
  };
};

export function DashboardGoalProgress({
  fallbackCurrentGoal,
  initialGoalTitle,
}: DashboardGoalProgressProps) {
  const [storedGoals, setStoredGoals] = useState<MvpGoal[]>([]);
  const [activeGoalTitle, setActiveGoalTitle] = useState(initialGoalTitle ?? "");
  const [isLoading, setIsLoading] = useState(true);

  async function refreshGoals() {
    const goals = await loadGoals();
    const activeTitle =
      initialGoalTitle || goals.find((goal) => goal.isActive)?.title || getLocalActiveGoalTitle();

    setActiveGoalTitle(activeTitle);
    setStoredGoals(goals);
    setIsLoading(false);
  }

  useEffect(() => {
    let mounted = true;

    async function load() {
      const goals = await loadGoals();
      const activeTitle =
        initialGoalTitle || goals.find((goal) => goal.isActive)?.title || getLocalActiveGoalTitle();

      if (!mounted) {
        return;
      }

      setActiveGoalTitle(activeTitle);
      setStoredGoals(goals);
      setIsLoading(false);
    }

    void load();

    return () => {
      mounted = false;
    };
  }, [initialGoalTitle]);

  const activeStoredGoal = storedGoals.find((goal) => goal.title === activeGoalTitle);
  const hasUserGoal = Boolean(activeStoredGoal || activeGoalTitle);
  const currentGoalTitle = activeStoredGoal?.title || activeGoalTitle || "Write your first goal";

  const currentGoal = {
    ...fallbackCurrentGoal,
    title: currentGoalTitle,
    intention: hasUserGoal
      ? fallbackCurrentGoal.intention
      : "Add one goal below, then touch it for 57 seconds.",
    promisesKept: activeStoredGoal?.promisesKept ?? 0,
    streak: activeStoredGoal?.streak ?? 0,
    milestoneTarget: activeStoredGoal?.milestoneTarget ?? 57,
  };

  const visibleGoals = useMemo(() => {
    const localGoals = storedGoals.map((goal) => ({
      title: goal.title,
      category: goal.category,
      promisesKept: goal.promisesKept,
      streak: goal.streak,
      milestoneTarget: goal.milestoneTarget,
      isActive: goal.title === currentGoalTitle,
    }));
    const searchGoal =
      activeGoalTitle && !localGoals.some((goal) => goal.title === activeGoalTitle)
        ? [
            {
              title: activeGoalTitle,
              category: "Personal",
              promisesKept: 0,
              streak: 0,
              milestoneTarget: 57,
              isActive: true,
            },
          ]
        : [];

    return [...searchGoal, ...localGoals];
  }, [activeGoalTitle, currentGoalTitle, storedGoals]);

  return (
    <>
      {isLoading ? (
        <div className="mb-4 rounded-[24px] border border-line bg-white/70 p-4 text-[13px] font-medium text-ink/42 shadow-soft">
          Loading your goals...
        </div>
      ) : null}
      <CurrentGoalCard goal={currentGoal} />
      <Link
        href={
          hasUserGoal ? `/timer?customGoal=${encodeURIComponent(currentGoalTitle)}` : "#add-goal"
        }
        className="mt-4 flex h-14 w-full items-center justify-center rounded-full bg-ink px-6 text-[15px] font-semibold text-paper shadow-lift transition active:scale-[0.98]"
      >
        {hasUserGoal ? "Start 57 seconds" : "Add a goal first"}
      </Link>
      <div className="mt-4 rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-[14px] font-semibold text-ink">
              {activeStoredGoal?.lastCompletedAt ? "Promise kept." : "Goal ready."}
            </p>
            <p className="mt-1 text-[13px] leading-5 text-ink/48">
              {activeStoredGoal?.lastCompletedAt
                ? `57 seconds completed · ${currentGoalTitle}`
                : `Start with 57 seconds · ${currentGoalTitle}`}
            </p>
          </div>
          <p className="rounded-full bg-mist px-3 py-1 text-[12px] font-semibold text-ink/46">
            {activeStoredGoal?.lastCompletedAt ? "Today" : "Now"}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <GoalManager goals={visibleGoals} onChange={() => void refreshGoals()} />
      </div>
    </>
  );
}
