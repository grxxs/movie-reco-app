"use server";

import { redirect } from "next/navigation";
import * as z from "zod";
import { getCurrentUser } from "../database/get-current-user";
import { createClient } from "../supabase/server";
import { verifyPassword } from "../supabase/verify-password";
import {
  ChangePasswordFormSchema,
  ChangePasswordFormState,
} from "../definitions";

export async function changePassword(
  state: ChangePasswordFormState,
  formData: FormData,
): Promise<ChangePasswordFormState> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const validatedFields = ChangePasswordFormSchema.safeParse({
    currentPassword: formData.get("currentPassword")?.toString() ?? "",
    newPassword: formData.get("newPassword")?.toString() ?? "",
    confirmPassword: formData.get("confirmPassword")?.toString() ?? "",
  });

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  const verified = await verifyPassword(validatedFields.data.currentPassword);

  if (verified === "invalid") {
    return {
      errors: { currentPassword: ["Nieprawidłowe hasło"] },
    };
  }
  if (verified === "error") {
    return { message: "Wystąpił nieoczekiwany błąd" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: validatedFields.data.newPassword,
  });

  if (!error) {
    return { message: "Zmieniono hasło" };
  } else if (error.code === "same_password") {
    return {
      errors: { newPassword: ["Nowe hasło musi się różnić od obecnego"] },
    };
  } else if (error.code === "weak_password") {
    return {
      errors: { newPassword: ["Hasło jest za słabe"] },
    };
  } else {
    console.error(error);
    return { message: "Wystąpił nieoczekiwany błąd" };
  }
}
