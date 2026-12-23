import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Role } from "@/generated/prisma/enums";
import { getCurrentUser } from "../lib/database/get-current-user";
import {
  getAdminCounts,
  getPopularGenres,
  getPopularTitles,
  getTopRatedTitles,
} from "../lib/database/get-admin-stats";
import { fetchServiceStatus } from "../lib/reco";
import { ADMIN_MIN_RATINGS, AdminTypeSchema } from "../lib/definitions";
import { getTypeDB } from "../lib/format/format-helper";
import { AdminOverview } from "../components/admin/admin-overview";
import { TypeFilter } from "../components/admin/type-filter";
import { TitleStats } from "../components/admin/title-stats";
import { GenreStats } from "../components/admin/genre-stats";

export const metadata: Metadata = {
  title: "Panel admina",
};

export default async function Admin({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== Role.ADMIN) {
    notFound();
  }

  const resolvedSearchParams = await searchParams;
  const validatedType = AdminTypeSchema.safeParse(resolvedSearchParams?.type);
  const type = validatedType.success ? validatedType.data : undefined;
  const mediaType = type ? getTypeDB(type) : undefined;

  const [counts, popularTitles, topRatedTitles, popularGenres, status] =
    await Promise.all([
      getAdminCounts(),
      getPopularTitles(mediaType),
      getTopRatedTitles(mediaType),
      getPopularGenres(mediaType),
      fetchServiceStatus(),
    ]);

  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-9 pb-14">
      <div className="pb-7 border-b border-line/30">
        <p className="text-muted">Panel administratora</p>
        <h1 className="text-3xl sm:text-4xl font-bold">Statystyki</h1>
      </div>
      <div className="flex flex-col gap-6 pt-8">
        <AdminOverview counts={counts} status={status} />
        <div className="flex flex-col items-start gap-3 pt-4">
          <h2 className="text-xl font-bold">Tytuły i gatunki</h2>
          <TypeFilter type={type} />
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <TitleStats
            title="Najpopularniejsze tytuły"
            description="Według liczby list, na których jest tytuł."
            titles={popularTitles}
          />
          <TitleStats
            title="Najwyżej oceniane"
            description={`Według średniej oceny, tylko tytuły z co najmniej ${ADMIN_MIN_RATINGS} ocenami.`}
            titles={topRatedTitles}
          />
        </div>
        <GenreStats genres={popularGenres} />
      </div>
    </div>
  );
}
