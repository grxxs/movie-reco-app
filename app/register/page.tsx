import type { Metadata } from "next";
import AuthLayout from "../components/auth/auth-layout";
import RegisterForm from "../components/auth/register-form";
import { fetchTrending } from "../lib/tmdb";

export const metadata: Metadata = {
  title: "Rejestracja",
};

export default async function Register() {
  const movies = await fetchTrending("movie");
  const title = movies.find((movie) => movie.backdropPath);

  return (
    <AuthLayout title={title}>
      <RegisterForm />
    </AuthLayout>
  );
}
