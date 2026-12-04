import { Suspense } from "react";
import { getCurrentUser } from "../../lib/database/get-current-user";
import Link from "next/link";
import { Role } from "@/generated/prisma/enums";
import LinkButton from "../ui/linkbutton";
import UserMenu from "./user-menu";
import SearchBar from "./search-bar";
import SearchForm from "./search-form";

export default async function Header() {
  const user = await getCurrentUser();
  return (
    <div className="flex flex-row flex-wrap gap-x-5 gap-y-3 w-full justify-between items-center px-5 py-3 bg-blue-950 lg:grid lg:grid-cols-[1fr_minmax(0,28rem)_1fr]">
      <Link
        href="/"
        className="text-2xl text-white font-bold justify-self-start"
      >
        MyApp
      </Link>
      <div className="order-last w-full lg:order-none">
        <Suspense fallback={<SearchForm query="" />}>
          <SearchBar />
        </Suspense>
      </div>
      {user ? (
        <div className="justify-self-end">
          <UserMenu
            username={user.username}
            isAdmin={user.role === Role.ADMIN}
          />
        </div>
      ) : (
        <div className="flex flex-row items-center gap-4 justify-self-end">
          <LinkButton href="/login" className=" hover:opacity-75 text-white ">
            Zaloguj
          </LinkButton>
          <LinkButton
            href="/register"
            className="border-transparent bg-blue-500 hover:bg-blue-700 text-white"
          >
            Zarejestruj
          </LinkButton>
        </div>
      )}
    </div>
  );
}
