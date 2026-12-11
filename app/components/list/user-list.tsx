import Link from "next/link";
import { HOME_ROW_SIZE, UserListType } from "@/app/lib/definitions";
import { formatTypeAndYear, getTypeTMDB } from "@/app/lib/format/format-helper";
import PosterTile from "../ui/poster-tile";

export function UserList({
  list,
  title,
  href,
  showRating = false,
}: {
  list: UserListType;
  title: string;
  href: string;
  showRating?: boolean;
}) {
  return (
    <section>
      <div className="flex flex-row items-center justify-between gap-4 mb-3.5">
        <h2 className="text-2xl font-bold">
          {title}
          <span className="ml-2 font-normal text-muted">· {list.length}</span>
        </h2>
        <Link
          href={`/list/${href}`}
          className="text-sm font-semibold text-muted whitespace-nowrap transition-colors duration-200 hover:text-accent"
        >
          Zobacz wszystkie →
        </Link>
      </div>
      <div className="-mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 pb-3 flex flex-row gap-4 overflow-x-auto [scrollbar-width:thin]">
        {list.slice(0, HOME_ROW_SIZE).map(({ id, rating, production }) => {
          const type = getTypeTMDB(production.mediaType);
          return (
            <PosterTile
              key={id}
              href={`/title/${type}/${production.tmdbId}`}
              title={production.title}
              posterPath={production.posterPath}
              subtitle={
                showRating
                  ? undefined
                  : formatTypeAndYear(
                      type,
                      production.releaseDate?.toISOString(),
                    )
              }
              rating={showRating ? (rating ?? 0) : undefined}
            />
          );
        })}
      </div>
    </section>
  );
}
