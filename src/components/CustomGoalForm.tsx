"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, PenLine } from "lucide-react";
import { saveGoal } from "@/lib/mvpStore";

export function CustomGoalForm() {
  const router = useRouter();
  const [goal, setGoal] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const trimmedGoal = goal.trim();
  const canSubmit = trimmedGoal.length >= 2;
  const preview = useMemo(() => trimmedGoal || "Write my book", [trimmedGoal]);

  async function submitGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    const params = new URLSearchParams({
      customGoal: trimmedGoal,
    });

    setIsSaving(true);
    await saveGoal(trimmedGoal);
    router.push(`/timer?${params.toString()}`);
  }

  return (
    <form
      id="add-goal"
      onSubmit={submitGoal}
      className="rounded-[30px] border border-ink bg-ink p-5 text-paper shadow-lift"
    >
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
          <PenLine className="size-5" strokeWidth={1.8} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper/38">
            Your own goal
          </p>
          <h2 className="mt-2 text-[22px] font-semibold leading-7 tracking-normal">
            What do you want to stay close to?
          </h2>
        </div>
      </div>

      <label className="mt-5 block">
        <span className="sr-only">Write your goal</span>
        <input
          value={goal}
          onChange={(event) => setGoal(event.target.value)}
          placeholder="Write my book"
          className="h-14 w-full rounded-2xl border border-white/10 bg-white/8 px-4 text-[16px] font-semibold text-paper outline-none transition placeholder:text-paper/28 focus:border-white/30"
        />
      </label>

      <div className="mt-4 rounded-2xl bg-white/8 p-4">
        <p className="text-[12px] font-medium text-paper/36">Today&apos;s promise</p>
        <p className="mt-1 text-[14px] leading-5 text-paper/70">
          Touch <span className="font-semibold text-paper">{preview}</span> for 57 seconds.
        </p>
      </div>

      <button
        type="submit"
        disabled={!canSubmit || isSaving}
        className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-paper px-5 text-[15px] font-semibold text-ink transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35"
      >
        {isSaving ? "Saving goal" : "Start this goal"}
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}
