import { Recommendation } from "@/app/lib/definitions";
import Link from "next/link";
import Image from "next/image";
import { getType, getTypeTMDB } from "@/app/lib/format/format-helper";
import { RankBadge } from "./rank-badge";

export function RecommendationElement({
  title,
  rank,
}: {
  title: Recommendation;
  rank: number;
}) {
  const typeTMDB = getTypeTMDB(title.mediaType);
  return (
    <Link
      href={`/title/${typeTMDB}/${title.tmdbId}`}
      className="group flex flex-col w-34"
    >
      <div className="relative">
        <Image
          src={
            title.posterPath
              ? `https://image.tmdb.org/t/p/w342${title.posterPath}`
              : "/poster-placeholder.jpg"
          }
          alt={title.title || "Plakat"}
          width={136}
          height={204}
          className="w-34 h-51 object-cover rounded shadow-md/30 transition duration-200 group-hover:brightness-75"
        />
        <RankBadge rank={rank} />
      </div>
      <p className="mt-2 text-sm font-semibold line-clamp-2 wrap-anywhere transition-colors duration-200 group-hover:text-accent">
        {title.title}
      </p>
      <p className="text-sm text-muted">
        {getType(typeTMDB)}
        {title.releaseDate && ` · ${title.releaseDate.getFullYear()}`}
      </p>
    </Link>
  );
}
