import Image from "next/image";

export default function HeroImage({ backdropPath }: { backdropPath: string }) {
  return (
    <div className="relative overflow-hidden aspect-video sm:aspect-21/9 lg:absolute lg:top-0 lg:right-0 lg:-bottom-39 lg:w-[min(70%,100%-22rem)] lg:aspect-auto">
      <Image
        src={`https://image.tmdb.org/t/p/original${backdropPath}`}
        alt=""
        fill
        sizes="(min-width: 64rem) 70vw, 100vw"
        preload
        className="hero-image object-cover object-[center_25%]"
      />
      <div className="lg:hidden absolute -inset-px bg-linear-to-t from-dark from-2% to-transparent to-40%" />
    </div>
  );
}
