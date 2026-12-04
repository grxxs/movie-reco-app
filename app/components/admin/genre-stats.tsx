import { AdminGenreStat } from "@/app/lib/definitions";

export function GenreStats({ genres }: { genres: AdminGenreStat[] }) {
  // Najdłuższy pasek ma 100%, pozostałe proporcjonalnie do niego.
  const maxCount = genres.length > 0 ? genres[0].listCount : 0;

  return (
    <div className="flex flex-col py-6 px-4 rounded-lg shadow-lg/5">
      <p className="font-bold text-lg">Najpopularniejsze gatunki</p>
      <p className="text-sm text-gray-600 mb-3">
        Według liczby wpisów na listach z tytułami danego gatunku.
      </p>
      {genres.length > 0 ? (
        <div className="flex flex-col gap-2">
          {genres.map((genre) => (
            <div
              key={genre.id}
              className="flex flex-row items-center gap-3 text-sm"
            >
              <p className="w-28 shrink-0 truncate">{genre.name}</p>
              <div className="flex-1 h-3 rounded bg-gray-100">
                <div
                  className="h-3 rounded bg-blue-500"
                  style={{ width: `${(genre.listCount / maxCount) * 100}%` }}
                />
              </div>
              <p className="w-8 shrink-0 text-right font-semibold">
                {genre.listCount}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center opacity-50 py-8">
          Brak gatunków do wyświetlenia
        </p>
      )}
    </div>
  );
}
