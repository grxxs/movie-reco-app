"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaCircleUser } from "react-icons/fa6";
import { logout } from "@/app/lib/actions/logout";

const userPaths = ["/list", "/account", "/admin"];

export default function UserMenu({
  username,
  isAdmin,
}: {
  username: string;
  isAdmin: boolean;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isActive = userPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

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
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex flex-row items-center gap-2 font-bold cursor-pointer hover:opacity-75 transition-opacity duration-100 ${isActive ? "underline underline-offset-4" : ""}`}
      >
        <FaCircleUser className="text-2xl" />
        {username}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-40 flex flex-col py-1 bg-raised rounded shadow-lg z-50">
          <Link
            href="/list"
            onClick={() => setOpen(false)}
            className="px-4 py-2 text-sm hover:bg-secondary-hover"
          >
            Lista
          </Link>
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="px-4 py-2 text-sm hover:bg-secondary-hover"
          >
            Konto
          </Link>
          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="px-4 py-2 text-sm hover:bg-secondary-hover"
            >
              Panel admina
            </Link>
          )}
          <hr className="my-1 border-secondary" />
          <form action={logout}>
            <button
              type="submit"
              className="w-full text-left px-4 py-2 text-sm cursor-pointer hover:bg-secondary-hover"
            >
              Wyloguj
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
