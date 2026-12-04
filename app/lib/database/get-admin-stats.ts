import { prisma } from "@/app/lib/prisma";
import { MediaType } from "@/generated/prisma/enums";
import {
  ADMIN_LIST_SIZE,
  ADMIN_MIN_RATINGS,
  AdminCounts,
  AdminGenreStat,
  AdminTitleStat,
  STALE_DATA_MONTHS,
} from "@/app/lib/definitions";

export async function getAdminCounts(): Promise<AdminCounts> {
  const staleDate = new Date();
  staleDate.setMonth(staleDate.getMonth() - STALE_DATA_MONTHS);

  const [users, productions, ratings, staleProductions] = await Promise.all([
    prisma.user.count(),
    prisma.production.count(),
    prisma.listItem.count({
      where: { rating: { not: null } },
    }),
    prisma.production.count({
      where: { syncedAt: { lt: staleDate } },
    }),
  ]);

  return { users, productions, ratings, staleProductions };
}

// Kształt jednej grupy z groupBy po productionId (wspólny dla obu tabel).
type TitleGroup = {
  productionId: string;
  _count: { productionId: number; rating: number };
  _avg: { rating: number | null };
};

// groupBy zwraca tylko productionId i liczby, więc drugim zapytaniem
// dobieramy dane tytułów i składamy wynik w kolejności grup.
async function addProductions(groups: TitleGroup[]): Promise<AdminTitleStat[]> {
  const productions = await prisma.production.findMany({
    where: { id: { in: groups.map((group) => group.productionId) } },
    select: {
      id: true,
      tmdbId: true,
      mediaType: true,
      title: true,
      posterPath: true,
      releaseDate: true,
    },
  });

  const result: AdminTitleStat[] = [];
  for (const group of groups) {
    const production = productions.find((p) => p.id === group.productionId);
    if (!production) {
      continue;
    }
    result.push({
      tmdbId: production.tmdbId,
      mediaType: production.mediaType,
      title: production.title,
      posterPath: production.posterPath,
      releaseDate: production.releaseDate,
      listCount: group._count.productionId,
      ratingCount: group._count.rating,
      averageRating: group._avg.rating,
    });
  }
  return result;
}

// mediaType === undefined oznacza "Wszystkie": Prisma pomija pole z wartością
// undefined, więc filtr po typie znika z zapytania.
export async function getPopularTitles(
  mediaType?: MediaType,
): Promise<AdminTitleStat[]> {
  const groups = await prisma.listItem.groupBy({
    by: ["productionId"],
    where: { production: { mediaType } },
    _count: { productionId: true, rating: true },
    _avg: { rating: true },
    orderBy: [
      { _count: { productionId: "desc" } },
      { _count: { rating: "desc" } },
      { productionId: "asc" },
    ],
    take: ADMIN_LIST_SIZE,
  });

  return addProductions(groups);
}

export async function getTopRatedTitles(
  mediaType?: MediaType,
): Promise<AdminTitleStat[]> {
  const groups = await prisma.listItem.groupBy({
    by: ["productionId"],
    where: { production: { mediaType } },
    _count: { productionId: true, rating: true },
    _avg: { rating: true },
    having: {
      rating: { _count: { gte: ADMIN_MIN_RATINGS } },
    },
    orderBy: [
      { _avg: { rating: "desc" } },
      { _count: { rating: "desc" } },
      { productionId: "asc" },
    ],
    take: ADMIN_LIST_SIZE,
  });

  return addProductions(groups);
}

export async function getPopularGenres(
  mediaType?: MediaType,
): Promise<AdminGenreStat[]> {
  // groupBy nie łączy tabel, więc tu zwykły SQL. Wartości w ${} Prisma
  // przekazuje jako parametry zapytania, a nie wkleja do tekstu SQL.
  // COUNT(*) w PostgreSQL to bigint (w JS BigInt), dlatego rzutowanie na int.
  // Typ jako parametr: null oznacza "Wszystkie" (warunek IS NULL jest prawdziwy),
  // a rzutowanie ::"MediaType" zamienia tekst na enum z bazy.
  const type = mediaType ?? null;
  const rows = await prisma.$queryRaw<
    { id: number; name: string; list_count: number }[]
  >`
    SELECT g.id, g.name, COUNT(*)::int AS list_count
    FROM list_items li
    JOIN productions p ON p.id = li.production_id
    JOIN production_genres pg ON pg.production_id = li.production_id
    JOIN genres g ON g.id = pg.genre_id
    WHERE ${type}::"MediaType" IS NULL OR p.media_type = ${type}::"MediaType"
    GROUP BY g.id, g.name
    ORDER BY list_count DESC, g.name ASC
    LIMIT ${ADMIN_LIST_SIZE}
  `;

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    listCount: row.list_count,
  }));
}
