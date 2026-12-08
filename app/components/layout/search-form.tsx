import Form from "next/form";
import { IoIosSearch } from "react-icons/io";

export default function SearchForm({ query }: { query: string }) {
  return (
    <Form action="/search" className="relative w-full">
      <input
        key={query}
        type="search"
        name="search"
        defaultValue={query}
        required
        placeholder="Szukaj filmów i seriali"
        className="peer w-full border-b border-muted bg-transparent py-1.5 pl-3 pr-9 text-base text-main outline-none placeholder:text-muted transition-colors duration-200 focus:rounded focus:border-main focus:bg-main focus:text-dark focus:placeholder:text-secondary focus:scheme-light"
      />
      <button
        type="submit"
        title="Szukaj"
        className="absolute right-2 top-1/2 -translate-y-1/2 text-xl text-muted hover:text-accent peer-focus:text-dark cursor-pointer"
      >
        <IoIosSearch />
      </button>
    </Form>
  );
}
