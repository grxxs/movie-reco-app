import {
  AdminCounts,
  AdminGenreStat,
  AdminTitleStat,
} from "@/app/lib/definitions";

// Etap 1: zaślepki z danymi na sztywno. W etapie 2 zastąpią je zapytania do bazy.

const exampleTitles: AdminTitleStat[] = [
  {
    tmdbId: 1396,
    mediaType: "TV",
    title: "Breaking Bad",
    posterPath: null,
    releaseDate: new Date("2008-01-20"),
    listCount: 5,
    ratingCount: 4,
    averageRating: 4.5,
  },
  {
    tmdbId: 603,
    mediaType: "MOVIE",
    title: "Matrix",
    posterPath: null,
    releaseDate: new Date("1999-03-31"),
    listCount: 3,
    ratingCount: 1,
    averageRating: 5,
  },
  {
    tmdbId: 808,
    mediaType: "MOVIE",
    title: "Shrek",
    posterPath: null,
    releaseDate: new Date("2001-05-18"),
    listCount: 2,
    ratingCount: 0,
    averageRating: null,
  },
];

export async function getAdminCounts(): Promise<AdminCounts> {
  return { users: 7, productions: 44, ratings: 31, staleProductions: 0 };
}

export async function getPopularTitles(): Promise<AdminTitleStat[]> {
  return exampleTitles;
}

export async function getTopRatedTitles(): Promise<AdminTitleStat[]> {
  return exampleTitles.slice(0, 2);
}

export async function getPopularGenres(): Promise<AdminGenreStat[]> {
  return [
    { id: 18, name: "Dramat", listCount: 12 },
    { id: 80, name: "Kryminał", listCount: 9 },
    { id: 35, name: "Komedia", listCount: 6 },
  ];
}
