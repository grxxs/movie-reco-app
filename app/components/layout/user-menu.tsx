"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  GoChevronDown,
  GoGear,
  GoListUnordered,
  GoShieldCheck,
  GoSignOut,
} from "react-icons/go";
import { logout } from "@/app/lib/actions/logout";

const item =
  "flex flex-row items-center gap-3 h-9 px-2.5 rounded text-sm font-semibold transition-colors duration-200";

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

  const links = [
    { href: "/list", label: "Moja lista", icon: GoListUnordered },
    { href: "/account", label: "Ustawienia konta", icon: GoGear },
    ...(isAdmin
      ? [{ href: "/admin", label: "Panel admina", icon: GoShieldCheck }]
      : []),
  ];

  function isCurrent(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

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
        aria-label={`Menu użytkownika ${username}`}
        aria-expanded={open}
        className="flex flex-row items-center gap-2 py-1.5 px-2.5 rounded font-bold cursor-pointer transition-colors duration-200 hover:bg-secondary/60"
      >
        <span className="flex items-center justify-center size-8 rounded-full bg-accent-fill text-white text-sm uppercase">
          {username.charAt(0)}
        </span>
        <span className="hidden sm:inline max-w-40 truncate">{username}</span>
        <GoChevronDown
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-0.5 w-60 flex flex-col p-1.5 bg-raised rounded shadow-lg z-50">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={`${item} ${isCurrent(link.href) ? "bg-secondary text-accent" : "hover:bg-secondary-hover"}`}
              >
                <Icon className="text-base" />
                {link.label}
              </Link>
            );
          })}
          <div className="h-px mx-1 my-1.5 bg-line/30" />
          <form action={logout}>
            <button
              type="submit"
              className={`${item} w-full cursor-pointer hover:bg-secondary-hover`}
            >
              <GoSignOut className="text-base" />
              Wyloguj
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
