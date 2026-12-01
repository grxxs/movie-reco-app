import Link from "next/link";

const base =
  "font-bold rounded border transition-colors duration-200 ease-in-out";

const sizes = {
  sm: "py-1 px-3 text-xs",
  md: "py-2 px-4 text-sm",
  lg: "py-3 px-6 text-base",
};

type ButtonProps = React.ComponentProps<typeof Link> & {
  size?: keyof typeof sizes;
};

export default function LinkButton({
  size = "md",
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <Link {...rest} className={`${base} ${sizes[size]} ${className ?? ""}`}>
      {children}
    </Link>
  );
}
