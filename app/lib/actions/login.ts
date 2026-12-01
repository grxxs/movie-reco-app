"use server";

import { createClient } from "../supabase/server";
import {
  LogInFormSchema,
  LogInFormState,
  LoginRedirectSchema,
} from "../definitions";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import * as z from "zod";

export async function login(
  state: LogInFormState,
  formData: FormData,
): Promise<LogInFormState> {
  const email = formData.get("email")?.toString() ?? "";
  const password = formData.get("password")?.toString() ?? "";
  const next = formData.get("next")?.toString() ?? "";
  const validatedFields = LogInFormSchema.safeParse({
    email: email,
    password: password,
  });

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      email: email,
    };
  }

  const validatedNext = LoginRedirectSchema.safeParse(next);
  const redirectPath = validatedNext.success ? validatedNext.data : "/";
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: validatedFields.data.email,
    password: validatedFields.data.password,
  });

  if (!error) {
    revalidatePath("/", "layout");
    redirect(redirectPath);
  } else if (error.code === "invalid_credentials") {
    return {
      message: "Nieprawidłowy email lub hasło",
      email: email,
    };
  } else {
    console.error(error);
    return {
      message: "Wystąpił nieoczekiwany błąd",
      email: email,
    };
  }
}
