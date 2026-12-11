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

export function formatRuntime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) {
    return `${rest} min`;
  }
  return rest === 0 ? `${hours} godz.` : `${hours} godz. ${rest} min`;
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function plural(count: number, one: string, few: string, many: string) {
  if (count === 1) {
    return `${count} ${one}`;
  }
  const lastDigit = count % 10;
  const lastTwo = count % 100;
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14)) {
    return `${count} ${few}`;
  }
  return `${count} ${many}`;
}

const tvStatuses: Record<string, string> = {
  "Returning Series": "Emitowany",
  Ended: "Zakończony",
  Canceled: "Anulowany",
  "In Production": "W produkcji",
  Planned: "Zapowiedziany",
  Pilot: "Odcinek pilotażowy",
};

export function getTvStatus(status: string) {
  return tvStatuses[status] ?? status;
}

export function isTvFinished(status: string | null) {
  return status === "Ended" || status === "Canceled";
}

export function isReleased(date: string | null | undefined) {
  if (!date) {
    return false;
  }
  return date <= new Date().toISOString().slice(0, 10);
}
