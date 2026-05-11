export type StoredGoal = {
  title: string;
  category: string;
  promisesKept: number;
  streak: number;
  milestoneTarget: number;
  lastCompletedAt?: string;
};

const activeGoalKey = "just57_active_goal";
const goalsKey = "just57_goals";

function readStoredGoals(): StoredGoal[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const value = window.localStorage.getItem(goalsKey);
    return value ? (JSON.parse(value) as StoredGoal[]) : [];
  } catch {
    return [];
  }
}

function writeStoredGoals(goals: StoredGoal[]) {
  window.localStorage.setItem(goalsKey, JSON.stringify(goals));
}

export function saveActiveGoal(title: string) {
  const cleanTitle = title.trim();

  if (!cleanTitle || typeof window === "undefined") {
    return;
  }

  const goals = readStoredGoals();
  const existingGoal = goals.find((goal) => goal.title === cleanTitle);
  const nextGoal: StoredGoal = existingGoal ?? {
    title: cleanTitle,
    category: "Personal",
    promisesKept: 0,
    streak: 0,
    milestoneTarget: 57,
  };

  writeStoredGoals([nextGoal, ...goals.filter((goal) => goal.title !== cleanTitle)]);
  window.localStorage.setItem(activeGoalKey, cleanTitle);
}

export function completeActiveGoal(title: string) {
  const cleanTitle = title.trim();

  if (!cleanTitle || typeof window === "undefined") {
    return;
  }

  const goals = readStoredGoals();
  const existingGoal = goals.find((goal) => goal.title === cleanTitle);
  const nextGoal: StoredGoal = {
    title: cleanTitle,
    category: existingGoal?.category ?? "Personal",
    promisesKept: (existingGoal?.promisesKept ?? 0) + 1,
    streak: Math.max((existingGoal?.streak ?? 0) + 1, 1),
    milestoneTarget: existingGoal?.milestoneTarget ?? 57,
    lastCompletedAt: new Date().toISOString(),
  };

  writeStoredGoals([nextGoal, ...goals.filter((goal) => goal.title !== cleanTitle)]);
  window.localStorage.setItem(activeGoalKey, cleanTitle);
}

export function getActiveGoalTitle() {
  if (typeof window === "undefined") {
    return "";
  }

  return window.localStorage.getItem(activeGoalKey) ?? "";
}

export function getStoredGoals() {
  return readStoredGoals();
}

export { completeGoal as completeActiveGoalV2, loadGoals, saveGoal as saveActiveGoalV2 } from "@/lib/mvpStore";
