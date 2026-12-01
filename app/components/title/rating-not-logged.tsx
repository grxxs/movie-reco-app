import { GoStarFill } from "react-icons/go";
import LinkButton from "@/app/components/ui/linkbutton";

export default function RatingNotLogged({ loginHref }: { loginHref: string }) {
  return (
    <div className="flex flex-col items-center gap-2 mt-4">
      <p className="text-sm font-semibold">Oceniaj i twórz swoją listę</p>
      <div className="flex flex-row">
        {[1, 2, 3, 4, 5].map((n) => (
          <div aria-hidden key={n}>
            <GoStarFill className="text-3xl mx-1.5 text-gray-500" />
          </div>
        ))}
      </div>

      <LinkButton
        href={loginHref}
        className="w-full border-transparent text-center bg-blue-500 hover:bg-blue-700 text-white"
      >
        Zaloguj się, aby ocenić
      </LinkButton>
    </div>
  );
}
