import Image from "next/image";
import { TrendingTitle } from "@/app/lib/definitions";

export default function PosterWall({ list }: { list: TrendingTitle[] }) {
  return (
    <div
      aria-hidden
      className="hidden lg:grid absolute right-[60%] -top-32 w-[44%] min-w-150 grid-cols-4 gap-3.5 -rotate-8"
    >
      {list.map((el) => (
        <Image
          key={`${el.mediaType}-${el.tmdbId}`}
          src={`https://image.tmdb.org/t/p/w342${el.posterPath}`}
          alt=""
          width={200}
          height={300}
          sizes="11vw"
          className="w-full aspect-2/3 object-cover rounded bg-dark/20 shadow-lg/30 even:-translate-y-12"
        />
      ))}
    </div>
  );
}
