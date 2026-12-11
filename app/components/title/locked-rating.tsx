import { GoStarFill } from "react-icons/go";

export default function LockedRating() {
  return (
    <div className="flex flex-row opacity-40 cursor-not-allowed">
      {[1, 2, 3, 4, 5].map((n) => (
        <GoStarFill key={n} className="text-3xl mx-0.5 text-star-empty" />
      ))}
    </div>
  );
}
