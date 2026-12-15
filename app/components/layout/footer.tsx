import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-line/30 text-muted">
      <div className="flex flex-col items-center justify-center gap-2 px-5 py-6 text-center">
        <Image
          src="/tmdb.svg"
          width={300}
          height={39}
          alt="The movie database logo"
          loading="eager"
          className="h-3 w-auto"
        />
        <div className="text-xs">
          This application uses TMDB and the TMDB APIs but is not endorsed,
          certified, or otherwise approved by TMDB.
        </div>
      </div>
    </footer>
  );
}
