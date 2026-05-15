"use client";

import { FormEvent, useState } from "react";
import { Check, Pencil, Trash2 } from "lucide-react";
import { deleteGoal, MvpGoal, renameGoal, setCurrentGoal } from "@/lib/mvpStore";

type GoalManagerProps = {
  goals: MvpGoal[];
  onChange: () => void;
};

export function GoalManager({ goals, onChange }: GoalManagerProps) {
  const [editingTitle, setEditingTitle] = useState("");
  const [draftTitle, setDraftTitle] = useState("");

  async function switchGoal(title: string) {
    await setCurrentGoal(title);
    onChange();
  }

  async function removeGoal(title: string) {
    await deleteGoal(title);
    onChange();
  }

  async function submitEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await renameGoal(editingTitle, draftTitle);
    setEditingTitle("");
    setDraftTitle("");
    onChange();
  }

  return (
    <div className="rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur">
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-semibold tracking-normal text-ink">Your goals</h2>
        <p className="text-[13px] font-medium text-ink/42">{goals.length} goals</p>
      </div>

      <div className="mt-4 space-y-3">
        {goals.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-paper p-5">
            <p className="text-[15px] font-semibold text-ink">No personal goal yet.</p>
            <p className="mt-2 text-[13px] leading-5 text-ink/48">
              Write one below. Your first 57 seconds will create the first progress mark.
            </p>
          </div>
        ) : null}
        {goals.map((goal) => {
          const progress = Math.round((goal.promisesKept / goal.milestoneTarget) * 100);
          const isEditing = editingTitle === goal.title;

          return (
            <div
              key={goal.title}
              className={[
                "rounded-2xl border p-4 transition",
                goal.isActive ? "border-ink bg-paper" : "border-line bg-white/60",
              ].join(" ")}
            >
              {isEditing ? (
                <form onSubmit={submitEdit} className="flex gap-2">
                  <input
                    value={draftTitle}
                    onChange={(event) => setDraftTitle(event.target.value)}
                    className="h-11 min-w-0 flex-1 rounded-full border border-line bg-white px-4 text-[14px] font-semibold text-ink outline-none focus:border-ink"
                  />
                  <button
                    type="submit"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-paper"
                  >
                    <Check className="size-4" />
                  </button>
                </form>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => switchGoal(goal.title)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="truncate text-[15px] font-semibold text-ink">{goal.title}</p>
                      <p className="mt-1 text-[12px] font-medium text-ink/42">
                        {goal.category} · {goal.streak} day streak
                      </p>
                    </button>
                    {goal.isActive ? (
                      <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-paper">
                        Current
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-mist">
                      <div
                        className="h-full rounded-full bg-ink"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="w-14 text-right text-[12px] font-semibold text-ink/46">
                      {goal.promisesKept}/{goal.milestoneTarget}
                    </p>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTitle(goal.title);
                        setDraftTitle(goal.title);
                      }}
                      className="flex h-10 items-center justify-center gap-2 rounded-full border border-line bg-white text-[13px] font-semibold text-ink"
                    >
                      <Pencil className="size-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeGoal(goal.title)}
                      className="flex h-10 items-center justify-center gap-2 rounded-full border border-line bg-white text-[13px] font-semibold text-ink/58"
                    >
                      <Trash2 className="size-3.5" />
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
