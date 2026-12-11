"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import * as z from "zod";
import { getCurrentUser } from "../database/get-current-user";
import { deleteUser } from "../database/delete-user";
import { createClient } from "../supabase/server";
import { createAdminClient } from "../supabase/admin";
import { verifyPassword } from "../supabase/verify-password";
import {
  DeleteAccountFormSchema,
  DeleteAccountFormState,
} from "../definitions";

export async function deleteAccount(
  state: DeleteAccountFormState,
  formData: FormData,
): Promise<DeleteAccountFormState> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const validatedFields = DeleteAccountFormSchema.safeParse({
    password: formData.get("password")?.toString() ?? "",
  });

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  const verified = await verifyPassword(validatedFields.data.password);

  if (verified === "invalid") {
    return {
      errors: { password: ["Nieprawidłowe hasło"] },
    };
  }
  if (verified === "error") {
    return { message: "Wystąpił nieoczekiwany błąd" };
  }

  await deleteUser(user.id);

  const admin = createAdminClient();
  const { error } = await admin.auth.admin.deleteUser(user.id);

  if (error) {
    console.error(error);
    return { message: "Nie udało się usunąć konta, spróbuj ponownie" };
  }

  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });

  revalidatePath("/", "layout");
  redirect("/");
}
