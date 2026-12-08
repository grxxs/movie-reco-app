import Image from "next/image";
import Link from "next/link";
import { TrendingTitle } from "@/app/lib/definitions";
import Container from "../ui/container";
import LinkButton from "../ui/linkbutton";

export default function HomeHero({ title }: { title?: TrendingTitle }) {
  return (
    <section data-hero className="relative">
      {title && (
        <div className="relative overflow-hidden aspect-video sm:aspect-21/9 lg:absolute lg:top-0 lg:right-0 lg:-bottom-39 lg:w-[min(70%,100%-22rem)] lg:aspect-auto">
          <Image
            src={`https://image.tmdb.org/t/p/original${title.backdropPath}`}
            alt=""
            fill
            sizes="(min-width: 64rem) 70vw, 100vw"
            preload
            className="hero-image object-cover object-[center_25%]"
          />
          <div className="lg:hidden absolute -inset-px bg-linear-to-t from-dark from-2% to-transparent to-40%" />
        </div>
      )}
      {title && (
        <Container className="relative z-10 flex justify-end -mt-7 mb-3 pointer-events-none lg:absolute lg:inset-x-0 lg:-bottom-10 lg:my-0">
          <Link
            href={`/title/${title.mediaType}/${title.tmdbId}`}
            className="pointer-events-auto text-xs text-main hover:text-accent transition-colors duration-200"
          >
            {title.title}
          </Link>
        </Container>
      )}
      <Container className="relative flex flex-col items-start justify-center gap-4 lg:min-h-140 pt-4 pb-8 lg:pt-22">
        <h1 className="max-w-xl text-3xl sm:text-5xl lg:text-6xl font-bold text-balance">
          Nie wiesz, co obejrzeć?
        </h1>
        <p className="max-w-md text-lg text-pretty">
          Oceń kilka filmów i seriali, które już znasz, a Watchly przeanalizuje
          Twój gust i podpowie Ci resztę. Zero nieskończonego scrollowania –
          tylko trafione tytuły dopasowane dokładnie do Ciebie.
        </p>
        <LinkButton href="/register" className="mt-3">
          Załóż konto
        </LinkButton>
      </Container>
    </section>
  );
}
