import HomeHero from "./components/home/home-hero";
import HomeWelcome from "./components/home/home-welcome";
import HowItWorks from "./components/home/how-it-works";
import TrendingRow from "./components/home/trending-row";
import UserHero from "./components/home/user-hero";
import UserRow from "./components/home/user-row";
import { getCurrentUser } from "./lib/database/get-current-user";
import { getUserList } from "./lib/database/get-user-list";
import { HOME_ROW_MIN, HOME_ROW_SIZE } from "./lib/definitions";
import { splitUserList } from "./lib/format/format-helper";
import { getHeroTitle } from "./lib/hero-title";
import { fetchTrending } from "./lib/tmdb";

export default async function Home() {
  const [user, movies, series] = await Promise.all([
    getCurrentUser(),
    fetchTrending("movie"),
    fetchTrending("tv"),
  ]);

  const trendingTitle = movies.find((movie) => movie.backdropPath);

  if (!user) {
    const wallTitles = [
      ...movies.slice(HOME_ROW_SIZE),
      ...series.slice(HOME_ROW_SIZE),
    ].filter((title) => title.posterPath);

    return (
      <div className="flex flex-col">
        <div className="bg-dark">
          <HomeHero title={trendingTitle} />
          <TrendingRow title="Popularne filmy" list={movies} overlap />
        </div>
        <TrendingRow title="Popularne seriale" list={series} />
        <HowItWorks posters={wallTitles} />
      </div>
    );
  }

  const { watching, planned } = splitUserList(await getUserList(user.id));
  const listTitle = await getHeroTitle(planned);
  const heroTitle = listTitle ?? trendingTitle;
  const hasHero = Boolean(heroTitle?.backdropPath);

  const minTitles = movies.length > 0 ? HOME_ROW_MIN : 1;
  const isWatching = watching.length >= minTitles;
  const userTitles = isWatching ? watching : planned;
  const hasUserRow = userTitles.length >= minTitles;

  return (
    <div className="flex flex-col">
      <div className={hasHero ? "bg-dark" : ""}>
        {heroTitle?.backdropPath ? (
          <UserHero
            username={user.username}
            title={{ ...heroTitle, backdropPath: heroTitle.backdropPath }}
            isFromList={listTitle !== null}
          />
        ) : (
          <HomeWelcome username={user.username} />
        )}
        {hasUserRow ? (
          <UserRow
            title={isWatching ? "Oglądasz teraz" : "Do obejrzenia"}
            list={userTitles}
            overlap={hasHero}
          />
        ) : (
          <TrendingRow
            title="Popularne filmy"
            list={movies}
            overlap={hasHero}
          />
        )}
      </div>
      {hasUserRow && <TrendingRow title="Popularne filmy" list={movies} />}
      <TrendingRow title="Popularne seriale" list={series} />
    </div>
  );
}
