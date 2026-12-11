import { WatchStatus } from "@/generated/prisma/enums";
import { listStatusString } from "@/app/lib/definitions";

export const statusOptions: { value: WatchStatus; label: string }[] = [
  { value: "PLANNED", label: listStatusString.planned },
  { value: "WATCHING", label: listStatusString.watching },
  { value: "WATCHED", label: listStatusString.watched },
];

export const statusGroup =
  "flex sm:inline-flex rounded border border-line/60 overflow-hidden";

export const statusButton =
  "flex-1 sm:flex-none inline-flex items-center justify-center h-9 px-2 sm:px-3.5 text-sm font-bold whitespace-nowrap border-l border-line/40 first:border-l-0 transition-colors duration-200 ease-in-out";
