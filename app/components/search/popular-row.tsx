import { fetchTrending } from "@/app/lib/tmdb";
import { formatTypeAndYear } from "@/app/lib/format/format-helper";
import PosterTile from "../ui/poster-tile";

export default async function PopularRow() {
  const [movies, series] = await Promise.all([
    fetchTrending("movie"),
    fetchTrending("tv"),
  ]);
  const list = [...movies.slice(0, 5), ...series.slice(0, 5)];

  if (list.length === 0) {
    return null;
  }

  return (
    <section className="mt-12 pt-9 border-t border-line/30">
      <h2 className="mb-3.5 text-2xl font-bold">Popularne w tym tygodniu</h2>
      <div className="-mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 pb-3 flex flex-row gap-4 overflow-x-auto [scrollbar-width:thin]">
        {list.map((el) => (
          <PosterTile
            key={`${el.mediaType}-${el.tmdbId}`}
            href={`/title/${el.mediaType}/${el.tmdbId}`}
            title={el.title}
            posterPath={el.posterPath}
            subtitle={formatTypeAndYear(el.mediaType, el.releaseDate)}
          />
        ))}
      </div>
    </section>
  );
}
