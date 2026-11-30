"use client";

import { useActionState } from "react";
import { generateRecommendations } from "@/app/lib/actions/generate-recommendations";
import { RecommendationsFormState } from "@/app/lib/definitions";
import Button from "@/app/components/ui/button";
import { RecommendationElement } from "./recommendation-element";
import { RecommendationsLoading } from "./recommendations-loading";

export function RecommendationsPanel() {
  const initialState: RecommendationsFormState = null;
  const [state, action, pending] = useActionState(
    generateRecommendations,
    initialState,
  );

  return (
    <div>
      <form action={action} className="mb-4">
        <Button disabled={pending} className="border-transparent">
          {pending
            ? "Generowanie..."
            : state === null
              ? "Generuj rekomendacje"
              : "Generuj ponownie"}
        </Button>
      </form>

      <div className="min-h-[290px]">
        {pending ? (
          <RecommendationsLoading />
        ) : state === null ? (
          <p className="text-sm text-gray-500">
            Kliknij przycisk, aby wygenerować rekomendacje.
          </p>
        ) : state.status === "no_ratings" ? (
          <p className="text-sm text-gray-500">
            Oceń co najmniej jeden tytuł, który Ci się podobał (na 3 lub
            więcej), aby otrzymać rekomendacje.
          </p>
        ) : state.status === "error" ? (
          <p className="text-sm text-red-600">
            Nie udało się wygenerować rekomendacji. Spróbuj ponownie później.
          </p>
        ) : state.recommendations.length === 0 ? (
          <p className="text-sm text-gray-500">
            Brak tytułów podobnych do ocenionych przez Ciebie.
          </p>
        ) : (
          <div>
            {state.lowData && (
              <p className="text-sm text-amber-700 mb-3">
                Masz mało ocen, rekomendacje mogą być niedokładne. Oceń więcej
                tytułów, aby je poprawić.
              </p>
            )}
            <div className="flex flex-row flex-wrap justify-center gap-4">
              {state.recommendations.map((title, index) => (
                <RecommendationElement
                  title={title}
                  rank={index + 1}
                  key={`${title.mediaType}-${title.tmdbId}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
