import { UserListElementType } from "@/app/lib/definitions";
import Link from "next/link";
import Image from "next/image";
import {
  formatTypeAndYear,
  getTypeTMDB,
  isReleased,
} from "@/app/lib/format/format-helper";
import Rating from "../title/rating";
import LockedRating from "../title/locked-rating";
import { statusOptions } from "../title/status-styles";
import ListItemMenu from "./list-item-menu";

export function UserCategoryListElement({
  title,
}: {
  title: UserListElementType;
}) {
  const { production } = title;
  const type = getTypeTMDB(production.mediaType);
  const href = `/title/${type}/${production.tmdbId}`;
  const releaseDate = production.releaseDate?.toISOString();
  const released = isReleased(releaseDate?.slice(0, 10));
  const statusLabel = statusOptions.find(
    (option) => option.value === title.status,
  )?.label;

  return (
    <div className="flex flex-col min-w-0">
      <div className="relative mb-2">
        <Link href={href} className="group block">
          <Image
            src={
              production.posterPath
                ? `https://image.tmdb.org/t/p/w342${production.posterPath}`
                : "/poster-placeholder.jpg"
            }
            alt={production.title}
            width={171}
            height={256}
            className="w-full aspect-2/3 object-cover rounded shadow-md/30 transition duration-200 group-hover:brightness-75"
          />
        </Link>
        <span
          className={`absolute left-1.5 bottom-1.5 px-2 py-0.5 rounded bg-dark/85 text-xs font-semibold pointer-events-none ${title.status === "WATCHED" ? "text-main" : "text-accent"}`}
        >
          {statusLabel}
        </span>
        <ListItemMenu id={title.id} status={title.status} released={released} />
      </div>
      {released ? (
        <Rating
          id={production.tmdbId}
          type={type}
          rating={title.rating ?? 0}
          size="small"
        />
      ) : (
        <div className="flex flex-col items-start gap-0.5">
          <LockedRating size="small" />
          <p className="text-xs font-semibold">Oceń po premierze</p>
        </div>
      )}
      <Link
        href={href}
        className="mt-1 text-sm font-semibold line-clamp-2 wrap-anywhere transition-colors duration-200 hover:text-accent"
      >
        {production.title}
      </Link>
      <p className="text-sm text-muted">
        {formatTypeAndYear(type, releaseDate)}
      </p>
    </div>
  );
}
