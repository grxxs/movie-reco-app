import { HOME_ROW_SIZE, TrendingTitle } from "@/app/lib/definitions";
import { getYear } from "@/app/lib/format/format-helper";
import PosterTile from "../ui/poster-tile";
import PosterRow from "./poster-row";

export default function TrendingRow({
  title,
  list,
  overlap,
}: {
  title: string;
  list: TrendingTitle[];
  overlap?: boolean;
}) {
  if (list.length === 0) {
    return null;
  }

  return (
    <PosterRow title={title} overlap={overlap}>
      {list.slice(0, HOME_ROW_SIZE).map((el) => (
        <PosterTile
          key={el.tmdbId}
          href={`/title/${el.mediaType}/${el.tmdbId}`}
          title={el.title}
          posterPath={el.posterPath}
          subtitle={getYear(el.releaseDate)}
        />
      ))}
    </PosterRow>
  );
}
