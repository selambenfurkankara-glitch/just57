import { Award } from "lucide-react";

type Seal = {
  title: string;
  description: string;
};

export function SealList({ seals }: { seals: Seal[] }) {
  return (
    <div className="rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur">
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-semibold tracking-normal text-ink">Earned seals</h2>
        <p className="text-[13px] font-medium text-ink/42">{seals.length} earned</p>
      </div>

      <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
        {seals.map((seal) => (
          <div
            key={seal.title}
            className="min-w-[138px] rounded-2xl border border-line bg-paper p-4"
          >
            <div className="flex size-10 items-center justify-center rounded-full bg-ink text-paper">
              <Award className="size-4" strokeWidth={1.8} />
            </div>
            <p className="mt-4 text-[14px] font-semibold text-ink">{seal.title}</p>
            <p className="mt-1 text-[12px] leading-5 text-ink/42">{seal.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
