import Container from "../ui/container";
import LinkButton from "../ui/linkbutton";

export default function HomeWelcome({ username }: { username: string }) {
  return (
    <section className="bg-dark">
      <Container className="pt-10 pb-6">
        <h1 className="text-3xl sm:text-5xl font-bold wrap-break-word">
          Cześć, {username}!
        </h1>
        <p className="mt-2 text-lg text-muted">Na co masz dziś ochotę?</p>
        <div className="mt-5 flex flex-row flex-wrap gap-2">
          <LinkButton href="/list">Rekomendacje</LinkButton>
          <LinkButton href="/list/recent" variant="secondary">
            Moja lista
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
