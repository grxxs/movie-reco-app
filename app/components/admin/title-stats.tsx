import Link from "next/link";
import Image from "next/image";
import { AdminTitleStat } from "@/app/lib/definitions";
import {
  formatAverage,
  getType,
  getTypeTMDB,
  getYear,
} from "@/app/lib/format/format-helper";

function TitleStatsElement({
  title,
  position,
}: {
  title: AdminTitleStat;
  position: number;
}) {
  const href = `/title/${getTypeTMDB(title.mediaType)}/${title.tmdbId}`;
  return (
    <div className="flex flex-row items-center gap-2 py-2">
      <p className="w-6 shrink-0 text-center font-bold text-gray-500">
        {position}
      </p>
      <Link
        href={href}
        className="hidden sm:block shrink-0 hover:opacity-75 transition-opacity duration-200"
      >
        <Image
          src={
            title.posterPath
              ? `https://image.tmdb.org/t/p/w92${title.posterPath}`
              : "/poster-placeholder.jpg"
          }
          alt={title.title || "Plakat"}
          width={46}
          height={69}
          className="w-[46px] h-[69px] object-cover rounded"
        />
      </Link>
      <div className="flex-1 min-w-0">
        <Link
          href={href}
          className="font-semibold line-clamp-2 hover:text-blue-600 transition-colors duration-200"
        >
          {title.title}
        </Link>
        <p className="text-sm text-gray-500">
          {getType(getTypeTMDB(title.mediaType))}
          {" · "}
          {getYear(title.releaseDate?.toISOString())}
        </p>
      </div>
      <p className="w-10 sm:w-14 shrink-0 text-center">{title.listCount}</p>
      <p className="w-10 sm:w-14 shrink-0 text-center">{title.ratingCount}</p>
      <p className="w-10 sm:w-14 shrink-0 text-center">
        {formatAverage(title.averageRating)}
      </p>
    </div>
  );
}

export function TitleStats({
  title,
  description,
  titles,
}: {
  title: string;
  description: string;
  titles: AdminTitleStat[];
}) {
  return (
    <div className="flex flex-col py-6 px-4 rounded-lg shadow-lg/5">
      <p className="font-bold text-lg">{title}</p>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      {titles.length > 0 ? (
        <div className="flex flex-col divide-y divide-gray-300 divide-solid">
          <div className="flex flex-row items-center gap-2 pb-2 text-xs text-gray-500">
            <p className="flex-1">TYTUŁ</p>
            <p className="w-10 sm:w-14 shrink-0 text-center">LISTY</p>
            <p className="w-10 sm:w-14 shrink-0 text-center">OCENY</p>
            <p className="w-10 sm:w-14 shrink-0 text-center">ŚREDNIA</p>
          </div>
          {titles.map((t, index) => (
            <TitleStatsElement
              title={t}
              position={index + 1}
              key={`${t.mediaType}-${t.tmdbId}`}
            />
          ))}
        </div>
      ) : (
        <p className="text-center opacity-50 py-8">
          Brak tytułów do wyświetlenia
        </p>
      )}
    </div>
  );
}
