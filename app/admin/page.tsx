import { notFound, redirect } from "next/navigation";
import { MdAdminPanelSettings } from "react-icons/md";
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
import { AdminCountsBar } from "../components/admin/admin-counts-bar";
import { ServiceStatusPanel } from "../components/admin/service-status-panel";
import { TypeFilter } from "../components/admin/type-filter";
import { TitleStats } from "../components/admin/title-stats";
import { GenreStats } from "../components/admin/genre-stats";

export default async function Admin({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  // Zwykły użytkownik dostaje 404, żeby nie wiedział, że panel istnieje.
  if (user.role !== Role.ADMIN) {
    notFound();
  }

  // Brak albo zła wartość ?type= oznacza "Wszystkie".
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
    <div className="flex flex-col items-center my-8 px-4">
      <div className="flex flex-col gap-3 w-full max-w-3xl">
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center py-6 px-4 rounded-lg shadow-lg/5">
          <div className="flex flex-row items-center gap-2">
            <MdAdminPanelSettings className="text-4xl" />
            <div className="flex flex-col">
              <p className="font-bold text-lg">Panel administratora</p>
              <p className="text-sm text-gray-600">Statystyki aplikacji</p>
            </div>
          </div>
          <AdminCountsBar counts={counts} />
        </div>
        <ServiceStatusPanel
          status={status}
          staleProductions={counts.staleProductions}
        />
        <TypeFilter type={type} />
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
        <GenreStats genres={popularGenres} />
      </div>
    </div>
  );
}
