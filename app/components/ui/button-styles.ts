export const base =
  "inline-flex items-center justify-center h-9 rounded text-sm font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 ease-in-out";

export const variants = {
  primary: "bg-accent-fill text-white hover:bg-accent-fill-hover",
  secondary: "border border-line/60 text-main hover:bg-secondary",
  ghost: "text-main hover:text-accent",
  danger: "bg-danger text-dark hover:bg-danger-hover",
};

export const sizes = {
  sm: "px-3",
  md: "px-7",
};
