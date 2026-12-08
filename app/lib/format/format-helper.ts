import { MediaType } from "@/generated/prisma/enums";
import { MediaTypeEnum, UserListType } from "../definitions";

export function splitUserList(list: UserListType) {
  return {
    recent: list,
    planned: list.filter((title) => title.status === "PLANNED"),
    watching: list.filter((title) => title.status === "WATCHING"),
    watched: list.filter((title) => title.status === "WATCHED"),
    rated: list
      .filter((title) => title.rating !== null)
      .toSorted((a, b) => (b.rating ?? 0) - (a.rating ?? 0)),
  };
}

export function getType(name: "movie" | "tv" | "person") {
  switch (name) {
    case "movie":
      return "Film";
    case "tv":
      return "Serial";
    default:
      return "";
  }
}

export function getTypeDB(name: "movie" | "tv"): MediaType {
  switch (name) {
    case "movie":
      return "MOVIE";
    case "tv":
      return "TV";
  }
}

export function getTypeTMDB(name: "MOVIE" | "TV"): MediaTypeEnum {
  switch (name) {
    case "MOVIE":
      return "movie";
    case "TV":
      return "tv";
  }
}

export function getYear(date?: string, air?: string) {
  return (date || air || "").slice(0, 4);
}

export function formatTypeAndYear(type: MediaTypeEnum, date?: string) {
  const year = getYear(date);
  return year ? `${getType(type)} · ${year}` : getType(type);
}

export function formatAverage(average: number | null) {
  if (average === null) {
    return "–";
  }
  return average.toLocaleString("pl-PL", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}
