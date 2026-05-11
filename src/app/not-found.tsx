import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function NotFound() {
  return (
    <AppShell>
      <section className="flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-semibold tracking-normal text-ink">Begin again.</h1>
        <p className="mt-4 max-w-[260px] text-[16px] leading-7 text-ink/55">
          This page has drifted away, but 57 seconds is still here.
        </p>
        <div className="mt-8 w-full">
          <PrimaryButton href="/">Home</PrimaryButton>
        </div>
      </section>
    </AppShell>
  );
}
