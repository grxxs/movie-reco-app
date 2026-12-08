import LinkButton from "../ui/linkbutton";
import AddToListForm from "./add-to-list-form";
import { TitleDetails } from "../../lib/definitions";

export default function AddToList({
  status,
  details,
}: {
  status: "logged" | "added" | "guest";
  details: TitleDetails;
}) {
  switch (status) {
    case "logged":
      return <AddToListForm id={details.id} type={details.mediaType} />;
    case "added":
      return (
        <LinkButton
          href="/list/recent"
          className="w-full mt-3"
        >
          Zarządzaj listą
        </LinkButton>
      );
    default:
      return null;
  }
}
