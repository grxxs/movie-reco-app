import Link from "next/link";
import Image from "next/image";
import { AdminTitleStat } from "@/app/lib/definitions";
import {
  formatAverage,
  formatTypeAndYear,
  getTypeTMDB,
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
      <p className="w-6 shrink-0 text-center font-bold text-muted">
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
          className="font-semibold line-clamp-2 hover:text-accent transition-colors duration-200"
        >
          {title.title}
        </Link>
        <p className="text-sm text-muted">
          {formatTypeAndYear(
            getTypeTMDB(title.mediaType),
            title.releaseDate?.toISOString(),
          )}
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
    <div className="flex flex-col p-5 rounded bg-card">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm text-muted mb-3">{description}</p>
      {titles.length > 0 ? (
        <div className="flex flex-col divide-y divide-line/30 divide-solid">
          <div className="flex flex-row items-center gap-2 pb-2 text-xs text-muted">
            <p className="flex-1">Tytuł</p>
            <p className="w-10 sm:w-14 shrink-0 text-center">Listy</p>
            <p className="w-10 sm:w-14 shrink-0 text-center">Oceny</p>
            <p className="w-10 sm:w-14 shrink-0 text-center">Średnia</p>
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
        <p className="py-8 text-center text-muted">
          Brak tytułów do wyświetlenia
        </p>
      )}
    </div>
  );
}
