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
      className="group w-[124px] flex flex-col items-center gap-1 pb-3"
    >
      <div className="relative">
        <Image
          src={
            title.posterPath
              ? `https://image.tmdb.org/t/p/w185${title.posterPath}`
              : "/poster-placeholder.jpg"
          }
          alt={title.title || "Plakat"}
          width={124}
          height={185}
          className="shrink-0 self-start w-[124px] h-[185px] object-cover rounded transition duration-200 group-hover:brightness-90 group-hover:shadow-[0_6px_6px_-4px_rgba(0,0,0,0.35)]"
        />
        <RankBadge rank={rank} />
      </div>
      <p className="text-wrap text-xs line-clamp-2 min-h-8 text-center transition-colors duration-200 group-hover:text-blue-600">
        {title.title}
      </p>
      <p className="text-xs text-gray-500">
        {getType(typeTMDB)}
        {title.releaseDate && ` · ${title.releaseDate.getFullYear()}`}
      </p>
    </Link>
  );
}
