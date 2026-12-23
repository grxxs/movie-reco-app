import { cache } from "react";
import type { Metadata } from "next";
import { fetchTitleDetails } from "@/app/lib/tmdb";
import {
  URLParamsSchema,
  ListItem,
  MediaTypeEnum,
} from "@/app/lib/definitions";
import { notFound } from "next/navigation";
import { TitleDetailsView } from "@/app/components/title/title-details-view";
import { getCurrentUser } from "@/app/lib/database/get-current-user";
import { getListItem } from "@/app/lib/database/get-list-item";
import { getTypeDB } from "@/app/lib/format/format-helper";

const getDetails = cache((type: MediaTypeEnum, id: number) =>
  fetchTitleDetails({ id, type }),
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}): Promise<Metadata> {
  const validatedFields = URLParamsSchema.safeParse(await params);
  const details = validatedFields.success
    ? await getDetails(validatedFields.data.type, validatedFields.data.id)
    : null;

  return details ? { title: details.title } : {};
}

export default async function Title({
  params,
}: {
  params: Promise<{ type: string; id: string }>;
}) {
  const { type, id } = await params;
  const validatedFields = URLParamsSchema.safeParse({
    id: id,
    type: type,
  });

  if (!validatedFields.success) {
    notFound();
  }
  const details = await getDetails(
    validatedFields.data.type,
    validatedFields.data.id,
  );

  if (!details) {
    notFound();
  }

  const user = await getCurrentUser();
  let listItem: ListItem = null;

  if (user) {
    const typeDB = getTypeDB(validatedFields.data.type);
    listItem = await getListItem(user.id, validatedFields.data.id, typeDB);
  }

  return (
    <TitleDetailsView
      details={details}
      isLoggedIn={user !== null}
      listItem={listItem}
    />
  );
}
