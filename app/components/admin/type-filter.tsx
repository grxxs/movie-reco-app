import Link from "next/link";
import { MediaTypeEnum } from "@/app/lib/definitions";

export function TypeFilter({ type }: { type?: MediaTypeEnum }) {
  return (
    <div className="flex flex-row justify-center divide-x divide-secondary divide-solid">
      <Link
        href="/admin"
        className={`px-2 text-sm font-semibold ${type === undefined ? "text-accent" : "text-main hover:text-accent transition-colors ease-in-out duration-300"}`}
      >
        Wszystkie
      </Link>
      <Link
        href="/admin?type=movie"
        className={`px-2 text-sm font-semibold ${type === "movie" ? "text-accent" : "text-main hover:text-accent transition-colors ease-in-out duration-300"}`}
      >
        Filmy
      </Link>
      <Link
        href="/admin?type=tv"
        className={`px-2 text-sm font-semibold ${type === "tv" ? "text-accent" : "text-main hover:text-accent transition-colors ease-in-out duration-300"}`}
      >
        Seriale
      </Link>
    </div>
  );
}
