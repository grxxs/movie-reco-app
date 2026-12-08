export default function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
