"use server";

import { redirect } from "next/navigation";
import { getCurrentUser } from "../database/get-current-user";
import { fetchRecommendations } from "../reco";
import { RecommendationsFormState } from "../definitions";

export async function generateRecommendations(): Promise<RecommendationsFormState> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return fetchRecommendations(user.id);
}
