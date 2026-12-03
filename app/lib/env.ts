import checkEnv from "./check-env";

export const env = {
  TMDB_BEARER: checkEnv(process.env.TMDB_BEARER, "TMDB_BEARER"),
  DATABASE_URL: checkEnv(process.env.DATABASE_URL, "DATABASE_URL"),
  NEXT_PUBLIC_SUPABASE_URL: checkEnv(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    "NEXT_PUBLIC_SUPABASE_URL",
  ),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: checkEnv(
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  ),
  RECO_SERVICE_URL: checkEnv(process.env.RECO_SERVICE_URL, "RECO_SERVICE_URL"),
  RECO_API_KEY: checkEnv(process.env.RECO_API_KEY, "RECO_API_KEY"),
  SUPABASE_SECRET_KEY: checkEnv(
    process.env.SUPABASE_SECRET_KEY,
    "SUPABASE_SECRET_KEY",
  ),
};
