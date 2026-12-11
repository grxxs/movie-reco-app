import { createClient } from "./server";

export type VerifyPasswordResult = "ok" | "invalid" | "error";

export async function verifyPassword(
  password: string,
): Promise<VerifyPasswordResult> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user.email) {
    console.error(error);
    return "error";
  }

  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: data.user.email,
    password: password,
  });

  if (!signInError) {
    return "ok";
  }
  if (signInError.code === "invalid_credentials") {
    return "invalid";
  }
  console.error(signInError);
  return "error";
}
