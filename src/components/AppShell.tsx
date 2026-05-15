import Link from "next/link";

type AppShellProps = {
  children: React.ReactNode;
  eyebrow?: string;
};

export function AppShell({ children, eyebrow }: AppShellProps) {
  return (
    <main className="safe-px safe-pb mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-5 pb-5 pt-4 sm:pt-8">
      <header className="flex h-12 items-center justify-between">
        <Link href="/" className="text-[15px] font-semibold tracking-normal text-ink">
          Just57
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="rounded-full border border-line bg-white/55 px-3 py-1 text-[12px] font-medium text-ink/55 shadow-sm"
          >
            Dashboard
          </Link>
          <Link
            href="/auth"
            className="rounded-full border border-line bg-white/55 px-3 py-1 text-[12px] font-medium text-ink/55 shadow-sm"
          >
            Account
          </Link>
          {eyebrow ? (
            <p className="rounded-full border border-line bg-white/55 px-3 py-1 text-[12px] font-medium text-ink/55 shadow-sm">
              {eyebrow}
            </p>
          ) : null}
        </div>
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
      <footer className="flex items-center justify-center gap-4 py-5 text-[12px] font-medium text-ink/36">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/auth">Account</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </footer>
    </main>
  );
}
