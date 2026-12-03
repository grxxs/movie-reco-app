import { getCurrentUser } from "../../lib/database/get-current-user";
import Link from "next/link";
import LinkButton from "../ui/linkbutton";
import UserMenu from "./user-menu";

export default async function Header() {
  const user = await getCurrentUser();
  return (
    <div className="flex flex-row gap-5 w-full justify-between items-center px-5 py-3 bg-blue-950">
      <Link href="/" className="text-2xl text-white font-bold">
        MyApp
      </Link>
      {user ? (
        <UserMenu username={user.username} />
      ) : (
        <div className="flex flex-row items-center gap-4">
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
