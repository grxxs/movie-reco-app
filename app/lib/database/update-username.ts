import { prisma } from "@/app/lib/prisma";

export async function isUsernameTaken(
  username: string,
  userId: string,
): Promise<boolean> {
  const existing = await prisma.user.findFirst({
    where: {
      username: {
        equals: username,
        mode: "insensitive",
      },
      NOT: {
        id: userId,
      },
    },
  });

  return existing !== null;
}

export async function updateUsername(userId: string, username: string) {
  await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      username: username,
    },
  });
}
