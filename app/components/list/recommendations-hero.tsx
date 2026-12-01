export function RecommendationsHero({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <section className="w-full max-w-3xl mb-6 px-4 py-6 rounded bg-white shadow-lg/15">
      <h2 className="font-bold text-xl mb-1">Rekomendacje dla Ciebie</h2>
      <p className="text-sm text-gray-600 mb-4">
        Propozycje na podstawie gatunków i słów kluczowych ocenionych przez
        Ciebie tytułów. Im więcej ocenisz, tym trafniejsze będą rekomendacje.
      </p>
      {children}
    </section>
  );
}
