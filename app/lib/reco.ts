import {
  RecommendationsResponseSchema,
  RecommendationsResult,
  ServiceStatus,
} from "./definitions";
import { env } from "./env";

export async function fetchRecommendations(
  userId: string,
): Promise<RecommendationsResult> {
  try {
    const response = await fetch(
      `${env.RECO_SERVICE_URL}/recommendations/${userId}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
          "X-API-Key": env.RECO_API_KEY,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      },
    );

    if (!response.ok) {
      console.error(`Serwis rekomendacji zwrócił ${response.status}`);
      return { status: "error" };
    }

    const validatedData = RecommendationsResponseSchema.safeParse(
      await response.json(),
    );
    if (!validatedData.success) {
      console.error("Nieprawidłowa odpowiedź serwisu rekomendacji");
      return { status: "error" };
    }

    if (validatedData.data.status === "no_ratings") {
      return { status: "no_ratings" };
    }

    return {
      status: "ok",
      lowData: validatedData.data.low_data,
      recommendations: validatedData.data.recommendations.map((r) => ({
        tmdbId: r.tmdb_id,
        mediaType: r.media_type,
        title: r.title,
        posterPath: r.poster_path,
        releaseDate: r.release_date,
        score: r.score,
      })),
    };
  } catch (e) {
    console.error("Serwis rekomendacji niedostępny", e);
    return { status: "error" };
  }
}

// Etap 1 panelu admina: zaślepka. W etapie 4 zapytania do /health i /health/db.
export async function fetchServiceStatus(): Promise<ServiceStatus> {
  return { service: true, database: false };
}
