import { Suspense } from "react";
import { getCurrentUser } from "../../lib/database/get-current-user";
import Link from "next/link";
import { Role } from "@/generated/prisma/enums";
import Container from "../ui/container";
import LinkButton from "../ui/linkbutton";
import UserMenu from "./user-menu";
import SearchBar from "./search-bar";
import SearchForm from "./search-form";

export default async function Header() {
  const user = await getCurrentUser();
  return (
    <div className="relative z-20 bg-dark lg:group-has-[[data-hero]]/body:absolute lg:group-has-[[data-hero]]/body:inset-x-0 lg:group-has-[[data-hero]]/body:bg-transparent">
      <Container className="flex flex-row flex-wrap gap-x-5 gap-y-3 justify-between items-center py-3 lg:grid lg:grid-cols-[1fr_minmax(0,28rem)_1fr]">
        <Link href="/" className="text-2xl font-bold justify-self-start">
          Watchly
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
          <div className="flex flex-row items-center gap-2 justify-self-end">
            <LinkButton href="/login" variant="secondary" size="sm">
              Zaloguj
            </LinkButton>
            <LinkButton href="/register" size="sm">
              Zarejestruj
            </LinkButton>
          </div>
        )}
      </Container>
    </div>
  );
}
