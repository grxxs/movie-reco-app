import { TitleDetails } from "../definitions";
import { Prisma } from "@/generated/prisma/client";
import { MediaType } from "@/generated/prisma/enums";

export async function saveProduction(
  tx: Prisma.TransactionClient,
  {
    details,
    typeDB,
    dateDB,
  }: {
    details: TitleDetails;
    typeDB: MediaType;
    dateDB: Date | null;
  },
): Promise<string> {
  const production = await tx.production.upsert({
    where: {
      tmdbId_mediaType: {
        tmdbId: details.id,
        mediaType: typeDB,
      },
    },
    update: {
      title: details.title,
      overview: details.overview,
      releaseDate: dateDB,
      syncedAt: new Date(),
      posterPath: details.posterPath,
    },
    create: {
      tmdbId: details.id,
      mediaType: typeDB,
      title: details.title,
      releaseDate: dateDB,
      overview: details.overview,
      posterPath: details.posterPath,
    },
  });

  await tx.genre.createMany({
    data: details.genres,
    skipDuplicates: true,
  });

  await tx.keyword.createMany({
    data: details.keywords,
    skipDuplicates: true,
  });

  await tx.productionGenre.createMany({
    data: details.genres.map((genre) => ({
      productionId: production.id,
      genreId: genre.id,
    })),
    skipDuplicates: true,
  });

  await tx.productionKeyword.createMany({
    data: details.keywords.map((keyword) => ({
      productionId: production.id,
      keywordId: keyword.id,
    })),
    skipDuplicates: true,
  });

  return production.id;
}
