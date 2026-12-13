"use client";
import { useState, useActionState } from "react";
import { GoStarFill } from "react-icons/go";
import { MediaTypeEnum, AddRatingFormState } from "@/app/lib/definitions";
import { rateTitle } from "../../lib/actions/rate-title";

const hovers = {
  hover: "text-star",
  nohover: "text-star-empty",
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
    form: "items-start gap-1",
    row: "flex-row items-center gap-3",
    stars: "flex flex-row",
    label: "text-sm font-semibold",
    star: "text-3xl mx-0.5",
    message: "text-sm text-muted empty:hidden",
  },
  small: {
    form: "items-start gap-0.5",
    row: "flex-col items-start gap-0.5",
    stars: "flex flex-row -ml-px",
    label: "text-xs font-semibold",
    star: "text-xl mr-1",
    message: "text-xs text-muted empty:hidden",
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
    <form action={action} className={`flex flex-col ${styles.form}`}>
      <div className={`flex ${styles.row}`}>
        <div className={styles.stars} onMouseLeave={() => handleMouseLeave()}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              type="submit"
              name="rating"
              value={n}
              disabled={pending}
              className={`${(hovered || selected) >= n ? hovers.hover : hovers.nohover} cursor-pointer disabled:cursor-wait`}
              key={n}
              onMouseEnter={() => handleHover(n)}
              onClick={() => handleClick(n)}
              aria-label={`Oceń na ${n}`}
            >
              <GoStarFill className={styles.star} />
            </button>
          ))}
        </div>
        <p className={styles.label}>{ratingLabels[hovered || selected]}</p>
      </div>
      <p className={styles.message}>{state.message}</p>
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="id" value={id} />
    </form>
  );
}
