"use server";

import { AddTitleFormSchema, AddTitleFormState } from "../definitions";
import { getCurrentUser } from "../database/get-current-user";
import { redirect } from "next/navigation";
import { fetchTitleDetails } from "../tmdb";
import { getTypeDB, isReleased } from "../format/format-helper";
import { revalidatePath } from "next/cache";
import { getListItem } from "../database/get-list-item";
import { addProductionToList } from "../database/add-production-to-list";
import { Prisma } from "@/generated/prisma/client";

export async function addTitleToList(
  state: AddTitleFormState,
  formData: FormData,
): Promise<AddTitleFormState> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  const id = formData.get("id")?.toString() ?? "";
  const type = formData.get("type")?.toString() ?? "";
  const status = formData.get("status")?.toString() ?? "";
  const validatedFields = AddTitleFormSchema.safeParse({
    id: id,
    type: type,
    status: status,
  });
  if (!validatedFields.success) {
    return {
      message: "Nieprawidłowe dane",
    };
  }

  const typeDB = getTypeDB(validatedFields.data.type);
  if ((await getListItem(user.id, validatedFields.data.id, typeDB)) !== null) {
    return {
      message: "Tytuł został już dodany",
    };
  }

  const details = await fetchTitleDetails({
    id: validatedFields.data.id,
    type: validatedFields.data.type,
  });

  if (!details) {
    return {
      message: "Nie znaleziono tytułu",
    };
  }

  if (
    validatedFields.data.status !== "PLANNED" &&
    !isReleased(details.releaseDate)
  ) {
    return {
      message: "Przed premierą możesz dodać tytuł tylko do obejrzenia",
    };
  }

  const dateDB = details.releaseDate ? new Date(details.releaseDate) : null;

  try {
    await addProductionToList({
      details,
      typeDB,
      dateDB,
      userId: user.id,
      status: validatedFields.data.status,
    });
  } catch (e) {
    if (
      e instanceof Prisma.PrismaClientKnownRequestError &&
      e.code === "P2002" &&
      e.meta?.modelName === "ListItem"
    ) {
      return { message: "Tytuł został już dodany" };
    }
    throw e;
  }
  revalidatePath(
    `/title/${validatedFields.data.type}/${validatedFields.data.id}`,
  );
  revalidatePath("/list", "layout");

  return { errors: {}, message: "Dodano do listy" };
}
