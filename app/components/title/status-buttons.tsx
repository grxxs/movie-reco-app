"use client";

import { useActionState } from "react";
import { WatchStatus } from "@/generated/prisma/enums";
import { MediaTypeEnum } from "@/app/lib/definitions";
import { addTitleToList } from "@/app/lib/actions/add-to-list";
import { selectStatus } from "@/app/lib/actions/select-status";
import { statusOptions, statusGroup, statusButton } from "./status-styles";

export default function StatusButtons({
  id,
  type,
  listItemId,
  status,
  released,
}: {
  id: number;
  type: MediaTypeEnum;
  listItemId: string | null;
  status: WatchStatus | null;
  released: boolean;
}) {
  const [state, action, pending] = useActionState(
    listItemId ? selectStatus : addTitleToList,
    { message: null },
  );

  return (
    <form action={action} className="flex flex-col gap-2 w-full sm:w-auto">
      <div className={statusGroup}>
        {statusOptions.map((option) => {
          const locked = !released && option.value !== "PLANNED";
          return (
            <button
              key={option.value}
              type="submit"
              name="status"
              value={option.value}
              disabled={pending || locked}
              aria-pressed={option.value === status}
              className={`${statusButton} ${locked ? "opacity-40 cursor-not-allowed" : "cursor-pointer disabled:cursor-wait"} ${option.value === status ? "bg-accent-fill text-white" : locked ? "" : "hover:text-accent"}`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {listItemId ? (
        <input type="hidden" name="id" value={listItemId} />
      ) : (
        <>
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="type" value={type} />
        </>
      )}
      <p role="alert" className="text-sm text-muted empty:hidden">
        {state.message}
      </p>
    </form>
  );
}
