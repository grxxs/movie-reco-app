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
        className="w-full bg-white rounded py-1.5 pl-3 pr-9 text-sm"
      />
      <button
        type="submit"
        title="Szukaj"
        className="absolute right-2 top-1/2 -translate-y-1/2 text-xl text-gray-500 hover:text-blue-600 cursor-pointer"
      >
        <IoIosSearch />
      </button>
    </Form>
  );
}
