type Activity = {
  date: string;
  category: string;
  status: string;
  time: string;
};

export function ActivityList({ activity }: { activity: Activity[] }) {
  return (
    <div className="rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur">
      <h2 className="text-[15px] font-semibold tracking-normal text-ink">Recent promises</h2>

      <div className="mt-4 divide-y divide-line">
        {activity.map((item) => {
          const isKept = item.status === "Promise kept";

          return (
            <div key={`${item.date}-${item.category}`} className="flex items-center gap-4 py-4">
              <div
                className={[
                  "size-2.5 shrink-0 rounded-full",
                  isKept ? "bg-ink" : "bg-ink/18",
                ].join(" ")}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-ink">{item.date}</p>
                <p className="mt-0.5 text-[13px] text-ink/46">
                  {item.category} · {item.status}
                </p>
              </div>
              {item.time ? (
                <p className="text-[13px] font-medium text-ink/38">{item.time}</p>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
