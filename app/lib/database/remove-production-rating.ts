import { prisma } from "@/app/lib/prisma";
import { MediaType } from "@/generated/prisma/enums";

export async function removeProductionRating(
  userId: string,
  tmdbId: number,
  type: MediaType,
): Promise<number> {
  const removed = await prisma.listItem.updateMany({
    where: {
      userId: userId,
      production: {
        tmdbId: tmdbId,
        mediaType: type,
      },
    },
    data: {
      rating: null,
    },
  });

  return removed.count;
}
