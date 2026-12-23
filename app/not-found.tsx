import type { Metadata } from "next";
import PageMessage from "./components/ui/page-message";
import LinkButton from "./components/ui/linkbutton";

export const metadata: Metadata = {
  title: "Nie ma takiej strony",
};

export default function NotFound() {
  return (
    <PageMessage
      kicker="Błąd 404"
      title="Nie ma takiej strony"
      text="Adres mógł się zmienić albo zawiera literówkę"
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
