import Image from "next/image";
import Link from "next/link";
import { TrendingTitle } from "@/app/lib/definitions";

export default function AuthLayout({
  title,
  children,
}: {
  title?: TrendingTitle;
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 flex bg-dark lg:min-h-160">
      <div className="flex-1 flex items-center justify-center px-5 py-12 sm:px-8">
        {children}
      </div>
      {title?.backdropPath && (
        <div className="hidden lg:block relative flex-[1.3_1_0%]">
          <Image
            src={`https://image.tmdb.org/t/p/original${title.backdropPath}`}
            alt=""
            fill
            sizes="(min-width: 64rem) 70vw, 100vw"
            className="hero-image object-cover object-[center_25%]"
          />
          <Link
            href={`/title/${title.mediaType}/${title.tmdbId}`}
            className="absolute right-12 bottom-6 text-xs text-main hover:text-accent transition-colors duration-200"
          >
            {title.title}
          </Link>
        </div>
      )}
    </div>
  );
}
