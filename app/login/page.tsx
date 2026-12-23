import type { Metadata } from "next";
import AuthLayout from "../components/auth/auth-layout";
import LoginForm from "../components/auth/login-form";
import { fetchTrending } from "../lib/tmdb";

export const metadata: Metadata = {
  title: "Logowanie",
};

export default async function Login(props: {
  searchParams?: Promise<{ next?: string }>;
}) {
  const [resolvedSearchParams, movies] = await Promise.all([
    props.searchParams,
    fetchTrending("movie"),
  ]);
  const next =
    typeof resolvedSearchParams?.next === "string"
      ? resolvedSearchParams.next
      : "";
  const title = movies.find((movie) => movie.backdropPath);

  return (
    <AuthLayout title={title}>
      <LoginForm next={next} />
    </AuthLayout>
  );
}
