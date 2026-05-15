"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Flame, Pause, Play, RotateCcw } from "lucide-react";
import { PrimaryButton } from "@/components/PrimaryButton";
import { goals } from "@/lib/data";
import { completeGoal, MvpGoal, saveGoal } from "@/lib/mvpStore";

const duration = 57;

type TimerExperienceProps = {
  customGoal?: string;
  goalSlug?: string;
};

export function TimerExperience({ customGoal, goalSlug }: TimerExperienceProps) {
  const [remaining, setRemaining] = useState(duration);
  const [isRunning, setIsRunning] = useState(true);
  const [completionGoal, setCompletionGoal] = useState<MvpGoal | null>(null);
  const completionSaved = useRef(false);

  const selectedGoal = useMemo(
    () => ({
      title:
        customGoal?.trim() || goals.find((goal) => goal.slug === goalSlug)?.title || goals[0].title,
    }),
    [customGoal, goalSlug],
  );
  const dashboardHref = customGoal?.trim()
    ? `/dashboard?customGoal=${encodeURIComponent(customGoal.trim())}`
    : "/dashboard";

  const progress = (duration - remaining) / duration;
  const isComplete = remaining === 0;
  const elapsed = duration - remaining;
  const phase = getTimerPhase(elapsed, isComplete);

  useEffect(() => {
    if (!isRunning || isComplete) {
      return;
    }

    const interval = window.setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, isComplete]);

  useEffect(() => {
    if (isComplete) {
      setIsRunning(false);

      if (!completionSaved.current) {
        void completeGoal(selectedGoal.title).then((goal) => setCompletionGoal(goal));
        completionSaved.current = true;
      }
    }
  }, [isComplete, selectedGoal.title]);

  useEffect(() => {
    void saveGoal(selectedGoal.title);
  }, [selectedGoal.title]);

  function resetTimer() {
    setRemaining(duration);
    setIsRunning(true);
    setCompletionGoal(null);
    completionSaved.current = false;
  }

  return (
    <section className="flex flex-1 flex-col justify-between pb-1 pt-7">
      <div className="text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-ink/42">
          {selectedGoal.title}
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-normal text-ink">
          {isComplete ? "Promise kept." : "Begin now."}
        </h1>
        <p className="mx-auto mt-4 max-w-[270px] text-[15px] leading-6 text-ink/48">
          {phase.message}
        </p>
      </div>

      <div className="relative mx-auto my-10 flex aspect-square w-full max-w-[320px] items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full border border-line bg-white/45 shadow-soft"
          animate={{ scale: isRunning ? [1, 1.018, 1] : 1 }}
          transition={{ duration: 1, repeat: isRunning ? Infinity : 0, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-5 rounded-full bg-[conic-gradient(#0B0B0C_var(--progress),#E8E8E3_0)]"
          style={{ "--progress": `${progress * 360}deg` } as React.CSSProperties}
          animate={{ filter: isRunning ? ["blur(0px)", "blur(0.25px)", "blur(0px)"] : "blur(0px)" }}
          transition={{ duration: 1, repeat: isRunning ? Infinity : 0 }}
        />
        <div className="absolute inset-8 rounded-full bg-paper" />
        <motion.div
          key={remaining}
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="relative z-10 text-center"
        >
          {isComplete ? (
            <>
              <div className="mx-auto flex size-24 items-center justify-center rounded-full bg-ink text-paper shadow-lift">
                <Check className="size-11" strokeWidth={1.7} />
              </div>
              <p className="mt-5 text-[13px] font-medium uppercase tracking-[0.14em] text-ink/38">
                +1 promise
              </p>
              {completionGoal ? (
                <p className="mt-2 text-[14px] font-semibold text-ink">
                  {completionGoal.promisesKept}/{completionGoal.milestoneTarget} kept ·{" "}
                  {completionGoal.streak} day streak
                </p>
              ) : null}
            </>
          ) : (
            <>
              <p className="text-[96px] font-semibold leading-none tracking-normal text-ink">
                {remaining}
              </p>
              <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ink/38">
                seconds
              </p>
            </>
          )}
        </motion.div>
      </div>

      <div className="-mt-5 mb-7 rounded-[28px] border border-line bg-white/70 p-4 shadow-soft backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper">
              <Flame className="size-4" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold text-ink">{phase.title}</p>
              <p className="mt-0.5 text-[12px] font-medium text-ink/42">
                {elapsed} of 57 seconds touched
              </p>
            </div>
          </div>
          <p className="text-[13px] font-semibold text-ink/46">{Math.round(progress * 100)}%</p>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-mist">
          <div
            className="h-full rounded-full bg-ink transition-all duration-700"
            style={{ width: `${Math.max(progress * 100, 2)}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {isComplete ? (
          <>
            <PrimaryButton href={dashboardHref}>Continue</PrimaryButton>
            <PrimaryButton href="/" variant="light">
              Finish
            </PrimaryButton>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIsRunning((current) => !current)}
                className="flex h-14 items-center justify-center gap-2 rounded-full border border-line bg-white/70 text-[15px] font-semibold text-ink shadow-sm transition active:scale-[0.98]"
              >
                {isRunning ? <Pause className="size-4" /> : <Play className="size-4" />}
                {isRunning ? "Pause" : "Resume"}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className="flex h-14 items-center justify-center gap-2 rounded-full border border-line bg-white/70 text-[15px] font-semibold text-ink shadow-sm transition active:scale-[0.98]"
              >
                <RotateCcw className="size-4" />
                Reset
              </button>
            </div>
            <Link
              href="/goals"
              className="block py-3 text-center text-[14px] font-medium text-ink/45 transition hover:text-ink"
            >
              Change goal
            </Link>
          </>
        )}
      </div>
    </section>
  );
}

function getTimerPhase(elapsed: number, isComplete: boolean) {
  if (isComplete) {
    return {
      title: "Proof added",
      message: "That small start now belongs to your goal.",
    };
  }

  if (elapsed >= 43) {
    return {
      title: "Almost kept",
      message: "Stay with it. The promise is nearly visible.",
    };
  }

  if (elapsed >= 20) {
    return {
      title: "Resistance is softer now",
      message: "You are already inside the beginning.",
    };
  }

  if (elapsed >= 5) {
    return {
      title: "You started",
      message: "No need to finish everything. Just keep the contact.",
    };
  }

  return {
    title: "First contact",
    message: "Open the smallest possible doorway to this goal.",
  };
}
