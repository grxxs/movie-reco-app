import { TitleDetails } from "../definitions";
import { prisma } from "@/app/lib/prisma";
import { saveProduction } from "./save-production";
import { WatchStatus, MediaType } from "@/generated/prisma/enums";

export async function addProductionToList({
  details,
  typeDB,
  dateDB,
  userId,
  rating,
  status,
}: {
  details: TitleDetails;
  typeDB: MediaType;
  dateDB: Date | null;
  userId: string;
  rating?: number | null;
  status?: WatchStatus;
}) {
  await prisma.$transaction(async (tx) => {
    const productionId = await saveProduction(tx, { details, typeDB, dateDB });

    await tx.listItem.create({
      data: {
        productionId: productionId,
        userId: userId,
        rating: rating,
        status: status,
      },
    });
  });
}
