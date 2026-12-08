import { HeroTitle } from "@/app/lib/definitions";
import { formatTypeAndYear } from "@/app/lib/format/format-helper";
import Container from "../ui/container";
import LinkButton from "../ui/linkbutton";
import HeroImage from "./hero-image";

export default function UserHero({
  username,
  title,
  isFromList,
}: {
  username: string;
  title: HeroTitle;
  isFromList: boolean;
}) {
  return (
    <section data-hero className="relative">
      <HeroImage backdropPath={title.backdropPath} />
      <Container className="relative flex flex-col items-start justify-center gap-4 lg:min-h-108 pt-4 pb-8 lg:pt-22">
        <p className="text-lg wrap-anywhere">
          Cześć, {username}! Może dziś obejrzysz…
        </p>
        <div>
          <h1 className="max-w-xl text-3xl sm:text-5xl lg:text-6xl font-bold text-balance wrap-break-word line-clamp-3 pb-1">
            {title.title}
          </h1>
          <p className="mt-2 text-muted">
            {formatTypeAndYear(title.mediaType, title.releaseDate)} ·{" "}
            {isFromList ? "z Twojej listy" : "popularne w tym tygodniu"}
          </p>
        </div>
        {title.overview && (
          <p className="max-w-md text-lg text-pretty line-clamp-3">
            {title.overview}
          </p>
        )}
        <div className="flex flex-row flex-wrap gap-2">
          <LinkButton href={`/title/${title.mediaType}/${title.tmdbId}`}>
            Zobacz tytuł
          </LinkButton>
          <LinkButton href="/list" variant="secondary">
            Moja lista
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
