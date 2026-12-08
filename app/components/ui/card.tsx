export default function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded bg-card p-4 ${className ?? ""}`}>{children}</div>
  );
}
