import { AppShell } from "@/components/AppShell";
import { AuthPanel } from "@/components/AuthPanel";
import { MotionPage } from "@/components/MotionPage";

export default function AuthPage() {
  return (
    <AppShell eyebrow="Sign in">
      <MotionPage>
        <section className="flex flex-1 flex-col justify-center py-10">
          <AuthPanel />
        </section>
      </MotionPage>
    </AppShell>
  );
}
