export default function AccountSection({
  title,
  description,
  danger = false,
  children,
}: {
  title: string;
  description?: string;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4 py-8 border-b border-line/30 last:border-b-0">
      <div className="flex flex-col gap-1">
        <h2
          className={`text-xl font-bold ${danger ? "text-danger" : "text-main"}`}
        >
          {title}
        </h2>
        {description && <p className="text-muted">{description}</p>}
      </div>
      {children}
    </section>
  );
}
