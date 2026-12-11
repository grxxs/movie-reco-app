import { prisma } from "@/app/lib/prisma";
import { WatchStatus } from "@/generated/prisma/enums";

export async function changeStatus(
  id: string,
  userId: string,
  status: WatchStatus,
): Promise<number> {
  const updated = await prisma.listItem.updateMany({
    where: {
      userId: userId,
      id: id,
      production:
        status === "PLANNED" ? {} : { releaseDate: { lte: new Date() } },
    },
    data: {
      status: status,
    },
  });

  return updated.count;
}
