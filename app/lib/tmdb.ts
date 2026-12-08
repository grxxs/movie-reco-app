import {
  TMDBresponse,
  MediaTypeEnum,
  MovieDetails,
  TvDetails,
  TitleDetails,
  TrendingTitle,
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
    `https://api.themoviedb.org/3/${type}/${id}?language=pl-PL&append_to_response=keywords`,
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
      return {
        id: movieDetails.id,
        title: movieDetails.title,
        mediaType: type,
        releaseDate: movieDetails.release_date,
        overview: movieDetails.overview,
        posterPath: movieDetails.poster_path,
        genres: movieDetails.genres,
        backdropPath: movieDetails.backdrop_path,
        keywords: movieDetails.keywords.keywords,
      };
    }
    case "tv": {
      const tvDetails: TvDetails = await response.json();
      return {
        id: tvDetails.id,
        title: tvDetails.name,
        mediaType: type,
        releaseDate: tvDetails.first_air_date,
        overview: tvDetails.overview,
        posterPath: tvDetails.poster_path,
        genres: tvDetails.genres,
        backdropPath: tvDetails.backdrop_path,
        keywords: tvDetails.keywords.results,
      };
    }
  }
}
