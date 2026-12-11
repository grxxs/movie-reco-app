export function RecommendationSlot({
  number,
  loading,
}: {
  number: number;
  loading: boolean;
}) {
  const fill = loading ? "bg-line/20 animate-pulse" : "bg-line/15";

  return (
    <div className="w-34 h-69 shrink-0">
      <div
        className={`flex items-center justify-center w-34 h-51 rounded text-4xl font-bold ${loading ? "bg-line/20 animate-pulse" : "border border-dashed border-line/40 text-line/40"}`}
      >
        {!loading && number}
      </div>
      <div className={`mt-2.5 h-2.5 w-full rounded ${fill}`} />
      <div className={`mt-1.5 h-2.5 w-1/2 rounded ${fill}`} />
    </div>
  );
}
