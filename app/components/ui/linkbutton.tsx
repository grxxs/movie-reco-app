import Link from "next/link";
import { base, sizes, variants } from "./button-styles";

type LinkButtonProps = React.ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export default function LinkButton({
  variant = "primary",
  size = "md",
  children,
  className,
  ...rest
}: LinkButtonProps) {
  return (
    <Link
      {...rest}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className ?? ""}`}
    >
      {children}
    </Link>
  );
}
