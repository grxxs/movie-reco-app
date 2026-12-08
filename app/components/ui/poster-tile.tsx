import Image from "next/image";
import Link from "next/link";

export default function PosterTile({
  href,
  title,
  posterPath,
  subtitle,
}: {
  href: string;
  title: string;
  posterPath: string | null;
  subtitle: string;
}) {
  return (
    <Link href={href} className="group flex flex-col w-31 shrink-0 focus-visible:-outline-offset-2">
      <Image
        src={
          posterPath
            ? `https://image.tmdb.org/t/p/w342${posterPath}`
            : "/poster-placeholder.jpg"
        }
        alt={title}
        width={124}
        height={186}
        className="w-full aspect-2/3 object-cover rounded mb-2 shadow-md/30 transition duration-200 group-hover:brightness-75"
      />
      <p className="text-sm font-semibold line-clamp-2 wrap-anywhere transition-colors duration-200 group-hover:text-accent">
        {title}
      </p>
      <p className="text-sm text-muted">{subtitle}</p>
    </Link>
  );
}
