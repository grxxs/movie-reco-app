import { prisma } from "@/app/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { createClient } from "@/app/lib/supabase/server";
import type { User } from "@/generated/prisma/client";

export async function getCurrentUser(): Promise<User | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  const auth = {
    id: data?.claims.sub,
    username: data?.claims.user_metadata?.username,
  };

  if (!auth.id || typeof auth.username !== "string") {
    return null;
  }

  const existingUser = await prisma.user.findUnique({
    where: {
      id: auth.id,
    },
  });

  if (existingUser) {
    return existingUser;
  }

  // Rzadka ścieżka: pierwsze żądanie nowego konta. getClaims() sprawdza tylko
  // podpis tokena, więc przed utworzeniem wiersza pytamy serwer Auth, czy konto
  // nadal istnieje (token usuniętego konta jest ważny do wygaśnięcia).
  const { data: authUser, error } = await supabase.auth.getUser();

  if (error) {
    if (error.status && error.status < 500) {
      return null;
    }
    throw error;
  }
  if (authUser.user.id !== auth.id) {
    return null;
  }

  try {
    return await prisma.user.create({
      data: {
        id: auth.id,
        username: auth.username,
      },
    });
  } catch (e) {
    if (
      e instanceof Prisma.PrismaClientKnownRequestError &&
      e.code === "P2002"
    ) {
      const user = await prisma.user.findUnique({
        where: {
          id: auth.id,
        },
      });

      if (!user) {
        console.error(e);
      }
      return user;
    }
    throw e;
  }
}
