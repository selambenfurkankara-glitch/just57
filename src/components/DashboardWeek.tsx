import { Check } from "lucide-react";

type WeekDay = {
  day: string;
  status: string;
};

export function DashboardWeek({ days }: { days: WeekDay[] }) {
  return (
    <div className="rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur">
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-semibold tracking-normal text-ink">This week</h2>
        <p className="text-[13px] font-medium text-ink/42">5 of 7 kept</p>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const isKept = day.status === "kept" || day.status === "today";
          const isToday = day.status === "today";

          return (
            <div key={`${day.day}-${index}`} className="flex flex-col items-center gap-2">
              <div
                className={[
                  "flex aspect-square w-full items-center justify-center rounded-full border text-[12px] font-semibold transition",
                  isKept
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-mist text-ink/32",
                  isToday ? "shadow-lift" : "",
                ].join(" ")}
              >
                {isKept ? <Check className="size-3.5" strokeWidth={2} /> : null}
              </div>
              <span className="text-[11px] font-medium text-ink/40">{day.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
