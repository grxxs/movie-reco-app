"use client";

import CountUp from "react-countup";

export function AscendingNumber({
  number,
  className = "text-lg font-bold",
  duration = 3,
}: {
  number: number;
  className?: string;
  duration?: number;
}) {
  return (
    <CountUp
      className={`${className} tabular-nums`}
      end={number}
      duration={duration}
      separator=" "
    />
  );
}
