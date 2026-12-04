import Link from "next/link";
import { MediaTypeEnum } from "@/app/lib/definitions";

// Etap 1: filtr tylko wyświetlany. Obsługę ?type= w stronie dodaje etap 3.
export function TypeFilter({ type }: { type?: MediaTypeEnum }) {
  return (
    <div className="flex flex-row justify-center divide-x divide-gray-300 divide-solid">
      <Link
        href="/admin"
        className={`px-2 text-sm font-semibold ${type === undefined ? "text-blue-600" : "text-black hover:text-blue-500 transition-colors ease-in-out duration-300"}`}
      >
        Wszystkie
      </Link>
      <Link
        href="/admin?type=movie"
        className={`px-2 text-sm font-semibold ${type === "movie" ? "text-blue-600" : "text-black hover:text-blue-500 transition-colors ease-in-out duration-300"}`}
      >
        Filmy
      </Link>
      <Link
        href="/admin?type=tv"
        className={`px-2 text-sm font-semibold ${type === "tv" ? "text-blue-600" : "text-black hover:text-blue-500 transition-colors ease-in-out duration-300"}`}
      >
        Seriale
      </Link>
    </div>
  );
}
