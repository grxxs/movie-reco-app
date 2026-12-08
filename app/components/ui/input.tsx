export default function Input({
  className,
  ...rest
}: React.ComponentProps<"input">) {
  return (
    <input
      {...rest}
      className={`w-full border-b border-line bg-transparent py-1.5 text-base text-main outline-none placeholder:text-line focus:border-accent ${className ?? ""}`}
    />
  );
}
