import { HERO_MAX_TRIES, HeroTitle, UserListType } from "./definitions";
import { getTypeTMDB } from "./format/format-helper";
import { fetchTitleDetails } from "./tmdb";

export async function getHeroTitle(
  list: UserListType,
): Promise<HeroTitle | null> {
  const candidates = list
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .slice(0, HERO_MAX_TRIES)
    .map(({ item }) => item);

  try {
    for (const { production } of candidates) {
      const details = await fetchTitleDetails({
        id: production.tmdbId,
        type: getTypeTMDB(production.mediaType),
      });

      if (details?.backdropPath) {
        return {
          tmdbId: details.id,
          mediaType: details.mediaType,
          title: details.title,
          backdropPath: details.backdropPath,
          releaseDate: details.releaseDate,
          overview: details.overview,
        };
      }
    }
  } catch (e) {
    console.error(e);
    return null;
  }

  return null;
}
