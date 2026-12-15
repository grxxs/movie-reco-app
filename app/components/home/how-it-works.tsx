import { TrendingTitle } from "@/app/lib/definitions";
import Container from "../ui/container";
import LinkButton from "../ui/linkbutton";
import PosterWall from "./poster-wall";

const steps = [
  {
    title: "Zbieraj tytuły w jednym miejscu",
    text: "Usłyszałeś/aś o ciekawym serialu? Dodaj go do swojej listy w Watchly jednym kliknięciem, żeby nigdy nie umknął Ci przed kolejnym seansem.",
  },
  {
    title: "Daj znać, co Ci się podoba",
    text: "Oceń produkcje, które już znasz. Każda Twoja ocena to dla Watchly cenna wskazówka, jakiego klimatu, gatunku i stylu szukasz.",
  },
  {
    title: "Zostaw wybór nam",
    text: "Gotowe! Watchly analizuje Twój gust i podsuwa spersonalizowane propozycje. Zamiast tracić czas na szukanie, od razu włączasz coś dobrego.",
  },
];

export default function HowItWorks({ posters }: { posters: TrendingTitle[] }) {
  const hasPosters = posters.length > 0;
  return (
    <section
      className={`relative overflow-hidden bg-accent-deep text-main ${hasPosters ? "mt-8" : ""}`}
    >
      {hasPosters && <PosterWall list={posters} />}
      <Container
        className={`relative grid py-12 lg:py-20 ${hasPosters ? "lg:grid-cols-[5fr_6fr] lg:gap-16" : ""}`}
      >
        <div className={hasPosters ? "lg:col-start-2" : ""}>
          <h2 className="mb-8 text-3xl sm:text-5xl font-bold">Jak to działa</h2>
          <ol className="divide-y divide-main/15">
            {steps.map(({ title, text }) => (
              <li key={title} className="py-7 first:pt-0">
                <h3 className="text-xl font-bold text-accent">{title}</h3>
                <p className="mt-1 max-w-xl text-lg text-pretty">{text}</p>
              </li>
            ))}
          </ol>
          <LinkButton href="/register">Zacznij oceniać</LinkButton>
        </div>
      </Container>
    </section>
  );
}
