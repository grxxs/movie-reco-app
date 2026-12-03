"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import * as z from "zod";
import { Prisma } from "@/generated/prisma/client";
import { getCurrentUser } from "../database/get-current-user";
import { isUsernameTaken, updateUsername } from "../database/update-username";
import { createClient } from "../supabase/server";
import {
  ChangeUsernameFormSchema,
  ChangeUsernameFormState,
} from "../definitions";

export async function changeUsername(
  state: ChangeUsernameFormState,
  formData: FormData,
): Promise<ChangeUsernameFormState> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const username = formData.get("username")?.toString() ?? "";

  const validatedFields = ChangeUsernameFormSchema.safeParse({
    username: username,
  });

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      username: username,
    };
  }

  const newUsername = validatedFields.data.username;

  if (newUsername === user.username) {
    return {
      errors: { username: ["To jest Twoja obecna nazwa użytkownika"] },
      username: username,
    };
  }

  if (await isUsernameTaken(newUsername, user.id)) {
    return {
      errors: { username: ["Podana nazwa użytkownika jest już zajęta"] },
      username: username,
    };
  }

  try {
    await updateUsername(user.id, newUsername);
  } catch (e) {
    if (
      e instanceof Prisma.PrismaClientKnownRequestError &&
      e.code === "P2002" &&
      e.meta?.modelName === "User"
    ) {
      return {
        errors: { username: ["Podana nazwa użytkownika jest już zajęta"] },
        username: username,
      };
    }
    throw e;
  }

  // Źródłem prawdy jest tabela users. Kopia w user_metadata służy tylko
  // do utworzenia wiersza (getCurrentUser), więc jej błąd tylko logujemy.
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    data: { username: newUsername },
  });

  if (error) {
    console.error(error);
  }

  revalidatePath("/", "layout");

  return {
    message: "Zmieniono nazwę użytkownika",
    username: newUsername,
  };
}
