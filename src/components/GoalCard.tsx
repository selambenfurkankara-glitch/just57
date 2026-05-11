import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Goal } from "@/lib/data";

export function GoalCard({ goal }: { goal: Goal }) {
  const Icon = goal.icon;

  return (
    <Link
      href={`/timer?goal=${goal.slug}`}
      className="group flex min-h-32 items-center gap-5 rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white active:scale-[0.99]"
    >
      <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper shadow-sm transition duration-300 group-hover:scale-105">
        <Icon className="size-6" strokeWidth={1.8} />
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="text-[19px] font-semibold tracking-normal text-ink">{goal.title}</h2>
        <p className="mt-1 text-[14px] leading-5 text-ink/55">{goal.description}</p>
      </div>
      <ChevronRight className="size-5 shrink-0 text-ink/28 transition duration-300 group-hover:translate-x-0.5 group-hover:text-ink/55" />
    </Link>
  );
}
