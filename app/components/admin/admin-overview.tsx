import {
  AdminCounts,
  ServiceStatus,
  STALE_DATA_MONTHS,
} from "@/app/lib/definitions";
import { AscendingNumber } from "../list/ascending-number";

const label = "text-xs font-semibold uppercase tracking-wide text-muted";

function StatusValue({ ok }: { ok: boolean }) {
  return (
    <p
      className={`text-xl sm:text-2xl font-bold ${ok ? "text-success" : "text-danger"}`}
    >
      {ok ? "Działa" : "Niedostępny"}
    </p>
  );
}

export function AdminOverview({
  counts,
  status,
}: {
  counts: AdminCounts;
  status: ServiceStatus;
}) {
  const stats = [
    { value: counts.users, label: "Użytkownicy" },
    { value: counts.productions, label: "Tytuły" },
    { value: counts.ratings, label: "Oceny" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col gap-1 p-4 rounded bg-card"
        >
          <p className={label}>{stat.label}</p>
          <AscendingNumber
            number={stat.value}
            className="text-xl sm:text-2xl font-bold"
            duration={4}
          />
        </div>
      ))}
      <div className="flex flex-col gap-1 p-4 rounded bg-card">
        <p className={label}>Serwis rekomendacji</p>
        <StatusValue ok={status.service} />
      </div>
      <div className="flex flex-col gap-1 p-4 rounded bg-card">
        <p className={label}>Połączenie serwisu z bazą</p>
        <StatusValue ok={status.database} />
      </div>
      <div className="flex flex-col gap-1 p-4 rounded bg-card">
        <p className={label}>Stare dane TMDB</p>
        <p
          className={`text-xl sm:text-2xl font-bold ${counts.staleProductions > 0 ? "text-warning" : "text-success"}`}
        >
          {counts.staleProductions}
        </p>
        <p className="text-xs text-muted">
          starsze niż {STALE_DATA_MONTHS} miesięcy
        </p>
      </div>
    </div>
  );
}
