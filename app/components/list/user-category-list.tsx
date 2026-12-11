import { UserListType } from "@/app/lib/definitions";
import { UserCategoryListElement } from "./user-category-list-element";
import { FaCircleUser } from "react-icons/fa6";
import { getCurrentUser } from "@/app/lib/database/get-current-user";
import { redirect } from "next/navigation";
import Link from "next/link";
import { listStatusString } from "@/app/lib/definitions";
import { Pagination } from "./pagination";

export default async function UserCategoryList({
  list,
  title,
  category,
  page,
  totalPages,
}: {
  list: UserListType;
  title: string;
  category: string;
  page: number;
  totalPages: number;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return (
    <div className="flex flex-col gap-1 w-full max-w-3xl">
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-center w-full py-7 px-4 mb-3 rounded bg-card">
        <div className="flex flex-row items-center gap-2">
          <FaCircleUser className="text-4xl" />
          <Link href="/list" className="font-bold text-lg hover:opacity-75">
            {user.username}
          </Link>
        </div>
        <div className="flex flex-row flex-wrap justify-center gap-y-1 divide-x divide-line/30 divide-solid">
          <Link
            href="/list/recent"
            className={`px-2 text-sm font-semibold ${title === listStatusString.recent ? "text-accent underline decoration-2 underline-offset-8" : "text-main hover:text-accent transition-colors ease-in-out duration-300"}`}
          >
            {listStatusString.recent}
          </Link>
          <Link
            href="/list/planned"
            className={`px-2 text-sm font-semibold ${title === listStatusString.planned ? "text-accent underline decoration-2 underline-offset-8" : "text-main hover:text-accent transition-colors ease-in-out duration-300"}`}
          >
            {listStatusString.planned}
          </Link>
          <Link
            href="/list/watching"
            className={`px-2 text-sm font-semibold ${title === listStatusString.watching ? "text-accent underline decoration-2 underline-offset-8" : "text-main hover:text-accent transition-colors ease-in-out duration-300"}`}
          >
            {listStatusString.watching}
          </Link>
          <Link
            href="/list/watched"
            className={`px-2 text-sm font-semibold ${title === listStatusString.watched ? "text-accent underline decoration-2 underline-offset-8" : "text-main hover:text-accent transition-colors ease-in-out duration-300"}`}
          >
            {listStatusString.watched}
          </Link>
          <Link
            href="/list/rated"
            className={`px-2 text-sm font-semibold ${title === listStatusString.rated ? "text-accent underline decoration-2 underline-offset-8" : "text-main hover:text-accent transition-colors ease-in-out duration-300"}`}
          >
            {listStatusString.rated}
          </Link>
        </div>
      </div>
      {list.length > 0 ? (
        <div className="flex flex-col flex-wrap gap-4 divide-y divide-line/30 divide-solid">
          {list.map((title) => (
            <UserCategoryListElement title={title} key={title.id} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted py-8">
          Brak tytułów do wyświetlenia
        </p>
      )}
      <Pagination
        href={`/list/${category}`}
        page={page}
        totalPages={totalPages}
      />
    </div>
  );
}
