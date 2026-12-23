import Link from "next/link";
import { UserListType, listStatusString } from "@/app/lib/definitions";
import { UserCategoryListElement } from "./user-category-list-element";
import { Pagination } from "./pagination";

const tabs = ["recent", "planned", "watching", "watched", "rated"] as const;

export default function UserCategoryList({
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
  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-9 pb-14">
      <Link
        href="/list"
        className="text-sm font-semibold text-muted transition-colors duration-200 hover:text-accent"
      >
        ← Twoja lista
      </Link>
      <h1 className="mt-1 mb-6 text-3xl sm:text-4xl font-bold">{title}</h1>
      <nav
        aria-label="Kategorie listy"
        className="flex flex-row gap-6 mb-8 pb-3 overflow-x-auto whitespace-nowrap border-b border-line/30 text-sm font-semibold"
      >
        {tabs.map((tab) => (
          <Link
            key={tab}
            href={`/list/${tab}`}
            aria-current={tab === category ? "page" : undefined}
            className={
              tab === category
                ? "text-accent underline decoration-2 underline-offset-8"
                : "text-main transition-colors duration-300 ease-in-out hover:text-accent"
            }
          >
            {listStatusString[tab]}
          </Link>
        ))}
      </nav>
      {list.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8">
          {list.map((title) => (
            <UserCategoryListElement title={title} key={title.id} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-muted">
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
