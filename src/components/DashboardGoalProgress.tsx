"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CurrentGoalCard } from "@/components/CurrentGoalCard";
import { GoalList } from "@/components/GoalList";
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
  fallbackGoals: Array<{
    title: string;
    category: string;
    promisesKept: number;
    streak: number;
    milestoneTarget: number;
    isActive: boolean;
  }>;
};

export function DashboardGoalProgress({
  fallbackCurrentGoal,
  fallbackGoals,
  initialGoalTitle,
}: DashboardGoalProgressProps) {
  const [storedGoals, setStoredGoals] = useState<MvpGoal[]>([]);
  const [activeGoalTitle, setActiveGoalTitle] = useState(initialGoalTitle ?? "");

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
    }

    void load();

    return () => {
      mounted = false;
    };
  }, [initialGoalTitle]);

  const activeStoredGoal = storedGoals.find((goal) => goal.title === activeGoalTitle);
  const currentGoalTitle = activeStoredGoal?.title || activeGoalTitle || fallbackCurrentGoal.title;

  const currentGoal = {
    ...fallbackCurrentGoal,
    title: currentGoalTitle,
    promisesKept: activeStoredGoal?.promisesKept ?? fallbackCurrentGoal.promisesKept,
    streak: activeStoredGoal?.streak ?? fallbackCurrentGoal.streak,
    milestoneTarget: activeStoredGoal?.milestoneTarget ?? fallbackCurrentGoal.milestoneTarget,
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
    const fallbackWithoutDuplicates = fallbackGoals
      .filter((goal) => !localGoals.some((localGoal) => localGoal.title === goal.title))
      .map((goal) => ({
        ...goal,
        isActive: goal.title === currentGoalTitle,
      }));

    return [...localGoals, ...fallbackWithoutDuplicates];
  }, [currentGoalTitle, fallbackGoals, storedGoals]);

  return (
    <>
      <CurrentGoalCard goal={currentGoal} />
      <Link
        href={`/timer?customGoal=${encodeURIComponent(currentGoalTitle)}`}
        className="mt-4 flex h-14 w-full items-center justify-center rounded-full bg-ink px-6 text-[15px] font-semibold text-paper shadow-lift transition active:scale-[0.98]"
      >
        Start 57 seconds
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
        <GoalList goals={visibleGoals} />
      </div>
    </>
  );
}
