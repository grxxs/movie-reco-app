import Link from "next/link";

export function Pagination({
  href,
  page,
  totalPages,
}: {
  href: string;
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Strony listy"
      className="flex flex-row flex-wrap justify-center items-center gap-1 py-6 text-sm font-semibold"
    >
      {page > 1 ? (
        <Link
          href={`${href}?page=${page - 1}`}
          className="px-3 py-1 rounded hover:bg-secondary transition-colors duration-200"
        >
          Poprzednia
        </Link>
      ) : (
        <span className="px-3 py-1 text-star-empty">Poprzednia</span>
      )}

      {pages.map((n) =>
        n === page ? (
          <span
            key={n}
            aria-current="page"
            className="px-3 py-1 rounded bg-accent-fill text-white"
          >
            {n}
          </span>
        ) : (
          <Link
            key={n}
            href={`${href}?page=${n}`}
            className="px-3 py-1 rounded hover:bg-secondary transition-colors duration-200"
          >
            {n}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link
          href={`${href}?page=${page + 1}`}
          className="px-3 py-1 rounded hover:bg-secondary transition-colors duration-200"
        >
          Następna
        </Link>
      ) : (
        <span className="px-3 py-1 text-star-empty">Następna</span>
      )}
    </nav>
  );
}
