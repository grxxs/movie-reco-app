import type { Metadata } from "next";
import {
  ListURLParamsSchema,
  ListPageSchema,
  LIST_PAGE_SIZE,
  listStatusString,
} from "@/app/lib/definitions";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/app/lib/database/get-current-user";
import { getUserList } from "@/app/lib/database/get-user-list";
import { splitUserList } from "@/app/lib/format/format-helper";
import UserCategoryList from "@/app/components/list/user-category-list";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const validatedFields = ListURLParamsSchema.safeParse(await params);
  if (!validatedFields.success) {
    return {};
  }
  return { title: listStatusString[validatedFields.data.category] };
}

export default async function ListCategory({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams?: Promise<{ page?: string }>;
}) {
  const { category } = await params;
  const resolvedSearchParams = await searchParams;
  const validatedFields = ListURLParamsSchema.safeParse({
    category: category,
  });
  const validatedPage = ListPageSchema.safeParse(resolvedSearchParams?.page);

  if (!validatedFields.success || !validatedPage.success) {
    notFound();
  }

  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const list = await getUserList(user.id);
  const categoryList = splitUserList(list)[validatedFields.data.category];

  const totalPages = Math.max(
    1,
    Math.ceil(categoryList.length / LIST_PAGE_SIZE),
  );
  const page = Math.min(validatedPage.data, totalPages);
  const pageList = categoryList.slice(
    (page - 1) * LIST_PAGE_SIZE,
    page * LIST_PAGE_SIZE,
  );

  return (
    <UserCategoryList
      list={pageList}
      title={listStatusString[validatedFields.data.category]}
      category={validatedFields.data.category}
      page={page}
      totalPages={totalPages}
    />
  );
}
