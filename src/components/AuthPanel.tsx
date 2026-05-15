"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, LogOut, Mail } from "lucide-react";
import { clearDemoProgress } from "@/lib/mvpStore";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AuthPanel() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [signedInEmail, setSignedInEmail] = useState("");
  const supabase = createSupabaseBrowserClient();

  useEffect(() => {
    if (!supabase) {
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      setSignedInEmail(data.user?.email ?? "");
    });
  }, [supabase]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!supabase) {
      setMessage("Demo mode is active. Add Supabase keys to enable email login.");
      return;
    }

    setIsLoading(true);
    const origin = window.location.origin;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
      },
    });

    setIsLoading(false);
    setMessage(error ? error.message : "Check your email for the Just57 login link.");
  }

  async function signOut() {
    await supabase?.auth.signOut();
    setSignedInEmail("");
    setMessage("Signed out.");
  }

  function resetDemoProgress() {
    clearDemoProgress();
    setMessage("Demo progress cleared on this device.");
  }

  return (
    <div className="rounded-[30px] border border-line bg-white/75 p-5 shadow-soft backdrop-blur">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper">
          <Mail className="size-5" strokeWidth={1.8} />
        </div>
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink/38">
            MVP access
          </p>
          <h1 className="mt-2 text-[32px] font-semibold leading-[1.05] tracking-normal text-ink">
            Keep your progress.
          </h1>
          <p className="mt-3 text-[15px] leading-6 text-ink/52">
            Sign in to save goals and promises across devices. Demo mode still works locally.
          </p>
        </div>
      </div>

      <form onSubmit={submit} className="mt-7 space-y-3">
        {signedInEmail ? (
          <div className="rounded-2xl bg-mist p-4">
            <p className="text-[12px] font-medium text-ink/38">Signed in as</p>
            <p className="mt-1 truncate text-[15px] font-semibold text-ink">{signedInEmail}</p>
          </div>
        ) : null}
        <label className="block">
          <span className="sr-only">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="h-14 w-full rounded-2xl border border-line bg-paper px-4 text-[16px] font-semibold text-ink outline-none transition placeholder:text-ink/28 focus:border-ink"
          />
        </label>
        <button
          type="submit"
          disabled={isLoading}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-semibold text-paper transition active:scale-[0.98] disabled:opacity-50"
        >
          {isLoading ? "Sending link" : "Send magic link"}
          <ArrowRight className="size-4" />
        </button>
      </form>

      {message ? <p className="mt-4 text-[13px] leading-5 text-ink/52">{message}</p> : null}

      {signedInEmail ? (
        <button
          type="button"
          onClick={signOut}
          className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-full border border-line bg-white/70 text-[15px] font-semibold text-ink transition active:scale-[0.98]"
        >
          <LogOut className="size-4" />
          Sign out
        </button>
      ) : null}

      <Link
        href="/dashboard"
        className="mt-4 flex h-14 w-full items-center justify-center rounded-full border border-line bg-white/70 text-[15px] font-semibold text-ink transition active:scale-[0.98]"
      >
        Continue in demo mode
      </Link>

      <button
        type="button"
        onClick={resetDemoProgress}
        className="mt-3 flex h-12 w-full items-center justify-center rounded-full text-[14px] font-semibold text-ink/45 transition active:scale-[0.98]"
      >
        Reset demo progress
      </button>
    </div>
  );
}
