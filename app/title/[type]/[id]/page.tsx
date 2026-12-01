import { fetchTitleDetails } from "@/app/lib/tmdb";
import { URLParamsSchema, ListItem } from "@/app/lib/definitions";
import { notFound } from "next/navigation";
import { TitleDetailsView } from "@/app/components/title/title-details-view";
import { getCurrentUser } from "@/app/lib/database/get-current-user";
import { getListItem } from "@/app/lib/database/get-list-item";
import { getTypeDB } from "@/app/lib/format/format-helper";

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
  const details = await fetchTitleDetails({
    id: validatedFields.data.id,
    type: validatedFields.data.type,
  });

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
