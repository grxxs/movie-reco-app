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
  backdrop_path: string | null;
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

export type TrendingTitle = {
  tmdbId: number;
  mediaType: MediaTypeEnum;
  title: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate?: string;
};

export type HeroTitle = {
  tmdbId: number;
  mediaType: MediaTypeEnum;
  title: string;
  backdropPath: string;
  releaseDate?: string;
  overview?: string;
};

export const HOME_ROW_SIZE = 10;
export const HOME_ROW_MIN = 5;
export const HERO_MAX_TRIES = 3;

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

const UsernameSchema = z
  .string()
  .trim()
  .min(3, { error: "Nazwa użytkownika musi mieć od 3 do 20 znaków" })
  .max(20, { error: "Nazwa użytkownika musi mieć od 3 do 20 znaków" })
  .regex(/^[a-zA-Z0-9_]+$/, {
    error: "Nazwa użytkownika może zawierać tylko litery, cyfry i znak _",
  });

const PasswordSchema = z
  .string()
  .min(8, { error: "Hasło musi mieć co najmniej 8 znaków" })
  .regex(/[a-zA-Z]/, { error: "Hasło musi zawierać literę" })
  .regex(/[0-9]/, { error: "Hasło musi zawierać cyfrę" })
  .regex(/[^a-zA-Z0-9]/, {
    error: "Hasło musi zawierać znak specjalny",
  });

export const RegisterFormSchema = z
  .object({
    email: z
      .string()
      .trim()
      .pipe(z.email({ error: "Wprowadź prawidłowy adres email" })),
    username: UsernameSchema,
    password: PasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Hasła nie są takie same",
    path: ["confirmPassword"],
  });

export type RegisterFormState = {
  errors?: {
    email?: string[];
    username?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
  email?: string;
  username?: string;
  message?: string | null;
};

export const ChangeUsernameFormSchema = z.object({
  username: UsernameSchema,
});

export type ChangeUsernameFormState = {
  errors?: {
    username?: string[];
  };
  username?: string;
  message?: string | null;
};

export const ChangePasswordFormSchema = z
  .object({
    currentPassword: z.string().min(1, { error: "Wprowadź obecne hasło" }),
    newPassword: PasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    error: "Hasła nie są takie same",
    path: ["confirmPassword"],
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    error: "Nowe hasło musi się różnić od obecnego",
    path: ["newPassword"],
  });

export type ChangePasswordFormState = {
  errors?: {
    currentPassword?: string[];
    newPassword?: string[];
    confirmPassword?: string[];
  };
  message?: string | null;
};

export const DeleteAccountFormSchema = z.object({
  password: z.string().min(1, { error: "Wprowadź hasło" }),
});

export type DeleteAccountFormState = {
  errors?: {
    password?: string[];
  };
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

export const AdminTypeSchema = z.enum(["movie", "tv"]);

export const SearchTypeSchema = z.enum(["movie", "tv"]);

export const ADMIN_LIST_SIZE = 10;
export const ADMIN_MIN_RATINGS = 3;
export const STALE_DATA_MONTHS = 5;

export type AdminCounts = {
  users: number;
  productions: number;
  ratings: number;
  staleProductions: number;
};

export type AdminTitleStat = {
  tmdbId: number;
  mediaType: MediaType;
  title: string;
  posterPath: string | null;
  releaseDate: Date | null;
  listCount: number;
  ratingCount: number;
  averageRating: number | null;
};

export type AdminGenreStat = {
  id: number;
  name: string;
  listCount: number;
};

export type ServiceStatus = {
  service: boolean;
  database: boolean;
};
