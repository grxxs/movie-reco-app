import { GoStarFill } from "react-icons/go";

const sizes = {
  normal: "text-3xl mx-0.5",
  small: "text-xl mr-1",
};

export default function LockedRating({
  size = "normal",
}: {
  size?: "normal" | "small";
}) {
  return (
    <div
      className={`flex flex-row opacity-40 cursor-not-allowed ${size === "small" ? "-ml-px" : ""}`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <GoStarFill key={n} className={`${sizes[size]} text-star-empty`} />
      ))}
    </div>
  );
}
