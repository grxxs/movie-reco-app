import { HOME_ROW_SIZE, UserListType } from "@/app/lib/definitions";
import { formatTypeAndYear, getTypeTMDB } from "@/app/lib/format/format-helper";
import PosterTile from "../ui/poster-tile";
import PosterRow from "./poster-row";

export default function UserRow({
  title,
  list,
  overlap,
}: {
  title: string;
  list: UserListType;
  overlap?: boolean;
}) {
  return (
    <PosterRow title={title} overlap={overlap}>
      {list.slice(0, HOME_ROW_SIZE).map(({ id, production }) => {
        const type = getTypeTMDB(production.mediaType);
        return (
          <PosterTile
            key={id}
            href={`/title/${type}/${production.tmdbId}`}
            title={production.title}
            posterPath={production.posterPath}
            subtitle={formatTypeAndYear(
              type,
              production.releaseDate?.toISOString(),
            )}
          />
        );
      })}
    </PosterRow>
  );
}
