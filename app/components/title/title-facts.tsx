import { TitleDetails } from "@/app/lib/definitions";
import {
  formatDate,
  formatRuntime,
  getTvStatus,
  isTvFinished,
  plural,
} from "@/app/lib/format/format-helper";

function getFacts(details: TitleDetails) {
  const facts: [string, string][] = [];

  if (details.releaseDate) {
    facts.push(["Premiera", formatDate(details.releaseDate)]);
  }
  if (details.runtime) {
    facts.push(["Czas trwania", formatRuntime(details.runtime)]);
  }
  if (details.tvStatus) {
    const lastEpisode =
      isTvFinished(details.tvStatus) && details.lastAirDate
        ? `, ostatni odcinek ${formatDate(details.lastAirDate)}`
        : "";
    facts.push(["Status", `${getTvStatus(details.tvStatus)}${lastEpisode}`]);
  }
  if (details.seasons) {
    const episodes = details.episodes
      ? ` (${plural(details.episodes, "odcinek", "odcinki", "odcinków")})`
      : "";
    facts.push(["Sezony", `${details.seasons}${episodes}`]);
  }
  if (details.crew.length > 0) {
    facts.push([
      details.mediaType === "movie" ? "Reżyseria" : "Twórcy",
      details.crew.join(", "),
    ]);
  }
  if (details.networks.length > 0) {
    facts.push(["Stacja", details.networks.join(", ")]);
  }
  if (details.countries.length > 0) {
    facts.push(["Kraj", details.countries.join(", ")]);
  }
  if (details.language) {
    facts.push(["Język oryginału", details.language]);
  }
  if (details.originalTitle && details.originalTitle !== details.title) {
    facts.push(["Tytuł oryginalny", details.originalTitle]);
  }
  if (details.collection) {
    facts.push(["Seria", details.collection]);
  }

  return facts;
}

export default function TitleFacts({ details }: { details: TitleDetails }) {
  const facts = getFacts(details);

  if (facts.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="mb-3 text-xl font-bold">Szczegóły</h2>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2">
        {facts.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
