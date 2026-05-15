"use client";

import Link from "next/link";
import { Shield } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function DemoModeBanner() {
  if (isSupabaseConfigured) {
    return null;
  }

  return (
    <div className="rounded-[24px] border border-line bg-white/75 p-4 shadow-soft backdrop-blur">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper">
          <Shield className="size-4" strokeWidth={1.8} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-ink">Demo mode</p>
          <p className="mt-1 text-[13px] leading-5 text-ink/48">
            Progress is saved only in this browser. Sign in after Supabase is connected to keep it
            across devices.
          </p>
          <Link href="/auth" className="mt-3 inline-block text-[13px] font-semibold text-ink">
            Account settings
          </Link>
        </div>
      </div>
    </div>
  );
}
