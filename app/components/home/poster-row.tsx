import Container from "../ui/container";

export default function PosterRow({
  title,
  overlap = false,
  children,
}: {
  title: string;
  overlap?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`py-4 ${overlap ? "relative bg-[linear-gradient(transparent_9.75rem,var(--color-page)_9.75rem)]" : ""}`}
    >
      <Container>
        <h2 className="mb-4 text-2xl font-bold">{title}</h2>
        <div className="-mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 pb-3 flex flex-row gap-4 overflow-x-auto [scrollbar-width:thin]">
          {children}
        </div>
      </Container>
    </section>
  );
}
