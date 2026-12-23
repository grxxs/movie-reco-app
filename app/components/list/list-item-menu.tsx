"use client";

import { useEffect, useRef, useState } from "react";
import { GoKebabHorizontal } from "react-icons/go";
import { WatchStatus } from "@/generated/prisma/enums";
import ListItemActions from "./list-item-actions";

export default function ListItemMenu({
  id,
  status,
  released,
}: {
  id: string;
  status: WatchStatus;
  released: boolean;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="absolute top-1.5 right-1.5">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Zarządzaj tytułem"
        aria-expanded={open}
        className="flex items-center justify-center size-8 rounded bg-dark/85 hover:bg-secondary transition-colors duration-200 cursor-pointer"
      >
        <GoKebabHorizontal className="text-lg" />
      </button>
      {open && <ListItemActions id={id} status={status} released={released} />}
    </div>
  );
}
