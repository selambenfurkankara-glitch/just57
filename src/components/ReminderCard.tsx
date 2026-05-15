"use client";

import { useState } from "react";
import { Bell, Check, Clock, MessageCircle, Pause, Play, Send } from "lucide-react";

type Reminder = {
  channel: string;
  phone: string;
  time: string;
  status: string;
  nextReminder: string;
  lastSent: string;
  followUpEnabled: boolean;
  weeklySummaryEnabled: boolean;
  activeDays: string[];
};

export function ReminderCard({ reminder }: { reminder: Reminder }) {
  const [isActive, setIsActive] = useState(reminder.status === "Active");
  const [time, setTime] = useState(reminder.time);
  const [followUpEnabled, setFollowUpEnabled] = useState(reminder.followUpEnabled);
  const [weeklySummaryEnabled, setWeeklySummaryEnabled] = useState(
    reminder.weeklySummaryEnabled,
  );
  const [testState, setTestState] = useState<"idle" | "sent">("idle");

  function sendTestReminder() {
    setTestState("sent");
    window.setTimeout(() => setTestState("idle"), 1800);
  }

  return (
    <div className="rounded-[28px] border border-line bg-ink p-5 text-paper shadow-lift">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-paper/42">
            Automation · planned
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-normal">
            {reminder.channel} reminder
          </h2>
          <p className="mt-2 max-w-[240px] text-[13px] leading-5 text-paper/48">
            This is a working settings prototype. WhatsApp delivery turns on after Cloud API setup.
          </p>
        </div>
        <div className="flex size-12 items-center justify-center rounded-2xl bg-white/10">
          <MessageCircle className="size-5" strokeWidth={1.8} />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl bg-white/8 p-4">
        <div className="flex min-w-0 items-center gap-3">
          <Bell className="size-4 shrink-0 text-paper/58" />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold text-paper">{reminder.phone}</p>
            <p className="mt-0.5 text-[12px] font-medium text-paper/38">
              {isActive ? "Connected and active" : "Connected and paused"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsActive((current) => !current)}
          className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-paper px-4 text-[13px] font-semibold text-ink transition active:scale-[0.98]"
        >
          {isActive ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {isActive ? "Pause" : "Resume"}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <label className="rounded-2xl bg-white/8 p-4">
          <span className="flex items-center gap-2 text-[12px] font-medium text-paper/38">
            <Clock className="size-3.5" />
            Daily time
          </span>
          <input
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className="mt-2 w-full bg-transparent text-[19px] font-semibold text-paper outline-none [color-scheme:dark]"
          />
        </label>
        <div className="rounded-2xl bg-white/8 p-4">
          <p className="text-[12px] font-medium text-paper/38">Next</p>
          <p className="mt-2 text-[15px] font-semibold leading-5 text-paper">
            {isActive ? reminder.nextReminder.replace(reminder.time, time) : "Paused"}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {reminder.activeDays.map((day) => (
          <div
            key={day}
            className="flex h-9 items-center justify-center rounded-full bg-white/8 text-[11px] font-semibold text-paper/62"
          >
            {day.slice(0, 1)}
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        <AutomationToggle
          checked={followUpEnabled}
          description="If today's promise is still open by evening."
          label="Gentle follow-up"
          onChange={() => setFollowUpEnabled((current) => !current)}
        />
        <AutomationToggle
          checked={weeklySummaryEnabled}
          description="Send a quiet progress recap every Sunday."
          label="Weekly summary"
          onChange={() => setWeeklySummaryEnabled((current) => !current)}
        />
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={sendTestReminder}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-paper text-[14px] font-semibold text-ink transition active:scale-[0.98]"
        >
          {testState === "sent" ? <Check className="size-4" /> : <Send className="size-4" />}
          {testState === "sent" ? "Test sent" : "Send test"}
        </button>
        <div className="min-w-0 flex-1 text-right">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-paper/28">
            Last sent
          </p>
          <p className="mt-1 truncate text-[13px] font-semibold text-paper/58">
            {reminder.lastSent}
          </p>
        </div>
      </div>
    </div>
  );
}

function AutomationToggle({
  checked,
  description,
  label,
  onChange,
}: {
  checked: boolean;
  description: string;
  label: string;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex w-full items-center justify-between gap-4 rounded-2xl bg-white/8 p-4 text-left transition active:scale-[0.99]"
    >
      <span>
        <span className="block text-[14px] font-semibold text-paper">{label}</span>
        <span className="mt-1 block text-[12px] leading-5 text-paper/42">{description}</span>
      </span>
      <span
        className={[
          "relative h-7 w-12 shrink-0 rounded-full transition",
          checked ? "bg-paper" : "bg-white/14",
        ].join(" ")}
      >
        <span
          className={[
            "absolute top-1 size-5 rounded-full transition",
            checked ? "left-6 bg-ink" : "left-1 bg-paper/70",
          ].join(" ")}
        />
      </span>
    </button>
  );
}
