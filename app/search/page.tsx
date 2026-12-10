import SearchResults from "../components/search/search-results";
import { SearchTypeSchema } from "../lib/definitions";

export default async function Search(props: {
  searchParams?: Promise<{ search?: string; type?: string }>;
}) {
  const resolvedSearchParams = await props.searchParams;
  const search = resolvedSearchParams?.search || "";
  const searchTrimmed = typeof search === "string" ? search.trim() : "";
  const validatedType = SearchTypeSchema.safeParse(resolvedSearchParams?.type);
  const type = validatedType.success ? validatedType.data : undefined;
  return <SearchResults query={searchTrimmed} type={type} />;
}
