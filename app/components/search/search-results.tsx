import { fetchSearchResults } from "../../lib/tmdb";
import { MediaTypeEnum, TMDBResponseElement } from "../../lib/definitions";
import SearchResult from "./search-results-element";
import PageMessage from "../ui/page-message";
import LinkButton from "../ui/linkbutton";
import PopularRow from "./popular-row";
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
    return (
      <PageMessage
        title="Czego szukasz?"
        text="Wpisz tytuł filmu albo serialu w polu wyszukiwania u góry strony"
      >
        <PopularRow />
      </PageMessage>
    );
  }
  try {
    results = await fetchSearchResults({
      search: trimmedQuery,
    });
  } catch (error) {
    console.error(`Błąd wyszukiwania`, { search: trimmedQuery }, error);
    return (
      <PageMessage
        title={`Nie udało się wyszukać „${trimmedQuery}”`}
        text="Nie mogliśmy pobrać wyników. Spróbuj ponownie za chwilę"
      >
        <div className="flex flex-row flex-wrap gap-2 mt-5">
          <LinkButton
            href={{
              pathname: "/search",
              query: type
                ? { search: trimmedQuery, type: type }
                : { search: trimmedQuery },
            }}
            variant="secondary"
          >
            Spróbuj ponownie
          </LinkButton>
        </div>
      </PageMessage>
    );
  }

  const movies = results.filter((el) => el.media_type === "movie").length;
  const series = results.filter((el) => el.media_type === "tv").length;
  const visible = type
    ? results.filter((el) => el.media_type === type)
    : results;

  if (visible.length === 0) {
    return (
      <PageMessage
        title={`Brak wyników dla „${trimmedQuery}”`}
        text="Nie znaleźliśmy filmu ani serialu o takim tytule. Sprawdź pisownię albo wpisz krótszy fragment tytułu"
      >
        <PopularRow />
      </PageMessage>
    );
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
