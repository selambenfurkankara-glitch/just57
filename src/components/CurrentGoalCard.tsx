import { Target } from "lucide-react";

type CurrentGoal = {
  title: string;
  intention: string;
  streak: number;
  promisesKept: number;
  milestoneTarget: number;
  consistency: number;
};

export function CurrentGoalCard({ goal }: { goal: CurrentGoal }) {
  const progress = Math.round((goal.promisesKept / goal.milestoneTarget) * 100);
  const remaining = goal.milestoneTarget - goal.promisesKept;

  return (
    <div className="rounded-[32px] border border-line bg-white/75 p-5 shadow-soft backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink/38">
            Current goal
          </p>
          <h2 className="mt-3 text-[30px] font-semibold leading-[1.05] tracking-normal text-ink">
            {goal.title}
          </h2>
          <p className="mt-3 max-w-[280px] text-[14px] leading-6 text-ink/50">
            {goal.intention}
          </p>
        </div>
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper">
          <Target className="size-5" strokeWidth={1.8} />
        </div>
      </div>

      <div className="mt-7">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[48px] font-semibold leading-none tracking-normal text-ink">
              {goal.promisesKept}
              <span className="text-[22px] text-ink/28">/{goal.milestoneTarget}</span>
            </p>
            <p className="mt-2 text-[13px] font-medium text-ink/44">
              promises toward your 57 milestone
            </p>
          </div>
          <p className="mb-1 text-[14px] font-semibold text-ink">{progress}%</p>
        </div>

        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-mist">
          <div
            className="h-full rounded-full bg-ink transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-mist p-4">
            <p className="text-[12px] font-medium text-ink/38">Goal streak</p>
            <p className="mt-1 text-[22px] font-semibold text-ink">{goal.streak} days</p>
          </div>
          <div className="rounded-2xl bg-mist p-4">
            <p className="text-[12px] font-medium text-ink/38">Remaining</p>
            <p className="mt-1 text-[22px] font-semibold text-ink">{remaining}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
