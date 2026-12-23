import { prisma } from "@/app/lib/prisma";
import {
  REFRESH_AFTER_DAYS,
  REFRESH_BATCH_SIZE,
  RefreshResult,
} from "../definitions";
import { fetchTitleDetails } from "../tmdb";
import { saveProduction } from "./save-production";

export async function refreshProductions(): Promise<RefreshResult> {
  const refreshDate = new Date();
  refreshDate.setDate(refreshDate.getDate() - REFRESH_AFTER_DAYS);

  const productions = await prisma.production.findMany({
    where: { syncedAt: { lt: refreshDate } },
    select: { tmdbId: true, mediaType: true },
    orderBy: { syncedAt: "asc" },
    take: REFRESH_BATCH_SIZE,
  });

  const result: RefreshResult = { refreshed: 0, notFound: 0, failed: 0 };

  for (const { tmdbId, mediaType } of productions) {
    try {
      const details = await fetchTitleDetails({
        id: tmdbId,
        type: mediaType === "MOVIE" ? "movie" : "tv",
      });

      if (!details) {
        console.error(`Brak tytułu w TMDB: ${mediaType} ${tmdbId}`);
        result.notFound++;
        continue;
      }

      const dateDB = details.releaseDate ? new Date(details.releaseDate) : null;
      await prisma.$transaction((tx) =>
        saveProduction(tx, { details, typeDB: mediaType, dateDB }),
      );
      result.refreshed++;
    } catch (e) {
      console.error(`Nie odświeżono: ${mediaType} ${tmdbId}`, e);
      result.failed++;
    }
  }

  return result;
}
