import { prisma } from "@/app/lib/prisma";
import { MediaType } from "@/generated/prisma/enums";
import { ListItem } from "../definitions";

export async function getListItem(
  userId: string,
  tmdbId: number,
  type: MediaType,
): Promise<ListItem> {
  const listItem = await prisma.listItem.findFirst({
    select: {
      id: true,
      status: true,
      rating: true,
    },
    where: {
      userId: userId,
      production: {
        mediaType: type,
        tmdbId: tmdbId,
      },
    },
  });

  return listItem;
}
