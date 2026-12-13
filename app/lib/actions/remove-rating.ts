"use server";

import { URLParamsSchema } from "../definitions";
import { getCurrentUser } from "../database/get-current-user";
import { redirect } from "next/navigation";
import { removeProductionRating } from "../database/remove-production-rating";
import { getTypeDB } from "../format/format-helper";
import { revalidatePath } from "next/cache";

export async function removeRating(formData: FormData): Promise<void> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const id = formData.get("id")?.toString();
  const type = formData.get("type")?.toString();

  const validatedFields = URLParamsSchema.safeParse({
    id: id,
    type: type,
  });
  if (!validatedFields.success) {
    return;
  }

  await removeProductionRating(
    user.id,
    validatedFields.data.id,
    getTypeDB(validatedFields.data.type),
  );

  revalidatePath(
    `/title/${validatedFields.data.type}/${validatedFields.data.id}`,
  );
  revalidatePath("/list", "layout");
}
