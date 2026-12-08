export function RecommendationsLoading() {
  return (
    <div className="flex flex-row flex-wrap justify-center gap-4">
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          className="w-[124px] h-[185px] rounded bg-secondary animate-pulse"
        />
      ))}
    </div>
  );
}
