"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export type MvpGoal = {
  id?: string;
  title: string;
  category: string;
  promisesKept: number;
  streak: number;
  milestoneTarget: number;
  isActive: boolean;
  lastCompletedAt?: string;
};

const activeGoalKey = "just57_active_goal";
const goalsKey = "just57_goals";

function readLocalGoals(): MvpGoal[] {
  try {
    const value = window.localStorage.getItem(goalsKey);
    return value ? (JSON.parse(value) as MvpGoal[]) : [];
  } catch {
    return [];
  }
}

function writeLocalGoals(goals: MvpGoal[]) {
  window.localStorage.setItem(goalsKey, JSON.stringify(goals));
}

function upsertLocalGoal(title: string) {
  const goals = readLocalGoals();
  const existingGoal = goals.find((goal) => goal.title === title);
  const nextGoal: MvpGoal = existingGoal ?? {
    title,
    category: "Personal",
    promisesKept: 0,
    streak: 0,
    milestoneTarget: 57,
    isActive: true,
  };

  writeLocalGoals([
    { ...nextGoal, isActive: true },
    ...goals
      .filter((goal) => goal.title !== title)
      .map((goal) => ({ ...goal, isActive: false })),
  ]);
  window.localStorage.setItem(activeGoalKey, title);
}

export async function saveGoal(title: string) {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    return;
  }

  const supabase = createSupabaseBrowserClient();

  if (!supabase) {
    upsertLocalGoal(cleanTitle);
    return;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    upsertLocalGoal(cleanTitle);
    return;
  }

  const { data: existingGoal } = await supabase
    .from("goals")
    .select("id")
    .eq("user_id", user.id)
    .eq("title", cleanTitle)
    .maybeSingle();

  await supabase.from("goals").update({ is_current: false }).eq("user_id", user.id);
  const { error } = existingGoal
    ? await supabase.from("goals").update({ is_current: true }).eq("id", existingGoal.id)
    : await supabase.from("goals").insert({
        category: "Personal",
        is_current: true,
        milestone_target: 57,
        title: cleanTitle,
        user_id: user.id,
      });

  if (error && error.code !== "23505") {
    upsertLocalGoal(cleanTitle);
    return;
  }

  window.localStorage.setItem(activeGoalKey, cleanTitle);
}

export async function completeGoal(title: string) {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    return;
  }

  const supabase = createSupabaseBrowserClient();

  if (!supabase) {
    completeLocalGoal(cleanTitle);
    return;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    completeLocalGoal(cleanTitle);
    return;
  }

  let { data: goal } = await supabase
    .from("goals")
    .select("id")
    .eq("user_id", user.id)
    .eq("title", cleanTitle)
    .maybeSingle();

  if (!goal) {
    const { data: createdGoal } = await supabase
      .from("goals")
      .insert({
        category: "Personal",
        is_current: true,
        milestone_target: 57,
        title: cleanTitle,
        user_id: user.id,
      })
      .select("id")
      .single();
    goal = createdGoal;
  }

  if (!goal) {
    completeLocalGoal(cleanTitle);
    return;
  }

  await supabase.from("promise_sessions").insert({
    completed_at: new Date().toISOString(),
    duration_seconds: 57,
    goal_id: goal.id,
    source: "web",
    status: "completed",
    user_id: user.id,
  });

  window.localStorage.setItem(activeGoalKey, cleanTitle);
  completeLocalGoal(cleanTitle);
}

function completeLocalGoal(title: string) {
  const goals = readLocalGoals();
  const existingGoal = goals.find((goal) => goal.title === title);
  const nextGoal: MvpGoal = {
    title,
    category: existingGoal?.category ?? "Personal",
    promisesKept: (existingGoal?.promisesKept ?? 0) + 1,
    streak: Math.max((existingGoal?.streak ?? 0) + 1, 1),
    milestoneTarget: existingGoal?.milestoneTarget ?? 57,
    isActive: true,
    lastCompletedAt: new Date().toISOString(),
  };

  writeLocalGoals([
    nextGoal,
    ...goals
      .filter((goal) => goal.title !== title)
      .map((goal) => ({ ...goal, isActive: false })),
  ]);
  window.localStorage.setItem(activeGoalKey, title);
}

export async function loadGoals(): Promise<MvpGoal[]> {
  const supabase = createSupabaseBrowserClient();

  if (!supabase) {
    return readLocalGoals();
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return readLocalGoals();
  }

  const { data: goals } = await supabase
    .from("goals")
    .select("id,title,category,milestone_target,is_current,promise_sessions(completed_at)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (!goals) {
    return readLocalGoals();
  }

  return goals.map((goal) => {
    const sessions = goal.promise_sessions ?? [];

    return {
      id: goal.id,
      title: goal.title,
      category: goal.category,
      promisesKept: sessions.length,
      streak: calculateSimpleStreak(sessions.map((session) => session.completed_at)),
      milestoneTarget: goal.milestone_target,
      isActive: goal.is_current,
      lastCompletedAt: sessions[0]?.completed_at,
    };
  });
}

export function getLocalActiveGoalTitle() {
  return window.localStorage.getItem(activeGoalKey) ?? "";
}

function calculateSimpleStreak(completedAtValues: Array<string | null>) {
  const uniqueDays = Array.from(
    new Set(
      completedAtValues
        .filter(Boolean)
        .map((value) => new Date(value as string).toISOString().slice(0, 10)),
    ),
  ).sort((a, b) => (a > b ? -1 : 1));

  if (uniqueDays.length === 0) {
    return 0;
  }

  let streak = 1;
  const cursor = new Date(uniqueDays[0]);

  for (const day of uniqueDays.slice(1)) {
    cursor.setDate(cursor.getDate() - 1);
    const expected = cursor.toISOString().slice(0, 10);

    if (day !== expected) {
      break;
    }

    streak += 1;
  }

  return streak;
}
