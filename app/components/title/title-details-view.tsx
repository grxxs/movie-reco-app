import Image from "next/image";
import { TitleDetails, ListItem } from "../../lib/definitions";
import {
  getType,
  getYear,
  formatRuntime,
  isTvFinished,
  plural,
  isReleased,
} from "../../lib/format/format-helper";
import { deleteTitle } from "@/app/lib/actions/delete-title";
import Rating from "./rating";
import StatusButtons from "./status-buttons";
import GuestActions from "./guest-actions";
import WatchProviders from "./watch-providers";
import TitleFacts from "./title-facts";
import LockedRating from "./locked-rating";

const wrap = "w-full max-w-6xl mx-auto px-5 sm:px-8";

function getYears(details: TitleDetails) {
  const year = getYear(details.releaseDate);
  const lastYear = getYear(details.lastAirDate ?? "");
  return isTvFinished(details.tvStatus) && lastYear && lastYear !== year
    ? `${year}–${lastYear}`
    : year;
}

function getMeta(details: TitleDetails) {
  const length = details.runtime
    ? formatRuntime(details.runtime)
    : details.seasons
      ? plural(details.seasons, "sezon", "sezony", "sezonów")
      : "";

  return [getYears(details), length].filter(Boolean).join(" · ");
}

export function TitleDetailsView({
  details,
  isLoggedIn,
  listItem,
}: {
  details: TitleDetails;
  isLoggedIn: boolean;
  listItem: ListItem;
}) {
  const loginHref = `/login?next=/title/${details.mediaType}/${details.id}`;
  const hasBackdrop = details.backdropPath !== null;
  const released = isReleased(details.releaseDate);

  return (
    <div className="pb-12">
      <section className="relative bg-dark overflow-hidden">
        {hasBackdrop && (
          <div className="relative h-56 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[72%]">
            <Image
              src={`https://image.tmdb.org/t/p/w1280${details.backdropPath}`}
              alt=""
              fill
              priority
              sizes="(min-width: 64rem) 72vw, 100vw"
              className="title-backdrop object-cover object-[center_25%]"
            />
          </div>
        )}
        <div
          className={`${wrap} relative flex flex-col lg:flex-row lg:items-end gap-5 lg:gap-8 pb-8 ${hasBackdrop ? "-mt-24 lg:mt-0 lg:pt-28" : "pt-8 lg:pt-12"}`}
        >
          <Image
            src={
              details.posterPath
                ? `https://image.tmdb.org/t/p/w342${details.posterPath}`
                : "/poster-placeholder.jpg"
            }
            alt={details.title || "Plakat"}
            width={200}
            height={300}
            priority
            className="shrink-0 w-32 sm:w-40 lg:w-50 h-auto aspect-2/3 object-cover rounded shadow-xl/40"
          />
          <div className="flex flex-col items-start gap-2.5 min-w-0 w-full">
            <div className="flex flex-col gap-1">
              <p className="text-lg font-semibold text-accent">
                {getType(details.mediaType)}
              </p>
              <h1 className="-ml-[0.05em] text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
                {details.title}
              </h1>
            </div>
            <p className="text-muted empty:hidden">
              {getMeta(details)}
              {details.ageRating && (
                <span className="ml-2 px-1.5 rounded border border-line/60 text-xs font-bold text-main align-[1px]">
                  {details.ageRating}+
                </span>
              )}
            </p>
            {details.genres.length > 0 && (
              <div className="flex flex-row flex-wrap gap-1.5">
                {details.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-2 py-0.5 rounded border border-line/60 text-sm"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}
            <div className="flex flex-col items-start gap-2.5 mt-3 w-full">
              {isLoggedIn ? (
                <>
                  {released ? (
                    <Rating
                      key={`${listItem?.id}-${listItem?.rating}`}
                      id={details.id}
                      type={details.mediaType}
                      rating={listItem?.rating ?? 0}
                    />
                  ) : (
                    <LockedRating />
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-start gap-x-5 gap-y-1 w-full">
                    <StatusButtons
                      key={listItem?.id ?? "new"}
                      id={details.id}
                      type={details.mediaType}
                      listItemId={listItem?.id ?? null}
                      status={listItem?.status ?? null}
                      released={released}
                    />
                    {listItem && (
                      <form action={deleteTitle}>
                        <input type="hidden" name="id" value={listItem.id} />
                        <button
                          type="submit"
                          className="inline-flex items-center h-9 text-sm text-danger hover:underline cursor-pointer"
                        >
                          Usuń z listy
                        </button>
                      </form>
                    )}
                  </div>
                  {!listItem && released && (
                    <p className="text-sm text-muted">
                      Oceń albo wybierz status, tytuł trafi na Twoją listę.
                    </p>
                  )}
                </>
              ) : (
                <GuestActions loginHref={loginHref} released={released} />
              )}
            </div>
          </div>
        </div>
      </section>

      <div
        className={`${wrap} grid lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-10 lg:gap-12 pt-9`}
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3.5">
            {details.tagline && <p className="text-muted">{details.tagline}</p>}
            <h2 className="text-xl font-bold">Opis</h2>
            {details.overview ? (
              <p className="max-w-prose text-pretty">{details.overview}</p>
            ) : (
              <p className="text-muted">Brak opisu do wyświetlenia</p>
            )}
          </div>
          <WatchProviders providers={details.providers} />
        </div>
        <TitleFacts details={details} />
      </div>

      {details.cast.length > 0 && (
        <div className={wrap}>
          <section className="mt-7 pt-7 border-t border-line/30">
            <h2 className="mb-3 text-xl font-bold">Obsada</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-3">
              {details.cast.map((person) => (
                <li key={`${person.name}-${person.character}`}>
                  <p className="font-semibold">{person.name}</p>
                  <p className="text-sm text-muted">{person.character}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
