import type { TMDBResponseElement } from "../../lib/definitions";
import { getType, getYear } from "../../lib/format/format-helper";
import Image from "next/image";
import Link from "next/link";

export default function SearchResult({ item }: { item: TMDBResponseElement }) {
  const year = getYear(item.release_date, item.first_air_date);
  const details = [getType(item.media_type), year].filter(Boolean).join(" · ");

  return (
    <Link
      href={`/title/${item.media_type}/${item.id}`}
      className="group flex gap-4 sm:gap-5 lg:gap-6 py-4 lg:py-5"
    >
      <Image
        src={
          item.poster_path
            ? `https://image.tmdb.org/t/p/w185${item.poster_path}`
            : "/poster-placeholder.jpg"
        }
        alt={item.title || item.name || "Plakat"}
        width={120}
        height={180}
        className="shrink-0 self-start w-[92px] h-[138px] lg:w-[120px] lg:h-[180px] object-cover rounded transition duration-200 group-hover:brightness-75"
      />

      <div className="min-w-0">
        <p className="text-lg lg:text-xl font-bold transition-colors duration-200 group-hover:text-accent">
          {item.title || item.name}
        </p>
        <p className="mt-1 text-sm lg:text-base text-muted">{details}</p>
        {item.overview && (
          <p className="mt-2 text-sm sm:text-base text-muted line-clamp-3 lg:line-clamp-4">
            {item.overview}
          </p>
        )}
      </div>
    </Link>
  );
}
