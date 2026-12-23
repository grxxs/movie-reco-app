import type { Metadata } from "next";
import { getCurrentUser } from "../lib/database/get-current-user";
import { getUserList } from "../lib/database/get-user-list";
import { redirect } from "next/navigation";
import { UserList } from "../components/list/user-list";
import LinkButton from "../components/ui/linkbutton";
import { AscendingNumber } from "../components/list/ascending-number";
import { listStatusString } from "../lib/definitions";
import { splitUserList } from "../lib/format/format-helper";
import { RecommendationsPanel } from "../components/list/recommendations-panel";

export const metadata: Metadata = {
  title: "Moja lista",
};

export default async function List() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const list = await getUserList(user.id);
  const { planned, watching, watched, rated } = splitUserList(list);
  const hasTitles = list.length > 0;

  const stats = [
    { value: list.length, label: "na liście" },
    { value: rated.length, label: "ocenionych" },
    { value: watched.length, label: "obejrzanych" },
    { value: planned.length, label: "do obejrzenia" },
  ];

  const sections = [
    { list: list, title: listStatusString.recent, href: "recent" },
    { list: planned, title: listStatusString.planned, href: "planned" },
    { list: watching, title: listStatusString.watching, href: "watching" },
    { list: watched, title: listStatusString.watched, href: "watched" },
    { list: rated, title: listStatusString.rated, href: "rated" },
  ];

  return (
    <div className="pb-14">
      {hasTitles && <RecommendationsPanel />}
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-row flex-wrap items-end justify-between gap-4 pt-9 pb-7 border-b border-line/30">
          <div className="min-w-0">
            <p className="text-muted">Twoja lista</p>
            <h1 className="text-3xl sm:text-4xl font-bold wrap-anywhere">
              {user.username}
            </h1>
          </div>
          {hasTitles && (
            <div className="flex flex-row flex-wrap gap-x-7 gap-y-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <AscendingNumber
                    number={stat.value}
                    className="text-2xl font-bold"
                    duration={4}
                  />
                  <span className="text-sm text-muted">{stat.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        {hasTitles ? (
          <div className="flex flex-col gap-10 pt-9">
            {sections
              .filter((section) => section.list.length > 0)
              .map((section) => (
                <UserList
                  key={section.href}
                  list={section.list}
                  title={section.title}
                  href={section.href}
                  showRating={section.href === "rated"}
                />
              ))}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-3 max-w-xl pt-12">
            <h2 className="text-3xl font-bold">Tu powstanie Twoja lista</h2>
            <p className="text-muted">
              Wyszukuj filmy i seriale, oceniaj je i oznaczaj, co planujesz
              obejrzeć. Po pierwszej ocenie pojawią się tu rekomendacje.
            </p>
            <LinkButton href="/" className="mt-2">
              Przeglądaj popularne
            </LinkButton>
          </div>
        )}
      </div>
    </div>
  );
}
