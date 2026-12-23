import { MediaTypeEnum } from "@/app/lib/definitions";
import LinkButton from "../ui/linkbutton";

const filters = [
  { label: "Wszystkie", value: undefined, href: "/admin" },
  { label: "Filmy", value: "movie", href: "/admin?type=movie" },
  { label: "Seriale", value: "tv", href: "/admin?type=tv" },
];

export function TypeFilter({ type }: { type?: MediaTypeEnum }) {
  return (
    <div className="flex flex-row flex-wrap gap-2">
      {filters.map((filter) => (
        <LinkButton
          key={filter.label}
          href={filter.href}
          aria-current={filter.value === type ? "true" : undefined}
          variant={filter.value === type ? "primary" : "secondary"}
          size="sm"
        >
          {filter.label}
        </LinkButton>
      ))}
    </div>
  );
}
