export default function PageMessage({
  kicker,
  warning = false,
  title,
  text,
  children,
}: {
  kicker?: string;
  warning?: boolean;
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-16">
      {kicker && (
        <p
          className={`font-semibold ${warning ? "text-warning" : "text-muted"}`}
        >
          {kicker}
        </p>
      )}
      <h1 className="mt-0.5 text-3xl sm:text-4xl font-bold wrap-anywhere">
        {title}
      </h1>
      <p className="mt-2.5 max-w-xl text-muted">{text}</p>
      {children}
    </div>
  );
}
