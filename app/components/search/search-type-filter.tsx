import { MediaTypeEnum } from "@/app/lib/definitions";
import LinkButton from "../ui/linkbutton";

export default function SearchTypeFilter({
  query,
  type,
  movies,
  series,
}: {
  query: string;
  type?: MediaTypeEnum;
  movies: number;
  series: number;
}) {
  const tabs = [
    { label: "Wszystko", value: undefined, count: movies + series },
    { label: "Filmy", value: "movie", count: movies },
    { label: "Seriale", value: "tv", count: series },
  ];

  return (
    <div className="flex flex-row flex-wrap gap-2">
      {tabs.map((tab) => (
        <LinkButton
          key={tab.label}
          href={{
            pathname: "/search",
            query: tab.value
              ? { search: query, type: tab.value }
              : { search: query },
          }}
          aria-current={tab.value === type ? "true" : undefined}
          variant={tab.value === type ? "primary" : "secondary"}
          size="sm"
        >
          {tab.label} {tab.count}
        </LinkButton>
      ))}
    </div>
  );
}
