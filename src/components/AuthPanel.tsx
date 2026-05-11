"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AuthPanel() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createSupabaseBrowserClient();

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

      <Link
        href="/dashboard"
        className="mt-4 flex h-14 w-full items-center justify-center rounded-full border border-line bg-white/70 text-[15px] font-semibold text-ink transition active:scale-[0.98]"
      >
        Continue in demo mode
      </Link>
    </div>
  );
}
