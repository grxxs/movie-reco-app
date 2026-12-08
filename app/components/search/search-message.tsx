import LinkButton from "../ui/linkbutton";

export default function SearchMessage({ message }: { message: string }) {
  return (
    <div className="flex flex-1 flex-col justify-center items-center -mt-40">
      <p className="text-xl font-bold py-2">{message}</p>
      <LinkButton href="/">
        Wróć na stronę główną
      </LinkButton>
    </div>
  );
}
