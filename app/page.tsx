import HomeHero from "./components/home/home-hero";
import HomeWelcome from "./components/home/home-welcome";
import HowItWorks from "./components/home/how-it-works";
import PosterRow from "./components/home/poster-row";
import TrendingRow from "./components/home/trending-row";
import PosterTile from "./components/ui/poster-tile";
import { getCurrentUser } from "./lib/database/get-current-user";
import { getUserList } from "./lib/database/get-user-list";
import { HOME_ROW_SIZE } from "./lib/definitions";
import {
  formatTypeAndYear,
  getTypeTMDB,
  splitUserList,
} from "./lib/format/format-helper";
import { fetchTrending } from "./lib/tmdb";

export default async function Home() {
  const [user, movies, series] = await Promise.all([
    getCurrentUser(),
    fetchTrending("movie"),
    fetchTrending("tv"),
  ]);

  const { watching, planned } = splitUserList(
    user ? await getUserList(user.id) : [],
  );
  const isWatching = watching.length > 0;
  const userTitles = (isWatching ? watching : planned).slice(0, HOME_ROW_SIZE);
  const hasUserTitles = userTitles.length > 0;

  const wallTitles = [
    ...movies.slice(HOME_ROW_SIZE),
    ...series.slice(HOME_ROW_SIZE),
  ].filter((title) => title.posterPath);

  return (
    <div className="flex flex-col">
      <div className="bg-dark">
        {user ? (
          <HomeWelcome username={user.username} />
        ) : (
          <HomeHero title={movies.find((movie) => movie.backdropPath)} />
        )}
        {hasUserTitles ? (
          <PosterRow
            title={isWatching ? "Oglądasz teraz" : "Do obejrzenia"}
            overlap
          >
            {userTitles.map(({ id, production }) => {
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
        ) : (
          <TrendingRow title="Popularne filmy" list={movies} overlap />
        )}
      </div>
      {hasUserTitles && <TrendingRow title="Popularne filmy" list={movies} />}
      <TrendingRow title="Popularne seriale" list={series} />
      {!user && <HowItWorks posters={wallTitles} />}
    </div>
  );
}
