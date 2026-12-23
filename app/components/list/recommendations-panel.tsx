"use client";

import { useActionState } from "react";
import { generateRecommendations } from "@/app/lib/actions/generate-recommendations";
import { RecommendationsFormState } from "@/app/lib/definitions";
import Button from "@/app/components/ui/button";
import { RecommendationElement } from "./recommendation-element";
import { RecommendationSlot } from "./recommendation-slot";

const SLOTS = [1, 2, 3, 4, 5];

function getMessage(state: RecommendationsFormState) {
  if (state === null) {
    return null;
  }
  switch (state.status) {
    case "no_ratings":
      return {
        text: "Oceń co najmniej jeden tytuł na 3 lub więcej, żeby dostać rekomendacje.",
        className: "text-muted",
      };
    case "error":
      return {
        text: "Nie udało się pobrać rekomendacji. Spróbuj ponownie później.",
        className: "text-danger",
      };
    case "ok":
      if (state.recommendations.length === 0) {
        return {
          text: "Brak tytułów podobnych do ocenionych przez Ciebie.",
          className: "text-muted",
        };
      }
      if (state.lowData) {
        return {
          text: "Masz mało ocen, rekomendacje mogą być mniej trafne. Oceń więcej tytułów, żeby je poprawić.",
          className: "text-warning",
        };
      }
      return null;
  }
}

export function RecommendationsPanel() {
  const [state, action, pending] = useActionState(
    generateRecommendations,
    null,
  );
  const message = pending ? null : getMessage(state);
  const recommendations =
    !pending && state?.status === "ok" ? state.recommendations : [];

  return (
    <section className="bg-accent-deep">
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-11 grid lg:grid-cols-[300px_minmax(0,1fr)] gap-6 lg:gap-10 items-center">
        <div className="flex flex-col items-start gap-3.5">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Nie wiesz, co obejrzeć?
          </h2>
          <p className="text-lg text-pretty">
            Na podstawie Twoich ocen podpowiemy Ci, co obejrzeć.
          </p>
          <form action={action}>
            <Button
              variant={state === null ? "primary" : "secondary"}
              disabled={pending}
              className="disabled:cursor-wait"
            >
              {pending
                ? "Generowanie..."
                : state === null
                  ? "Pokaż rekomendacje"
                  : "Odśwież rekomendacje"}
            </Button>
          </form>
          <p
            role="status"
            className={`text-sm empty:hidden lg:empty:block lg:min-h-10 ${message?.className ?? ""}`}
          >
            {message?.text}
          </p>
        </div>
        <div className="-mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 pb-1.5 flex flex-row gap-4 overflow-x-auto [scrollbar-width:thin]">
          {recommendations.length > 0
            ? recommendations.map((title, index) => (
                <div
                  key={`${title.mediaType}-${title.tmdbId}`}
                  className="w-34 h-69 shrink-0"
                >
                  <RecommendationElement title={title} rank={index + 1} />
                </div>
              ))
            : SLOTS.map((n) => (
                <RecommendationSlot key={n} number={n} loading={pending} />
              ))}
        </div>
      </div>
    </section>
  );
}
