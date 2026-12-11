const colors = {
  1: "bg-[#D4AF37] text-dark",
  2: "bg-[#C0C0C0] text-dark",
  3: "bg-[#CD7F32] text-dark",
};

export function RankBadge({ rank }: { rank: number }) {
  if (rank !== 1 && rank !== 2 && rank !== 3) {
    return null;
  }

  return (
    <span
      className={`absolute top-0 left-0 w-7 h-9 pt-1 flex justify-center text-sm font-bold [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)] ${colors[rank]}`}
    >
      {rank}
    </span>
  );
}
