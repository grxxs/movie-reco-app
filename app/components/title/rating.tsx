"use client";
import { useState, useActionState } from "react";
import { GoStarFill } from "react-icons/go";
import { MediaTypeEnum, AddRatingFormState } from "@/app/lib/definitions";
import { rateTitle } from "../../lib/actions/rate-title";

const hovers = {
  hover: "text-yellow-500",
  nohover: "text-gray-500",
};

const ratingLabels = [
  "Oceń",
  "Nieporozumienie",
  "Słaby",
  "Średni",
  "Dobry",
  "Uwielbiam",
];

const sizes = {
  normal: {
    form: "gap-2 mt-4",
    label: "text-sm font-semibold",
    star: "text-3xl mx-1.5",
    submit: "text-sm py-1.5",
    message: "text-sm text-gray-600 empty:hidden",
  },
  small: {
    form: "gap-2",
    label: "hidden",
    star: "text-lg mx-0.5",
    submit: "text-xs py-0.5",
    message: "text-xs text-gray-600 empty:hidden",
  },
};

export default function Rating({
  id,
  type,
  rating,
  size = "normal",
}: {
  id: number;
  type: MediaTypeEnum;
  rating: number;
  size?: "normal" | "small";
}) {
  const styles = sizes[size];
  const [selected, setSelected] = useState(rating);
  const [hovered, setHovered] = useState(0);
  const initialState: AddRatingFormState = { errors: {}, message: null };
  const [state, action, pending] = useActionState(rateTitle, initialState);

  function handleHover(n: number) {
    setHovered(n);
  }

  function handleClick(n: number) {
    setSelected(n);
    setHovered(0);
  }

  function handleMouseLeave() {
    setHovered(0);
  }

  return (
    <form
      action={action}
      className={`flex flex-col items-center ${styles.form}`}
    >
      <p className={styles.label}>{ratingLabels[hovered || selected]}</p>
      <div className="flex flex-row" onMouseLeave={() => handleMouseLeave()}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            type="button"
            className={`${(hovered || selected) >= n ? hovers.hover : hovers.nohover} cursor-pointer `}
            key={n}
            onMouseEnter={() => handleHover(n)}
            onClick={() => handleClick(n)}
            aria-label={`Oceń na ${n}`}
          >
            <GoStarFill className={styles.star} />
          </button>
        ))}
      </div>
      <button
        type="submit"
        className={`${styles.submit} w-full rounded font-bold bg-blue-500 hover:bg-blue-700 text-white transition-colors duration-200 ease-in-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-500`}
        disabled={selected === 0 || pending}
      >
        {pending ? "Zapisywanie..." : "Oceń"}
      </button>
      <p className={styles.message}>{state.message}</p>
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="rating" value={selected} />
    </form>
  );
}
