import LinkButton from "../ui/linkbutton";
import AddToListForm from "./add-to-list-form";
import { TitleDetails } from "../../lib/definitions";

export default function AddToList({
  status,
  details,
  loginHref,
}: {
  status: "logged" | "added" | "guest";
  details: TitleDetails;
  loginHref: string;
}) {
  switch (status) {
    case "logged":
      return <AddToListForm id={details.id} type={details.mediaType} />;
    case "added":
      return (
        <LinkButton
          href="/list/recent"
          className="w-full text-center border-transparent bg-blue-500 hover:bg-blue-700 text-white transition-colors mt-3"
        >
          Zarządzaj listą
        </LinkButton>
      );
    default:
      return (
        <LinkButton
          href={loginHref}
          className="w-full text-center border-transparent bg-blue-500 hover:bg-blue-700 text-white mt-3"
        >
          Zacznij tworzyć swoją listę
        </LinkButton>
      );
  }
}
