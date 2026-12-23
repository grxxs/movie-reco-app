"use client";

import { useActionState } from "react";
import { GoCheck } from "react-icons/go";
import { WatchStatus } from "@/generated/prisma/enums";
import { selectStatus } from "@/app/lib/actions/select-status";
import { deleteTitle } from "@/app/lib/actions/delete-title";
import { statusOptions } from "../title/status-styles";

export default function ListItemActions({
  id,
  status,
  released,
}: {
  id: string;
  status: WatchStatus;
  released: boolean;
}) {
  const [state, action, pending] = useActionState(selectStatus, {
    message: null,
  });

  return (
    <div className="absolute right-0 top-full mt-1.5 w-42 flex flex-col p-1.5 bg-raised rounded shadow-lg z-20">
      <p className="px-2.5 py-1 text-xs text-muted">Status</p>
      <form action={action} className="flex flex-col">
        {statusOptions.map((option) => {
          const locked = !released && option.value !== "PLANNED";
          const active = option.value === status;
          return (
            <button
              key={option.value}
              type="submit"
              name="status"
              value={option.value}
              disabled={pending || locked || active}
              aria-pressed={active}
              className={`flex flex-row items-center justify-between h-9 px-2.5 rounded text-sm font-semibold text-left transition-colors duration-200 ${locked ? "opacity-40 cursor-not-allowed" : active ? "text-accent cursor-default" : "hover:bg-secondary-hover cursor-pointer disabled:cursor-wait"}`}
            >
              {option.label}
              {active && <GoCheck />}
            </button>
          );
        })}
        <input type="hidden" name="id" value={id} />
      </form>
      <p role="alert" className="px-2.5 py-1 text-xs text-muted empty:hidden">
        {state.message}
      </p>
      <div className="h-px mx-1 my-1.5 bg-line/30" />
      <form action={deleteTitle}>
        <input type="hidden" name="id" value={id} />
        <button
          type="submit"
          className="w-full h-9 px-2.5 rounded text-sm text-left text-danger hover:bg-secondary-hover transition-colors duration-200 cursor-pointer"
        >
          Usuń z listy
        </button>
      </form>
    </div>
  );
}
