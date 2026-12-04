import { ServiceStatus, STALE_DATA_MONTHS } from "@/app/lib/definitions";

function StatusRow({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className="flex flex-row justify-between gap-3 text-sm">
      <p>{label}</p>
      <p className={`font-semibold ${ok ? "text-green-600" : "text-red-600"}`}>
        {ok ? "Działa" : "Niedostępny"}
      </p>
    </div>
  );
}

export function ServiceStatusPanel({
  status,
  staleProductions,
}: {
  status: ServiceStatus;
  staleProductions: number;
}) {
  return (
    <div className="flex flex-col gap-2 py-6 px-4 rounded-lg shadow-lg/5">
      <p className="font-bold text-lg">Stan systemu</p>
      <StatusRow label="Serwis rekomendacji" ok={status.service} />
      <StatusRow label="Połączenie serwisu z bazą" ok={status.database} />
      <div className="flex flex-row justify-between gap-3 text-sm">
        <p>Tytuły z danymi TMDB starszymi niż {STALE_DATA_MONTHS} miesięcy</p>
        <p
          className={`font-semibold ${staleProductions > 0 ? "text-amber-700" : "text-green-600"}`}
        >
          {staleProductions}
        </p>
      </div>
    </div>
  );
}
