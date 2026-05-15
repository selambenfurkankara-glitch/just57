import { AppShell } from "@/components/AppShell";
import { MotionPage } from "@/components/MotionPage";

export default function PrivacyPage() {
  return (
    <AppShell eyebrow="Privacy">
      <MotionPage>
        <section className="py-10">
          <h1 className="text-[40px] font-semibold leading-[1.02] tracking-normal text-ink">
            Privacy
          </h1>
          <div className="mt-8 space-y-5 text-[15px] leading-7 text-ink/58">
            <p>
              Just57 stores the goals you create, the 57 second promises you complete, and basic
              account information needed to keep your progress.
            </p>
            <p>
              In demo mode, progress is saved only in your browser. When Supabase is connected,
              signed-in progress is stored in the project database.
            </p>
            <p>
              We do not sell personal data. WhatsApp reminders are planned and will require your
              explicit opt-in before messages are sent.
            </p>
          </div>
        </section>
      </MotionPage>
    </AppShell>
  );
}
