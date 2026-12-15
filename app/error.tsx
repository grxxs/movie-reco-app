"use client";

import PageMessage from "@/app/components/ui/page-message";
import Button from "@/app/components/ui/button";
import LinkButton from "@/app/components/ui/linkbutton";

export default function Error({ retry }: { retry: () => void }) {
  return (
    <PageMessage
      kicker="Coś poszło nie tak"
      warning
      title="Nie udało się wczytać strony"
      text="Wystąpił nieoczekiwany błąd. Spróbuj ponownie, a jeśli problem się powtórzy, wróć za chwilę"
    >
      <div className="flex flex-row flex-wrap gap-2 mt-5">
        <Button type="button" onClick={() => retry()}>
          Spróbuj ponownie
        </Button>
        <LinkButton href="/" variant="secondary">
          Strona główna
        </LinkButton>
      </div>
    </PageMessage>
  );
}
