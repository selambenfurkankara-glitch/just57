import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/MotionPage";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function LandingPage() {
  return (
    <AppShell>
      <MotionPage>
        <section className="flex flex-1 flex-col justify-between pt-12">
          <div>
            <div className="mb-10 flex justify-center">
              <div className="relative flex size-24 items-center justify-center rounded-full border border-line bg-white/70 shadow-soft">
                <div className="absolute inset-3 animate-breathe rounded-full bg-mist" />
                <span className="relative text-2xl font-semibold tracking-normal text-ink">57</span>
              </div>
            </div>
            <h1 className="text-balance text-center text-[46px] font-semibold leading-[0.98] tracking-normal text-ink">
              Keep one promise to yourself every day.
            </h1>
            <p className="mx-auto mt-6 max-w-[290px] text-center text-[18px] leading-7 text-ink/55">
              Start with 57 seconds.
            </p>
          </div>

          <div className="space-y-9">
            <div className="rounded-[30px] border border-line bg-white/60 p-6 shadow-soft backdrop-blur">
              <p className="text-[22px] font-semibold leading-8 tracking-normal text-ink">
                You do not need more motivation. You need a smaller beginning.
              </p>
            </div>
            <PrimaryButton href="/dashboard">Begin</PrimaryButton>
          </div>
        </section>
      </MotionPage>
    </AppShell>
  );
}
