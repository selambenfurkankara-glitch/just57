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

export async function completeGoal(title: string): Promise<MvpGoal | null> {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    return null;
  }

  const supabase = createSupabaseBrowserClient();

  if (!supabase) {
    return completeLocalGoal(cleanTitle);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return completeLocalGoal(cleanTitle);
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
    return completeLocalGoal(cleanTitle);
  }

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const { data: existingSession } = await supabase
    .from("promise_sessions")
    .select("id")
    .eq("user_id", user.id)
    .eq("goal_id", goal.id)
    .eq("status", "completed")
    .gte("completed_at", todayStart.toISOString())
    .maybeSingle();

  if (existingSession) {
    window.localStorage.setItem(activeGoalKey, cleanTitle);
    return completeLocalGoal(cleanTitle);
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
  return completeLocalGoal(cleanTitle);
}

function completeLocalGoal(title: string) {
  const goals = readLocalGoals();
  const existingGoal = goals.find((goal) => goal.title === title);
  const today = new Date().toISOString().slice(0, 10);
  const wasCompletedToday = existingGoal?.lastCompletedAt?.slice(0, 10) === today;
  const nextGoal: MvpGoal = {
    title,
    category: existingGoal?.category ?? "Personal",
    promisesKept: (existingGoal?.promisesKept ?? 0) + (wasCompletedToday ? 0 : 1),
    streak: wasCompletedToday
      ? existingGoal?.streak ?? 1
      : Math.max((existingGoal?.streak ?? 0) + 1, 1),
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
  return nextGoal;
}

export async function setCurrentGoal(title: string) {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    return;
  }

  const supabase = createSupabaseBrowserClient();

  if (!supabase) {
    setLocalCurrentGoal(cleanTitle);
    return;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    setLocalCurrentGoal(cleanTitle);
    return;
  }

  await supabase.from("goals").update({ is_current: false }).eq("user_id", user.id);
  await supabase
    .from("goals")
    .update({ is_current: true })
    .eq("user_id", user.id)
    .eq("title", cleanTitle);
  setLocalCurrentGoal(cleanTitle);
}

export async function renameGoal(oldTitle: string, nextTitle: string) {
  const cleanOldTitle = oldTitle.trim();
  const cleanNextTitle = nextTitle.trim();

  if (!cleanOldTitle || !cleanNextTitle) {
    return;
  }

  const supabase = createSupabaseBrowserClient();

  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase
        .from("goals")
        .update({ title: cleanNextTitle })
        .eq("user_id", user.id)
        .eq("title", cleanOldTitle);
    }
  }

  const goals = readLocalGoals();
  writeLocalGoals(
    goals.map((goal) =>
      goal.title === cleanOldTitle
        ? {
            ...goal,
            title: cleanNextTitle,
          }
        : goal,
    ),
  );

  if (window.localStorage.getItem(activeGoalKey) === cleanOldTitle) {
    window.localStorage.setItem(activeGoalKey, cleanNextTitle);
  }
}

export async function deleteGoal(title: string) {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    return;
  }

  const supabase = createSupabaseBrowserClient();

  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase.from("goals").delete().eq("user_id", user.id).eq("title", cleanTitle);
    }
  }

  const remainingGoals = readLocalGoals().filter((goal) => goal.title !== cleanTitle);
  const nextActiveGoal = remainingGoals[0]?.title ?? "";
  writeLocalGoals(
    remainingGoals.map((goal, index) => ({
      ...goal,
      isActive: index === 0,
    })),
  );
  window.localStorage.setItem(activeGoalKey, nextActiveGoal);
}

function setLocalCurrentGoal(title: string) {
  const goals = readLocalGoals();
  writeLocalGoals(
    goals.map((goal) => ({
      ...goal,
      isActive: goal.title === title,
    })),
  );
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

export function clearDemoProgress() {
  window.localStorage.removeItem(activeGoalKey);
  window.localStorage.removeItem(goalsKey);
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
