import {
  TMDBresponse,
  MediaTypeEnum,
  MovieDetails,
  TvDetails,
  TitleDetails,
  TrendingTitle,
  TMDBProvider,
  TMDBWatchProviders,
  Provider,
} from "./definitions";
import { env } from "./env";

export async function fetchSearchResults(props: { search: string }) {
  const query = encodeURIComponent(props.search);
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${env.TMDB_BEARER}`,
    },
  };
  const response = await fetch(
    `https://api.themoviedb.org/3/search/multi?query=${query}&language=pl-PL`,
    {
      ...options,
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!response.ok) {
    throw new Error(
      `Błąd połączenia ${response.status} - ${response.statusText}`,
    );
  }
  const data: TMDBresponse = await response.json();
  const filtered = data.results.filter(
    (el) => el.media_type === "tv" || el.media_type === "movie",
  );
  const ordered = filtered
    .sort((el1, el2) => el2.popularity - el1.popularity)
    .slice(0, 10);

  return ordered;
}

export async function fetchTrending(
  type: MediaTypeEnum,
): Promise<TrendingTitle[]> {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/trending/${type}/week?language=pl-PL`,
      {
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${env.TMDB_BEARER}`,
        },
        next: {
          revalidate: 86400,
        },
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!response.ok) {
      console.error(`TMDB trending: ${response.status}`);
      return [];
    }
    const data: TMDBresponse = await response.json();

    return data.results.map((el) => ({
      tmdbId: el.id,
      mediaType: type,
      title: el.title || el.name || "",
      posterPath: el.poster_path,
      backdropPath: el.backdrop_path,
      releaseDate: el.release_date || el.first_air_date,
    }));
  } catch (e) {
    console.error(e);
    return [];
  }
}

const appended = {
  movie: "keywords,credits,release_dates,watch/providers",
  tv: "keywords,aggregate_credits,content_ratings,watch/providers",
};

const CAST_SIZE = 6;

function toProviders(list: TMDBProvider[]): Provider[] {
  return list
    .toSorted((a, b) => a.display_priority - b.display_priority)
    .map((p) => ({
      id: p.provider_id,
      name: p.provider_name,
      logoPath: p.logo_path,
    }));
}

function getProviders(watch: TMDBWatchProviders) {
  const pl = watch.results.PL;
  const streaming = toProviders(pl?.flatrate ?? []);
  const streamingIds = new Set(streaming.map((p) => p.id));
  const rentOrBuy = toProviders([
    ...(pl?.rent ?? []),
    ...(pl?.buy ?? []),
  ]).filter(
    (p, index, all) =>
      !streamingIds.has(p.id) && all.findIndex((o) => o.id === p.id) === index,
  );
  return { streaming, rentOrBuy };
}

const regionNames = new Intl.DisplayNames(["pl"], { type: "region" });
const languageNames = new Intl.DisplayNames(["pl"], { type: "language" });

function getCountries(codes: string[]) {
  return codes.map((code) => regionNames.of(code) ?? code);
}

function getLanguage(code: string) {
  return code ? (languageNames.of(code) ?? code) : "";
}

export async function fetchTitleDetails({
  id,
  type,
}: {
  id: number;
  type: MediaTypeEnum;
}): Promise<TitleDetails | null> {
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${env.TMDB_BEARER}`,
    },
    next: {
      revalidate: 86400,
    },
  };

  const response = await fetch(
    `https://api.themoviedb.org/3/${type}/${id}?language=pl-PL&append_to_response=${appended[type]}`,
    {
      ...options,
      signal: AbortSignal.timeout(5000),
    },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Błąd połączenia ${response.status} - ${response.statusText}`,
    );
  }

  switch (type) {
    case "movie": {
      const movieDetails: MovieDetails = await response.json();
      const certification = movieDetails.release_dates.results
        .find((country) => country.iso_3166_1 === "PL")
        ?.release_dates.find((release) => release.certification)?.certification;
      return {
        id: movieDetails.id,
        title: movieDetails.title,
        originalTitle: movieDetails.original_title,
        mediaType: type,
        releaseDate: movieDetails.release_date,
        overview: movieDetails.overview,
        tagline: movieDetails.tagline,
        posterPath: movieDetails.poster_path,
        genres: movieDetails.genres,
        backdropPath: movieDetails.backdrop_path,
        keywords: movieDetails.keywords.keywords,
        runtime: movieDetails.runtime || null,
        ageRating: certification ?? null,
        countries: getCountries(
          movieDetails.production_countries.map((c) => c.iso_3166_1),
        ),
        language: getLanguage(movieDetails.original_language),
        collection: movieDetails.belongs_to_collection?.name ?? null,
        crew: [
          ...new Set(
            movieDetails.credits.crew
              .filter((person) => person.job === "Director")
              .map((person) => person.name),
          ),
        ],
        cast: movieDetails.credits.cast.slice(0, CAST_SIZE).map((person) => ({
          name: person.name,
          character: person.character,
        })),
        providers: getProviders(movieDetails["watch/providers"]),
        seasons: null,
        episodes: null,
        tvStatus: null,
        lastAirDate: null,
        networks: [],
      };
    }
    case "tv": {
      const tvDetails: TvDetails = await response.json();
      const rating = tvDetails.content_ratings.results.find(
        (country) => country.iso_3166_1 === "PL",
      )?.rating;
      return {
        id: tvDetails.id,
        title: tvDetails.name,
        originalTitle: tvDetails.original_name,
        mediaType: type,
        releaseDate: tvDetails.first_air_date,
        overview: tvDetails.overview,
        tagline: tvDetails.tagline,
        posterPath: tvDetails.poster_path,
        genres: tvDetails.genres,
        backdropPath: tvDetails.backdrop_path,
        keywords: tvDetails.keywords.results,
        runtime: null,
        ageRating: rating || null,
        countries: getCountries(tvDetails.origin_country),
        language: getLanguage(tvDetails.original_language),
        collection: null,
        crew: tvDetails.created_by.map((person) => person.name),
        cast: tvDetails.aggregate_credits.cast
          .slice(0, CAST_SIZE)
          .map((person) => ({
            name: person.name,
            character: person.roles[0]?.character ?? "",
          })),
        providers: getProviders(tvDetails["watch/providers"]),
        seasons: tvDetails.number_of_seasons,
        episodes: tvDetails.number_of_episodes,
        tvStatus: tvDetails.status,
        lastAirDate: tvDetails.last_air_date,
        networks: tvDetails.networks.map((network) => network.name),
      };
    }
  }
}
