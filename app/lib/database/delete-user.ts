import { prisma } from "@/app/lib/prisma";

// Kaskada w bazie usuwa wpisy listy i oceny użytkownika. productions zostają.
export async function deleteUser(userId: string) {
  await prisma.user.delete({
    where: {
      id: userId,
    },
  });
}
