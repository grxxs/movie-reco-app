import type { Metadata } from "next";
import PageMessage from "@/app/components/ui/page-message";
import LinkButton from "@/app/components/ui/linkbutton";

export const metadata: Metadata = {
  title: "Nie znaleziono tytułu",
};

export default function NotFound() {
  return (
    <PageMessage
      kicker="Błąd 404"
      title="Nie znaleziono tytułu"
      text="Tego filmu albo serialu nie ma w bazie TMDB albo adres jest niepoprawny"
    >
      <div className="flex flex-row flex-wrap gap-2 mt-5">
        <LinkButton href="/">Strona główna</LinkButton>
        <LinkButton href="/list" variant="secondary">
          Moja lista
        </LinkButton>
      </div>
    </PageMessage>
  );
}
