import Link from "next/link";
import { GoStarFill } from "react-icons/go";
import { statusOptions, statusGroup, statusButton } from "./status-styles";

export default function GuestActions({ loginHref }: { loginHref: string }) {
  return (
    <>
      <Link href={loginHref} className="group flex flex-row items-center gap-3">
        <span className="flex flex-row">
          {[1, 2, 3, 4, 5].map((n) => (
            <GoStarFill key={n} className="text-3xl mx-0.5 text-star-empty" />
          ))}
        </span>
        <span className="text-sm font-semibold transition-colors duration-200 group-hover:text-accent">
          Zaloguj się, aby ocenić
        </span>
      </Link>
      <div className={`${statusGroup} w-full sm:w-auto`}>
        {statusOptions.map((option) => (
          <Link
            key={option.value}
            href={loginHref}
            className={`${statusButton} hover:text-accent`}
          >
            {option.label}
          </Link>
        ))}
      </div>
    </>
  );
}
