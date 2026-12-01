import * as z from "zod";
import { WatchStatus, MediaType } from "@/generated/prisma/enums";

export interface GenreOrKeyword {
  id: number;
  name: string;
}

export type MediaTypeEnum = "movie" | "tv";

export interface TMDBResponseElement {
  id: number;
  media_type: "movie" | "tv" | "person";
  name?: string;
  title?: string;
  overview: string;
  release_date?: string;
  first_air_date?: string;
  popularity: number;
  vote_average: number;
  vote_count: number;
  poster_path: string | null;
}

export interface TMDBresponse {
  results: TMDBResponseElement[];
}

export interface MovieDetails {
  id: number;
  title: string;
  release_date: string;
  overview: string;
  poster_path: string | null;
  genres: GenreOrKeyword[];
  backdrop_path: string | null;
  keywords: {
    keywords: GenreOrKeyword[];
  };
}

export interface TvDetails {
  id: number;
  name: string;
  first_air_date: string;
  overview: string;
  poster_path: string | null;
  genres: GenreOrKeyword[];
  backdrop_path: string | null;
  keywords: {
    results: GenreOrKeyword[];
  };
}

export interface TitleDetails {
  id: number;
  title: string;
  mediaType: MediaTypeEnum;
  releaseDate: string;
  overview: string;
  posterPath: string | null;
  genres: GenreOrKeyword[];
  backdropPath: string | null;
  keywords: GenreOrKeyword[];
}

export const URLParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
  type: z.enum(["movie", "tv"]),
});

export const ListURLParamsSchema = z.object({
  category: z.enum(["planned", "watching", "watched", "recent", "rated"]),
});

export const ListPageSchema = z.coerce.number().int().min(1).default(1);

export const LIST_PAGE_SIZE = 20;

export const LogInFormSchema = z.object({
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "Wprowadź prawidłowy adres email" })),
  password: z.string().min(1, { error: "Wprowadź hasło." }),
});

export const LoginRedirectSchema = z
  .string()
  .regex(/^\/title\/(movie|tv)\/[1-9][0-9]*$/);

export type LogInFormState = {
  errors?: {
    email?: string[];
    password?: string[];
  };
  email?: string;
  message?: string | null;
};

export const RegisterFormSchema = z.object({
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "Wprowadź prawidłowy adres email" })),
  username: z
    .string()
    .trim()
    .min(3, { error: "Nazwa użytkownika musi mieć od 3 do 20 znaków" })
    .max(20, { error: "Nazwa użytkownika musi mieć od 3 do 20 znaków" })
    .regex(/^[a-zA-Z0-9_]+$/, {
      error: "Nazwa użytkownika może zawierać tylko litery, cyfry i znak _",
    }),
  password: z
    .string()
    .min(8, { error: "Hasło musi mieć co najmniej 8 znaków" })
    .regex(/[a-zA-Z]/, { error: "Hasło musi zawierać literę" })
    .regex(/[0-9]/, { error: "Hasło musi zawierać cyfrę" })
    .regex(/[^a-zA-Z0-9]/, {
      error: "Hasło musi zawierać znak specjalny",
    }),
});

export type RegisterFormState = {
  errors?: {
    email?: string[];
    username?: string[];
    password?: string[];
  };
  email?: string;
  username?: string;
  message?: string | null;
};

export type AddTitleFormState = {
  errors?: {
    id?: string[];
    type?: string[];
  };
  message?: string | null;
};

export type AddRatingFormState = {
  errors?: {
    id?: string[];
    type?: string[];
    rating?: string[];
  };
  message?: string | null;
};

export const AddRatingFormSchema = URLParamsSchema.extend({
  rating: z.coerce.number().int().min(1).max(5),
});

export type ListItem = { status: WatchStatus; rating: number | null } | null;

export type UserListType = {
  id: string;
  rating: number | null;
  status: WatchStatus;
  production: {
    tmdbId: number;
    mediaType: MediaType;
    title: string;
    posterPath: string | null;
    releaseDate: Date | null;
  };
}[];

export type UserListElementType = UserListType[number];

export const listStatusString = {
  recent: "Ostatnio dodane",
  planned: "Do obejrzenia",
  watched: "Obejrzane",
  watching: "W trakcie",
  rated: "Najwyżej ocenione",
};

export type ChangeStatusFormState = {
  errors?: {
    id?: string[];
    status?: string[];
  };
  message?: string | null;
};

export const ChangeStatusFormSchema = z.object({
  id: z.uuid(),
  status: z.enum(WatchStatus),
});

export const DeleteTitleFormSchema = z.object({
  id: z.uuid(),
});

export const RecommendationsResponseSchema = z.object({
  status: z.enum(["ok", "no_ratings"]),
  low_data: z.boolean(),
  recommendations: z.array(
    z.object({
      tmdb_id: z.number().int().positive(),
      media_type: z.enum(MediaType),
      title: z.string(),
      poster_path: z.string().nullable(),
      release_date: z.coerce.date().nullable(),
      score: z.number(),
    }),
  ),
});

export type Recommendation = {
  tmdbId: number;
  mediaType: MediaType;
  title: string;
  posterPath: string | null;
  releaseDate: Date | null;
  score: number;
};

export type RecommendationsResult =
  | { status: "ok"; lowData: boolean; recommendations: Recommendation[] }
  | { status: "no_ratings" }
  | { status: "error" };

export type RecommendationsFormState = RecommendationsResult | null;
