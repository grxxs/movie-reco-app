import { UserListElementType } from "@/app/lib/definitions";
import Link from "next/link";
import Image from "next/image";
import { getTypeTMDB } from "@/app/lib/format/fromat-helper";

export function UserListElement({ title }: { title: UserListElementType }) {
  const typeTMDB = getTypeTMDB(title.production.mediaType);
  return (
    <Link
      href={`/title/${typeTMDB}/${title.production.tmdbId}`}
      className="group w-[124px] flex flex-col items-center gap-1 pb-3"
    >
      <Image
        src={
          title.production.posterPath
            ? `https://image.tmdb.org/t/p/w185${title.production.posterPath}`
            : "/poster-placeholder.jpg"
        }
        alt={title.production.title || "Plakat"}
        width={124}
        height={185}
        className="shrink-0 self-start w-[124px] h-[185px] object-cover rounded transition duration-200 group-hover:brightness-90 group-hover:shadow-[0_6px_6px_-4px_rgba(0,0,0,0.35)]"
      />
      <div>
        <p className="text-wrap text-xs line-clamp-2 min-h-8 text-center transition-colors duration-200 group-hover:text-blue-600">
          {title.production.title}
        </p>
      </div>
    </Link>
  );
}
