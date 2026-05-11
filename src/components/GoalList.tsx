type PersonalGoal = {
  title: string;
  category: string;
  promisesKept: number;
  streak: number;
  milestoneTarget: number;
  isActive: boolean;
};

export function GoalList({ goals }: { goals: PersonalGoal[] }) {
  return (
    <div className="rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur">
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-semibold tracking-normal text-ink">Your goals</h2>
        <p className="text-[13px] font-medium text-ink/42">{goals.length} goals</p>
      </div>

      <div className="mt-4 space-y-3">
        {goals.map((goal) => {
          const progress = Math.round((goal.promisesKept / goal.milestoneTarget) * 100);

          return (
            <div
              key={goal.title}
              className={[
                "rounded-2xl border p-4 transition",
                goal.isActive ? "border-ink bg-paper" : "border-line bg-white/60",
              ].join(" ")}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold text-ink">{goal.title}</p>
                  <p className="mt-1 text-[12px] font-medium text-ink/42">
                    {goal.category} · {goal.streak} day streak
                  </p>
                </div>
                {goal.isActive ? (
                  <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-paper">
                    Current
                  </span>
                ) : null}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-mist">
                  <div className="h-full rounded-full bg-ink" style={{ width: `${progress}%` }} />
                </div>
                <p className="w-14 text-right text-[12px] font-semibold text-ink/46">
                  {goal.promisesKept}/{goal.milestoneTarget}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
