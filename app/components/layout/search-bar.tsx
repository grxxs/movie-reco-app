"use client";

import { usePathname, useSearchParams } from "next/navigation";
import SearchForm from "./search-form";

export default function SearchBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query =
    pathname === "/search" ? (searchParams.get("search") ?? "") : "";

  return <SearchForm query={query} />;
}
