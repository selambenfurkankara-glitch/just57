import { CheckCircle2 } from "lucide-react";

const steps = [
  "Write one goal",
  "Start for 57 seconds",
  "Watch the proof build",
];

export function OnboardingSteps() {
  return (
    <div className="rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur">
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink/38">
        How Just57 works
      </p>
      <div className="mt-4 grid gap-3">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mist text-ink">
              <CheckCircle2 className="size-4" strokeWidth={1.8} />
            </div>
            <p className="text-[14px] font-semibold text-ink">
              {index + 1}. {step}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
