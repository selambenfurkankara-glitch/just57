import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/MotionPage";

export default function TermsPage() {
  return (
    <AppShell eyebrow="Terms">
      <MotionPage>
        <section className="py-10">
          <h1 className="text-[40px] font-semibold leading-[1.02] tracking-normal text-ink">
            Terms
          </h1>
          <div className="mt-8 space-y-5 text-[15px] leading-7 text-ink/58">
            <p>
              Just57 is a personal progress tool. It helps you start small, but it does not provide
              medical, financial, or professional advice.
            </p>
            <p>
              You are responsible for the goals you create and the actions you take. The app is
              provided as an MVP for testing and may change as the product develops.
            </p>
            <p>
              You can stop using the app at any time. Account deletion and export controls should
              be added before a public production launch.
            </p>
          </div>
        </section>
      </MotionPage>
    </AppShell>
  );
}
