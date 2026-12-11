import { fetchSearchResults } from "../../lib/tmdb";
import { MediaTypeEnum, TMDBResponseElement } from "../../lib/definitions";
import SearchResult from "./search-results-element";
import SearchMessage from "./search-message";
import SearchTypeFilter from "./search-type-filter";

export default async function SearchResults({
  query,
  type,
}: {
  query: string;
  type?: MediaTypeEnum;
}) {
  let results: TMDBResponseElement[];
  const trimmedQuery = query.trim();
  if (trimmedQuery === "") {
    return <SearchMessage message="Wpisz tytuł, żeby wyszukać" />;
  }
  try {
    results = await fetchSearchResults({
      search: trimmedQuery,
    });
  } catch (error) {
    console.error(`Błąd wyszukiwania`, { search: trimmedQuery }, error);
    return (
      <SearchMessage message="Wystąpił nieoczekiwany błąd podczas pobierania danych" />
    );
  }

  const movies = results.filter((el) => el.media_type === "movie").length;
  const series = results.filter((el) => el.media_type === "tv").length;
  const visible = type
    ? results.filter((el) => el.media_type === type)
    : results;

  if (visible.length === 0) {
    return <SearchMessage message={`Brak wyników dla "${trimmedQuery}"`} />;
  }
  return (
    <div className="w-full max-w-3xl lg:max-w-4xl mx-auto px-5 sm:px-8 pt-8 pb-12">
      <h1 className="text-2xl sm:text-3xl font-bold">
        Wyniki dla „{trimmedQuery}”
      </h1>
      {movies > 0 && series > 0 && (
        <div className="mt-4">
          <SearchTypeFilter
            query={trimmedQuery}
            type={type}
            movies={movies}
            series={series}
          />
        </div>
      )}
      <div className="mt-4 border-t border-line/30 divide-y divide-line/30">
        {visible.map((el) => (
          <SearchResult item={el} key={el.id + el.media_type} />
        ))}
      </div>
    </div>
  );
}
